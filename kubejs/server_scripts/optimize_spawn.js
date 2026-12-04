// priority: -400
// ═══════════════════════════════════════════════════════════════════
// Odventure 整合包 · 刷怪节流（纯事件驱动，零 tick 开销）
//
// 为什么是"节流"而不是"清怪"：
//   本包 simulationDistance = 5（80 格），意味着 80 格以外的实体**根本不
//   tick**。所以"清理远处实体"在单人环境里几乎零收益，反而会破坏玩家
//   的刷怪塔。真正会拖垮 TPS 的是"模组绕过原版刷怪上限、在玩家附近刷出
//   成群的同一种生物"——本脚本只拦这一类。
//
// 三个手段（都只作用于 MobSpawnType.NATURAL，不碰刷怪笼/结构/刷怪蛋/
// 繁殖/召唤/命令/发射器，所以不会影响任何玩法产出）：
//   1. 按类型冷却：某类型在同一区块内 N tick 内只允许刷 1 只
//   2. 每 tick 预算：整服每 tick 最多放行 X 次自然生成，防模组爆发式刷怪
//   3. 完全禁止列表（默认空，慎用）
//
// API 依据（已对 kubejs-forge-2001.6.5 反编译核实）：
//   CheckLivingEntitySpawnEventJS: entity / level / x / y / z / type / spawner
//   EventJS.cancel() → EventResult.INTERRUPT_FALSE → Architectury 拒绝生成
// ═══════════════════════════════════════════════════════════════════

// ── 开关 ────────────────────────────────────────────────────────────
const SPAWN_OPT_ENABLED      = true   // 总开关
const SPAWN_OPT_COOLDOWN     = true   // 按类型冷却
const SPAWN_OPT_TICK_BUDGET  = true   // 每 tick 全局预算
const SPAWN_OPT_LOG          = false  // 每 30 秒打印一次拦截统计（调参用）

// ── 参数 ────────────────────────────────────────────────────────────
// 整服每 tick 最多放行多少次「自然生成」。原版正常值在个位数，
// 16 已经足够宽松，只会在模组爆发式刷怪时触发。
const MAX_NATURAL_SPAWNS_PER_TICK = 16

// 按类型的冷却（tick）。同一个区块内、同一类型，冷却期内只放行 1 只。
// 只放「确认存在且已知会成群」的实体；表里没有的类型完全不受影响。
// 这些 ID 来自本包 config/mobspawncontroller/rules.json，已核实存在。
const TYPE_COOLDOWN_TICKS = {
    'alexsmobs:seagull':           200,  // 海鸥：沿海成群，纯氛围
    'alexsmobs:crimson_mosquito':  200,  // 绯红蚊：下界成群
    'alexsmobs:centipede_head':    200,  // 蜈蚣：多节实体，一只=多个实体
    'iceandfire:sea_serpent':      400,  // 海蛇：大型实体，单只开销高
    'aether:aechor_plant':         200,  // 天境毒刺草：站桩但数量大
}

// 完全禁止自然生成的类型（默认空）。填了就是"这种怪只可能从刷怪笼/
// 刷怪蛋/结构/召唤出现，不会自然刷"。加之前先确认它没有掉落需求。
const DISABLED_NATURAL_TYPES = [
    // 'alexsmobs:seagull',
]

// ── 内部状态 ────────────────────────────────────────────────────────
let cooldownMap  = new Map()   // key: type|chunkX,chunkZ -> 上次放行的 gameTime
let lastGameTime = -1
let spawnsThisTick = 0
let lastPurge    = 0
let statBlocked  = 0
let statAllowed  = 0
let statByType   = {}

const COOLDOWN_MAP_MAX_AGE = 2400   // 40 秒没被更新的冷却记录会被清掉
const PURGE_INTERVAL       = 600    // 每 30 秒清理一次 + 打印统计


// ═══════════════════════════════════════════════════════════════════
// 主钩子：只在"自然生成"的最终校验点介入
// ═══════════════════════════════════════════════════════════════════
EntityEvents.checkSpawn(event => {
    if (!SPAWN_OPT_ENABLED) return

    // ── 只处理 NATURAL ─────────────────────────────────────────────
    // SPAWNER / STRUCTURE / SPAWN_EGG / BREEDING / COMMAND / DISPENSER /
    // MOB_SUMMONED / PATROL / REINFORCEMENT / CONVERSION / EVENT 全部放行
    let spawnType
    try { spawnType = '' + event.type } catch (err) { return }
    if (spawnType !== 'NATURAL') return

    // ── 取类型 ID 与当前 gameTime（都是 O(1)，无分配）──────────────
    let typeId
    try { typeId = '' + event.entity.getType() } catch (err) { return }

    const now = event.level.getGameTime()

    // 每个 gameTime 重置一次预算计数
    if (now !== lastGameTime) {
        lastGameTime = now
        spawnsThisTick = 0
    }

    // ── 1. 完全禁止列表 ───────────────────────────────────────────
    if (DISABLED_NATURAL_TYPES.length > 0) {
        for (let i = 0; i < DISABLED_NATURAL_TYPES.length; i++) {
            if (DISABLED_NATURAL_TYPES[i] === typeId) {
                statBlocked++
                countStat(typeId)
                event.cancel()
                return
            }
        }
    }

    // ── 2. 每 tick 全局预算 ───────────────────────────────────────
    if (SPAWN_OPT_TICK_BUDGET && spawnsThisTick >= MAX_NATURAL_SPAWNS_PER_TICK) {
        statBlocked++
        countStat(typeId)
        event.cancel()
        return
    }

    // ── 3. 按类型 + 区块冷却 ──────────────────────────────────────
    if (SPAWN_OPT_COOLDOWN) {
        const cd = TYPE_COOLDOWN_TICKS[typeId]
        if (cd) {
            let cx = 0, cz = 0
            try {
                cx = Math.floor(event.x / 16) >> 1
                cz = Math.floor(event.z / 16) >> 1
            } catch (err) { }
            const key = typeId + '|' + cx + ',' + cz
            const last = cooldownMap.get(key)
            if (last !== undefined && (now - last) < cd) {
                statBlocked++
                countStat(typeId)
                event.cancel()
                return
            }
            cooldownMap.set(key, now)
        }
    }

    // 放行
    spawnsThisTick++
    statAllowed++
    countStat(typeId)

    // ── 周期性清理 + 统计 ─────────────────────────────────────────
    if (now - lastPurge > PURGE_INTERVAL) {
        purgeCooldowns(now)
        lastPurge = now
        if (SPAWN_OPT_LOG) printStats(now)
    }
})


// ═══════════════════════════════════════════════════════════════════
// 工具
// ═══════════════════════════════════════════════════════════════════

// 统计用：只记录"被拦截"的，避免记录全部类型把内存撑爆
function countStat(typeId) {
    if (!SPAWN_OPT_LOG) return
    statByType[typeId] = (statByType[typeId] || 0) + 1
}

// 清掉长时间没更新的冷却记录，防止 Map 无限增长
function purgeCooldowns(now) {
    if (cooldownMap.size < 512) return
    const dead = []
    cooldownMap.forEach(function (v, k) {
        if (now - v > COOLDOWN_MAP_MAX_AGE) dead.push(k)
    })
    for (let i = 0; i < dead.length; i++) cooldownMap.delete(dead[i])
}

function printStats(now) {
    const keys = Object.keys(statByType).sort(function (a, b) {
        return statByType[b] - statByType[a]
    })
    const top = keys.slice(0, 10).map(function (k) {
        return k + '=' + statByType[k]
    }).join(', ')
    console.info('[Odventure-刷怪节流] 近 30 秒：放行=' + statAllowed
        + ' 拦截=' + statBlocked + ' 冷却表=' + cooldownMap.size
        + (top ? ' | 拦截 Top: ' + top : ''))
    statBlocked = 0
    statAllowed = 0
    statByType = {}
}

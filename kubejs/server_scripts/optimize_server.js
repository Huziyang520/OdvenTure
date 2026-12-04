// priority: -500
// ═══════════════════════════════════════════════════════════════════
// Odventure 整合包 · 运行期性能优化 v2（服务端 / 单人集成服务器共用）
// 目标硬件：i5-1240P + Iris Xe 核显 + 16GB + 机械硬盘
//
// v2 相对 v1 的改动（重要）：
//  1. 【修复】v1 的物品合并实际上是「死代码」：
//     v1 用的是 entity.getItemStack()，而 KubeJS 6.5 的 ItemEntity 只有
//     getItem()（见 dev.latvian.mods.kubejs.core.ItemEntityKJS），
//     getItemStack() 返回 undefined → if (!sa) return → 永远不会合并。
//     v2 改用 getItem()，并用 ItemStackKJS.equalsIgnoringCount() 做真正的
//     「同物品 + 同 NBT」判定（v1 用 getNbt() !== getNbt() 比较对象引用，
//     带 NBT 的物品永远不相等，同样等于不合并）。
//  2. 【修复】v1 没有校验最大堆叠数：两把满耐久工具（无 NBT）会被合并成
//     count=2 的不可堆叠物品 → 复制/刷物品级错误。v2 用 getMaxStackSize()
//     严格卡住，且合并后二次校验，失败即回滚。
//  3. 【性能】v1 每个周期做 3 次全维度实体扫描（物品 / 经验球 / 虚空各一次），
//     v2 合并为「一次快照，三个用途」，扫描量降到 1/3。
//  4. 【性能】v1 用字符串拼 key 分桶；v2 用数字 key 的 Map，并限制单次合并
//     上限，避免上千掉落物同帧合并造成尖峰卡顿。
//  5. 【安全】虚空清理改为按维度 getMinBuildHeight() 计算，不再写死 -64
//     （天境等维度 minBuildHeight=0，写死 -64 会误判）。
//  6. 所有功能都带独立开关，异常全部 try/catch 吞掉，优化脚本本身永不崩。
//
// 原则：不改变任何物品/经验的「总量」，不改变刷怪、合成、掉落机制。
// ═══════════════════════════════════════════════════════════════════

// ── 开关 ────────────────────────────────────────────────────────────
const OPT_ENABLED        = true   // 总开关
const OPT_GAMERULES      = true   // 安全性能向游戏规则
const OPT_MERGE_ITEMS    = true   // 掉落物合并
const OPT_MERGE_XP       = true   // 经验球合并
const OPT_VOID_SWEEP     = true   // 掉出世界的实体兜底清理
const OPT_ENTITY_MONITOR = false  // 实体数监控日志（排查卡顿时临时改 true）

// ── 参数 ────────────────────────────────────────────────────────────
const SWEEP_INTERVAL       = 40    // 扫描间隔 tick（40 = 2 秒）
const VOID_EVERY_N_SWEEPS  = 5     // 每 N 次扫描做一次虚空检查（5 → 10 秒）
const MERGE_RADIUS         = 2.0   // 合并半径（格）
const MAX_MERGES_PER_SWEEP = 400   // 单次扫描最多合并多少对（防尖峰）
const VOID_MARGIN          = 96    // 低于 minBuildHeight 多少格视为掉出世界
const MONITOR_INTERVAL     = 600   // 监控日志间隔 tick

// ── 内部状态 ────────────────────────────────────────────────────────
let sweepTick  = 0
let sweepCount = 0
let monTick    = 0


// ═══════════════════════════════════════════════════════════════════
// 1. 安全性能向游戏规则
//    disableElytraMovementCheck：原版服务端对鞘翅飞行者反复做移动合法性
//    校验，关闭后减少移动相关计算；不影响鞘翅玩法本身（客户端校验仍在）。
//    其余游戏规则（随机刻、刷怪、幻翼、昼夜）全部保持原版，不碰玩法。
// ═══════════════════════════════════════════════════════════════════
ServerEvents.loaded(event => {
    if (!OPT_ENABLED || !OPT_GAMERULES) return
    try {
        event.server.runCommandSilent('gamerule disableElytraMovementCheck true')
        console.info('[Odventure-优化] 已应用安全性能游戏规则')
    } catch (err) {
        console.warn('[Odventure-优化] 游戏规则设置失败: ' + err)
    }
})


// ═══════════════════════════════════════════════════════════════════
// 2. 主循环：一次实体快照，同时完成 物品合并 / 经验球合并 / 虚空兜底
// ═══════════════════════════════════════════════════════════════════
ServerEvents.tick(event => {
    if (!OPT_ENABLED) return

    // ── 实体数监控（默认关闭）─────────────────────────────────────
    if (OPT_ENTITY_MONITOR) {
        monTick++
        if (monTick >= MONITOR_INTERVAL) {
            monTick = 0
            try { logEntityStats(event.server) } catch (err) { }
        }
    }

    sweepTick++
    if (sweepTick < SWEEP_INTERVAL) return
    sweepTick = 0
    sweepCount++

    const doVoid = OPT_VOID_SWEEP && (sweepCount % VOID_EVERY_N_SWEEPS === 0)
    const doItems = OPT_MERGE_ITEMS
    const doXp = OPT_MERGE_XP
    if (!doVoid && !doItems && !doXp) return

    let mergeBudget = MAX_MERGES_PER_SWEEP
    const server = event.server

    for (const level of collectLevels(server)) {
        if (!level) continue
        try {
            const all = level.getEntities()          // EntityArrayList
            if (!all || all.size() === 0) continue

            // 虚空阈值：按维度实际最低高度计算，避免天境等维度误判
            let minY = -160
            if (doVoid) {
                try { minY = level.getMinBuildHeight() - VOID_MARGIN } catch (err) { minY = -160 }
            }

            const items = []
            const orbs = []

            for (let i = 0; i < all.size(); i++) {
                const e = all.get(i)
                if (!e || !e.isAlive()) continue
                let type
                try { type = e.getType() } catch (err) { continue }

                if (type === 'minecraft:item') {
                    if (doItems) items.push(e)
                } else if (type === 'minecraft:experience_orb') {
                    if (doXp) orbs.push(e)
                } else if (doVoid && type !== 'minecraft:player' && e.getY() < minY) {
                    // 掉到世界底部之外、玩家永远无法触达的实体
                    try { e.discard() } catch (err) { }
                }
            }

            if (doItems && items.length > 1 && mergeBudget > 0) {
                mergeBudget -= mergeItems(items, mergeBudget)
            }
            if (doXp && orbs.length > 1 && mergeBudget > 0) {
                mergeBudget -= mergeXpOrbs(orbs, mergeBudget)
            }
        } catch (err) {
            // 单个维度出错不影响其它维度
        }
    }
})


// ═══════════════════════════════════════════════════════════════════
// 3. 掉落物合并
//    原版只在「新掉落物产生」时尝试与 0.5 格内的同物品合并，大型刷怪/
//    采集场景会堆出成百上千个独立 ItemEntity，每个都要 tick。
//    这里把 2 格内、同物品、同 NBT、且合并后不超过最大堆叠数的掉落物
//    合并成一个实体 —— 物品总数不变，实体数大幅下降。
// ═══════════════════════════════════════════════════════════════════
function mergeItems(list, budget) {
    const cells = new Map()
    let merged = 0

    // 按 2 格网格分桶，避免 O(n²)
    for (const e of list) {
        if (!e || !e.isAlive()) continue
        let key
        try {
            key = (Math.floor(e.getX() / MERGE_RADIUS) * 73856093)
                ^ (Math.floor(e.getY() / MERGE_RADIUS) * 19349663)
                ^ (Math.floor(e.getZ() / MERGE_RADIUS) * 83492791)
        } catch (err) { continue }
        let bucket = cells.get(key)
        if (!bucket) { bucket = []; cells.set(key, bucket) }
        bucket.push(e)
    }

    for (const bucket of cells.values()) {
        if (bucket.length < 2) continue
        for (let i = 0; i < bucket.length && merged < budget; i++) {
            const anchor = bucket[i]
            if (!anchor || !anchor.isAlive()) continue
            for (let j = i + 1; j < bucket.length && merged < budget; j++) {
                const other = bucket[j]
                if (!other || !other.isAlive()) continue
                if (tryMergeItem(anchor, other)) merged++
            }
        }
    }
    return merged
}

function tryMergeItem(a, b) {
    try {
        const dx = a.getX() - b.getX()
        const dy = a.getY() - b.getY()
        const dz = a.getZ() - b.getZ()
        if (dx * dx + dy * dy + dz * dz > MERGE_RADIUS * MERGE_RADIUS) return false

        const sa = a.getItem()
        const sb = b.getItem()
        if (!sa || !sb) return false

        // 同物品 + 同 NBT（equalsIgnoringCount 由 KubeJS 的 ItemStackKJS 提供）
        if (!sa.equalsIgnoringCount(sb)) return false

        const max = sa.getMaxStackSize()
        if (max <= 1) return false                       // 工具/护甲等绝不合并
        const total = sa.getCount() + sb.getCount()
        if (total > max) return false                    // 超过上限就不动，绝不溢出

        sa.setCount(total)
        a.setItem(sa)
        if (!a.getItem() || a.getItem().getCount() !== total) {
            // 校验失败 → 回滚，宁可少合并也不丢物品
            try { sa.setCount(total - sb.getCount()); a.setItem(sa) } catch (err) { }
            return false
        }

        // 合并后取两者中「更晚消失」的那个计时，避免新掉落物被旧实体的
        // 5 分钟计时提前带走
        try {
            const la = a.getTicksUntilDespawn()
            const lb = b.getTicksUntilDespawn()
            if (lb > la) a.setTicksUntilDespawn(lb)
        } catch (err) { }

        b.discard()
        return true
    } catch (err) {
        return false
    }
}


// ═══════════════════════════════════════════════════════════════════
// 4. 经验球合并
//    原版经验球合并速率偏慢，刷怪塔/熔炉区常见几百个独立经验球。
//    合并后总经验值完全不变。
// ═══════════════════════════════════════════════════════════════════
function mergeXpOrbs(list, budget) {
    const cells = new Map()
    let merged = 0

    for (const e of list) {
        if (!e || !e.isAlive()) continue
        let key
        try {
            key = (Math.floor(e.getX() / MERGE_RADIUS) * 73856093)
                ^ (Math.floor(e.getY() / MERGE_RADIUS) * 19349663)
                ^ (Math.floor(e.getZ() / MERGE_RADIUS) * 83492791)
        } catch (err) { continue }
        let bucket = cells.get(key)
        if (!bucket) { bucket = []; cells.set(key, bucket) }
        bucket.push(e)
    }

    for (const bucket of cells.values()) {
        if (bucket.length < 2) continue
        for (let i = 0; i < bucket.length && merged < budget; i++) {
            const anchor = bucket[i]
            if (!anchor || !anchor.isAlive()) continue
            for (let j = i + 1; j < bucket.length && merged < budget; j++) {
                const other = bucket[j]
                if (!other || !other.isAlive()) continue
                if (tryMergeOrb(anchor, other)) merged++
            }
        }
    }
    return merged
}

function tryMergeOrb(a, b) {
    try {
        const dx = a.getX() - b.getX()
        const dy = a.getY() - b.getY()
        const dz = a.getZ() - b.getZ()
        if (dx * dx + dy * dy + dz * dz > MERGE_RADIUS * MERGE_RADIUS) return false

        const va = a.getValue()
        const vb = b.getValue()
        if (!vb || vb <= 0) return false

        a.setValue(va + vb)
        if (a.getValue() !== va + vb) {          // 校验失败 → 回滚
            try { a.setValue(va) } catch (err) { }
            return false
        }
        b.discard()
        return true
    } catch (err) {
        return false
    }
}


// ═══════════════════════════════════════════════════════════════════
// 5. 实体数监控（排查卡顿时把 OPT_ENTITY_MONITOR 改 true）
// ═══════════════════════════════════════════════════════════════════
function logEntityStats(server) {
    for (const level of collectLevels(server)) {
        if (!level) continue
        const all = level.getEntities()
        if (!all) continue
        let total = 0, items = 0, orbs = 0, mobs = 0
        const counter = {}
        for (let i = 0; i < all.size(); i++) {
            const e = all.get(i)
            if (!e || !e.isAlive()) continue
            total++
            const t = e.getType()
            if (t === 'minecraft:item') { items++; continue }
            if (t === 'minecraft:experience_orb') { orbs++; continue }
            mobs++
            counter[t] = (counter[t] || 0) + 1
        }
        const top = Object.keys(counter)
            .sort((x, y) => counter[y] - counter[x])
            .slice(0, 8)
            .map(k => k + '=' + counter[k])
            .join(', ')
        console.info('[Odventure-优化] 维度=' + level.dimension().location()
            + ' 总数=' + total + ' 掉落物=' + items + ' 经验球=' + orbs
            + ' 生物=' + mobs + ' | Top: ' + top)
    }
}


// ═══════════════════════════════════════════════════════════════════
// 6. 工具：把 server.getAllLevels() 的 Java Iterable 安全转成 JS 数组
//    Rhino 对 Java Iterable 的 for-of 支持不稳定，这里统一走
//    iterator() / hasNext() / next()，100% 兼容。
// ═══════════════════════════════════════════════════════════════════
function collectLevels(server) {
    const out = []
    try {
        const levels = server.getAllLevels()
        if (!levels) return out
        // 若返回的是 List，优先索引访问
        if (typeof levels.size === 'function' && typeof levels.get === 'function') {
            for (let i = 0; i < levels.size(); i++) out.push(levels.get(i))
            return out
        }
        const it = levels.iterator()
        while (it.hasNext()) out.push(it.next())
    } catch (err) {
        console.warn('[Odventure-优化] 获取维度列表失败: ' + err)
    }
    return out
}


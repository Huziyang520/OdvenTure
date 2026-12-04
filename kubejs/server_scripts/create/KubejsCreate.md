# KubeJS Create 配方 API 参考

> 来源：[KubeJS Wiki - Create](https://kubejs.com/wiki/addons/create)
> 适配版本：KubeJS 6 (Minecraft 1.20.1) — **本整合包使用的版本**

所有配方均在 `ServerEvents.recipes` 中编写，通过 `event.recipes.create` 对象调用。

---

## 目录

1. [压实 (Compacting)](#1-压实-compacting)
2. [粉碎 (Crushing)](#2-粉碎-crushing)
3. [切割 (Cutting)](#3-切割-cutting)
4. [部署 (Deploying)](#4-部署-deploying)
5. [清空 (Emptying)](#5-清空-emptying)
6. [填充 (Filling)](#6-填充-filling)
7. [缠魂 (Haunting)](#7-缠魂-haunting)
8. [动力合成 (Mechanical Crafting)](#8-动力合成-mechanical-crafting)
9. [研磨 (Milling)](#9-研磨-milling)
10. [混合 (Mixing)](#10-混合-mixing)
11. [压制 (Pressing)](#11-压制-pressing)
12. [砂纸打磨 (Sandpaper Polishing)](#12-砂纸打磨-sandpaper-polishing)
13. [序列装配 (Sequenced Assembly)](#13-序列装配-sequenced-assembly)
14. [洗涤 (Splashing)](#14-洗涤-splashing)

---

## 通用说明

### 物品/流体写法

| 类型 | 写法 | 示例 |
|------|------|------|
| 普通物品 | `'mod_id:item_id'` | `'minecraft:diamond'` |
| 标签输入 | `'#mod_id:tag_name'` | `'#minecraft:logs'` |
| 流体 | `Fluid.of('mod_id:fluid_id', 量)` | `Fluid.of('minecraft:water', 1000)` |
| 概率输出 | `Item.of('mod_id:item_id').withChance(概率)` | `Item.of('minecraft:diamond').withChance(0.5)` |
| 多个物品 | `['输出A', '输出B']` | `['minecraft:diamond', Item.of('minecraft:emerald').withChance(0.3)]` |
| 多个输入 | `['输入A', '输入B', ...]` | `['minecraft:coal_block', '#minecraft:sand']` |

### 常用方法链

| 方法 | 说明 | 适用配方 |
|------|------|----------|
| `.heated()` | 需要烈焰人燃烧室加热 | mixing, compacting |
| `.superheated()` | 需要烈焰人燃烧室超级加热 | mixing, compacting |
| `.processingTime(tick)` | 设置处理时间（tick） | crushing, cutting, milling |
| `.keepHeldItem()` | 保留机械臂手持物品 | deploying |
| `.transitionalItem(item)` | 设置过渡物品 | sequenced_assembly |
| `.loops(n)` | 设置循环次数 | sequenced_assembly |

---

## 1. 压实 (Compacting)

**机器**：动力压块器 + 工作盆 +（可选）烈焰人燃烧室

```js
// 基本压实
event.recipes.create.compacting('minecraft:diamond', 'minecraft:coal_block')

// 加热压实
event.recipes.create.compacting('minecraft:diamond', 'minecraft:coal_block').heated()

// 超级加热压实
event.recipes.create.compacting('minecraft:diamond', 'minecraft:coal_block').superheated()

// 流体+物品产出
event.recipes.create.compacting(
  [Fluid.of('minecraft:water', 10), 'minecraft:dead_bush'],
  ['#minecraft:saplings', '#minecraft:saplings']
)

// 概率输出
event.recipes.create.compacting(
  ['minecraft:diamond', Item.of('minecraft:diamond').withChance(0.3)],
  'minecraft:coal_block'
)
```

---

## 2. 粉碎 (Crushing)

**机器**：粉碎轮

```js
// 基本粉碎
event.recipes.create.crushing('minecraft:diamond', 'minecraft:coal_block')
  .processingTime(500)

// 多概率输出
event.recipes.create.crushing(
  ['minecraft:diamond', Item.of('minecraft:diamond').withChance(0.5)],
  'minecraft:coal_block'
)
```

---

## 3. 切割 (Cutting)

**机器**：动力锯

```js
// 基本切割
event.recipes.create.cutting('minecraft:diamond', 'minecraft:coal_block')

// 带处理时间 + 概率输出
event.recipes.create.cutting(
  ['minecraft:diamond', Item.of('minecraft:diamond').withChance(0.5)],
  'minecraft:coal_block'
).processingTime(200)
```

---

## 4. 部署 (Deploying)

**机器**：动力臂（装配机）

```js
// 基本部署（两个输入，第二个是机械臂手持的物品）
event.recipes.create.deploying('minecraft:diamond', ['minecraft:coal_block', 'minecraft:sand'])

// 多输出 + 保留手持物品
event.recipes.create.deploying(
  ['minecraft:diamond', 'minecraft:emerald'],
  ['minecraft:coal_block', 'minecraft:sand']
).keepHeldItem()

// 概率输出
event.recipes.create.deploying(
  ['minecraft:diamond', Item.of('minecraft:diamond').withChance(0.5)],
  ['minecraft:coal_block', 'minecraft:sand']
)
```

---

## 5. 清空 (Emptying)

**机器**：流体排出口（物品清空台）

```js
// 输出必须包含一个物品和一个流体
event.recipes.create.emptying(
  [Fluid.of('minecraft:water'), 'minecraft:bucket'],
  'minecraft:water_bucket'
)
```

---

## 6. 填充 (Filling)

**机器**：注液器

```js
// 需要两个输入（物品 + 流体），一个输出
event.recipes.create.filling(
  'minecraft:water_bucket',
  [Fluid.of('minecraft:water'), 'minecraft:bucket']
)
```

---

## 7. 缠魂 (Haunting)

**机器**：动力扇 + 灵魂火

```js
// 基本缠魂
event.recipes.create.haunting('minecraft:soul_campfire', 'minecraft:campfire')

// 概率输出
event.recipes.create.haunting(
  ['minecraft:wheat', Item.of('minecraft:oak_sapling').withChance(0.2)],
  'minecraft:potato'
)
```

---

## 8. 动力合成 (Mechanical Crafting)

**机器**：动力合成器（多个）

支持最大 **9×9** 网格的有序合成。

```js
event.recipes.create.mechanical_crafting(
  'minecraft:emerald',
  [
    ' DDD ',
    'D   D',
    'D   D',
    'D   D',
    ' DDD '
  ],
  {
    D: 'minecraft:dirt'
  }
)
```

---

## 9. 研磨 (Milling)

**机器**：石磨

```js
// 基本研磨
event.recipes.create.milling('minecraft:diamond', 'minecraft:coal_block')

// 概率输出
event.recipes.create.milling(
  ['minecraft:diamond', Item.of('minecraft:diamond').withChance(0.5)],
  'minecraft:coal_block'
)
```

---

## 10. 混合 (Mixing)

**机器**：动力搅拌器 + 工作盆 +（可选）烈焰人燃烧室

```js
// 基本混合
event.recipes.create.mixing('minecraft:diamond', 'minecraft:coal_block')

// 加热混合
event.recipes.create.mixing('minecraft:diamond', 'minecraft:coal_block').heated()

// 超级加热混合
event.recipes.create.mixing('minecraft:diamond', 'minecraft:coal_block').superheated()

// 流体 + 物品混合
event.recipes.create.mixing(
  [Fluid.of('minecraft:water'), 'minecraft:dead_bush'],
  ['#minecraft:saplings', '#minecraft:saplings']
)

// 概率输出
event.recipes.create.mixing(
  ['minecraft:diamond', Item.of('minecraft:diamond').withChance(0.3)],
  'minecraft:coal_block'
)
```

---

## 11. 压制 (Pressing)

**机器**：动力压块器（不需要工作盆）

```js
// 基本压制
event.recipes.create.pressing('minecraft:diamond', 'minecraft:coal_block')

// 概率输出
event.recipes.create.pressing(
  ['minecraft:diamond', Item.of('minecraft:diamond').withChance(0.5)],
  'minecraft:coal_block'
)
```

---

## 12. 砂纸打磨 (Sandpaper Polishing)

**机器**：任何带 `create:sandpaper` 标签的物品（如砂纸）

```js
// 基本打磨
event.recipes.create.sandpaper_polishing('minecraft:diamond', 'minecraft:coal_block')

// 概率输出
event.recipes.create.sandpaper_polishing(
  Item.of('minecraft:diamond').withChance(0.5),
  'minecraft:coal_block'
)
```

---

## 13. 序列装配 (Sequenced Assembly)

**机器组合**：动力臂、动力压块器、动力锯、注液器等

这是 Create 最复杂的配方系统，通过一系列步骤将基础材料加工为成品。

### 语法

```js
event.recipes.create.sequenced_assembly(
  output[],       // 输出数组（第一项为主产物）
  input,          // 起始输入
  sequence[]      // 步骤序列
)
  .transitionalItem(item)  // 过渡物品（必须）
  .loops(n)                // 循环次数（1.20.1 默认 4）
```

### 序列中的可用步骤

| 步骤类型 | 写法 |
|----------|------|
| 切割 | `event.recipes.create.cutting(过渡物品, 过渡物品)` |
| 压制 | `event.recipes.create.pressing(过渡物品, 过渡物品)` |
| 部署 | `event.recipes.create.deploying(过渡物品, [过渡物品, 手持物品])` |
| 填充 | `event.recipes.create.filling(过渡物品, [过渡物品, 流体])` |

### 完整示例

```js
// 需要先在 startup_scripts 中注册过渡物品
// StartupEvents.registry('item', event => {
//   event.create('odventure:incomplete_mechanism', 'create:sequenced_assembly')
// })

ServerEvents.recipes(event => {
  const transitional = 'odventure:incomplete_mechanism'

  event.recipes.create.sequenced_assembly(
    [
      Item.of('create:precision_mechanism').withChance(130),
      Item.of('create:golden_sheet').withChance(8),
      Item.of('create:andesite_alloy').withChance(8),
      Item.of('create:cogwheel').withChance(5),
      Item.of('create:shaft').withChance(2),
      'minecraft:iron_ingot'
    ],
    'create:golden_sheet',
    [
      event.recipes.create.deploying(transitional, [transitional, 'create:cogwheel']),
      event.recipes.create.deploying(transitional, [transitional, 'create:large_cogwheel']),
      event.recipes.create.deploying(transitional, [transitional, 'minecraft:iron_nugget'])
    ]
  )
  .transitionalItem(transitional)
  .loops(5)
})
```

### 过渡物品注册

在 `startup_scripts` 中注册自定义过渡物品时，类型应设为 `'create:sequenced_assembly'`：

```js
// startup_scripts/register_items.js
StartupEvents.registry('item', event => {
  event.create('odventure:incomplete_mechanism', 'create:sequenced_assembly')
    .displayName('§7未完成的精密构件')
    .maxStackSize(16)
})
```

---

## 14. 洗涤 (Splashing)

**机器**：动力扇 + 水

```js
// 基本洗涤
event.recipes.create.splashing('minecraft:soul_campfire', 'minecraft:campfire')

// 概率输出
event.recipes.create.splashing(
  ['minecraft:wheat', Item.of('minecraft:oak_sapling').withChance(0.2)],
  'minecraft:potato'
)
```

---

## 阻止自动生成配方

如果不想让某个配方自动生成对应的熔炉/高炉/烟熏炉/合成/切石机变种，在配方 ID 末尾追加 `_manual_only`：

```js
ServerEvents.recipes(event => {
  event.shapeless('minecraft:wet_sponge', ['minecraft:water_bucket', 'minecraft:sponge'])
    .id('kubejs:moisting_the_sponge_manual_only')
})
```

> **注意**：其他类型的阻止（如粉碎轮自动生成的配方）需要通过 Create 的配置文件控制，不在 KubeJS 中处理。

---

## 移除配方

```js
// 按 ID 移除
event.remove({ id: 'create:crushing/diamond' })

// 按输出物品移除
event.remove({ output: 'create:precision_mechanism' })

// 按输入物品移除
event.remove({ input: 'minecraft:iron_ingot' })

// 按配方类型移除
event.remove({ type: 'create:crushing' })
```

> 以上移除方法也适用于所有其他配方类型。

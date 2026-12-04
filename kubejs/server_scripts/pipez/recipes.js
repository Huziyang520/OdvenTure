ServerEvents.recipes(event => {
    // 物品管道 原料：滴管、铁板、物流运输管道
    event.shaped(
        Item.of('pipez:item_pipe', 32),
        [
            'AAA',
            'B B',
            'AAA'
        ],
        {
            B: Item.of('minecraft:dropper', '{}'),
            A: Item.of('#forge:plates/iron', '{}'),
        }
    )
    // 流体管道 原料：桶、铁板、机械管道
    event.shaped(
        Item.of('pipez:fluid_pipe', 32),
        [
            'AAA',
            'B B',
            'AAA'
        ],
        {
            B: Item.of('#forge:buckets', '{}'),
            A: Item.of('#forge:plates/iron', '{}'),
        }
    )
    // 气体管道 原料：空桶、铁板、加压管道
    event.shaped(
        Item.of('pipez:gas_pipe', 32),
        [
            'AAA',
            'B B',
            'AAA'
        ],
        {
            B: Item.of('mekanism:alloy_infused', '{}'),
            A: Item.of('#forge:plates/iron', '{}'),
        }
    )
    // 能量管道 原料：能量容器、铁板、物流运输管道
    event.shaped(
        Item.of('pipez:energy_pipe', 32),
        [
            'AAA',
            'B B',
            'AAA'
        ],
        {
            B: Item.of('minecraft:redstone_block', '{}'),
            A: Item.of('#forge:plates/iron', '{}'),
        }
    )
    // 通用管道 原料：所有管道、红石块
    event.shaped(
        Item.of('pipez:universal_pipe', 8),
        [
            'ABC',
            'DED',
            'ABC'
        ],
        {
            B: Item.of('pipez:fluid_pipe', '{}'),
            E: Item.of('minecraft:redstone_block', '{}'),
            A: Item.of('pipez:item_pipe', '{}'),
            C: Item.of('pipez:energy_pipe', '{}'),
            D: Item.of('pipez:gas_pipe', '{}')
        }
    )
})

ServerEvents.recipes(event => {
    // 空源块 原料：反物质颗粒、能量单元、精炼黑曜石
    event.shaped(
        Item.of('sourceblock:empty_source_block'),
        [
            'ABA',
            'BCB',
            'ABA'
        ],
        {
            A: Item.of('goety:haunted_jug', '{}'),
            B: Item.of('mekanism:pellet_antimatter', '{}'),
            C: Item.of('ae2:cell_component_256k', '{}')
        }
    )
    // 空物品源块 原料：空源块、铜壳
    event.shaped(
        Item.of('sourceblock:empty_item_source_block'),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            A: Item.of('create:brass_casing', '{}'),
            B: Item.of('sourceblock:empty_source_block', '{}')
        }
    )
})

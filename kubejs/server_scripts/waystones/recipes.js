ServerEvents.recipes(event => {
    // 传送石 原料：石块、绿宝石碎片
        event.shaped(
        Item.of('waystones:warp_stone'),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            A: '#forge:stone',
            B: 'minecraft:emerald'
        }
    )
    // 传送石 原料：石块、紫水晶
        event.shaped(
        Item.of('waystones:warp_stone'),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            A: '#forge:stone',
            B: 'minecraft:amethyst_shard'
        }
    )
})

ServerEvents.recipes(event => {
    // 飞机机身 原料：铁板、木板
    event.shaped(
        Item.of('immersive_aircraft:hull'),
        [
            'AAA',
            'BBB',
            'AAA'
        ],
        {
            B: Item.of('#forge:plates/iron', '{}'),
            A: '#minecraft:planks'
        }
    )
})

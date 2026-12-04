ServerEvents.recipes(event => {
    // 水槽01
    event.shaped(
        Item.of('cookingforblockheads:sink', '{}'),
        [
            'ABA',
            'ACA',
            'AAA'
        ],
        {
            A: Item.of('minecraft:terracotta', '{}'),
            C: Item.of('minecraft:polished_andesite', '{}'),
            B: Item.of('goety:haunted_jug', '{}')
        }
    )
    // 水槽02
    event.shaped(
        Item.of('cookingforblockheads:sink', 2),
        [
            'ABA',
            'ACA',
            'AAA'
        ],
        {
            A: Item.of('minecraft:terracotta', '{}'),
            C: Item.of('minecraft:polished_andesite', '{}'),
            B: Item.of('cookingforblockheads:sink', '{}')
        }
    )
})

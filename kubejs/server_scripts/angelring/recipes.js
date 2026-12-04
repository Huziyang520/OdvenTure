 ServerEvents.recipes(event => {
 event.shaped(
    // 天使指环 原料：金刚石指环、金刚石锭、烈焰之刃、羽毛
        Item.of('angelring:angel_ring'),
        [
            'ABA',
            'CDC',
            ' C '
        ],
        {
            C: Item.of('alltheores:brass_ingot', '{}'),
            D: Item.of('angelring:diamond_ring', '{}'),
            B: Item.of('minecraft:blaze_rod', '{}'),
            A: Item.of('minecraft:feather', '{}')
        }
    )
    })
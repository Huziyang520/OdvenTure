ServerEvents.recipes(event => {
    // 硫磺花蜜 原料：硫磺、龙息、烈焰碎片、恶魂泪
    event.shaped(
        Item.of('bosses_of_mass_destruction:brimstone_nectar'),
        [
            'AB ',
            'CD ',
            '   '
        ],
        {
            A: Item.of('minecraft:netherite_scrap', '{}'),
            B: Item.of('minecraft:dragon_breath', '{}'),
            C: Item.of('minecraft:ghast_tear', '{}'),
            D: Item.of('#forge:dusts/sulfur', '{}')
        }
    )
})

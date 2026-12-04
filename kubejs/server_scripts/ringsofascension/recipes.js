ServerEvents.recipes(event => {
    // 飞行戒指 原料：冰霜戒指、强化合金、装甲喷气背包、水之戒指、鞘翅
    event.shaped(
        Item.of('ringsofascension:ring_flight'),
        [
            'ABA',
            'CDC',
            'AEA'
        ],
        {
            D: 'aether:ice_ring',
            A: 'mekanism:alloy_reinforced',
            B: 'mekanism:jetpack_armored',
            E: 'botania:water_ring',
            C: 'minecraft:elytra'
        }
    )
})

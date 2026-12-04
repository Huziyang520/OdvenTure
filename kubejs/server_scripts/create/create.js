ServerEvents.recipes(event => {
    // 1. 钻石戒指材料压成钻石戒指
    event.recipes.create.pressing(
        'angelring:diamond_ring', 
        'odventure:diamond_ring_material'
    )

    // 2. 机械合成：钻石戒指材料
    event.recipes.create.mechanical_crafting(
        '8x odventure:diamond_ring_material',
        [
            ' DED ',
            'DEFED',
            'EFGFE',
            'DEFED',
            ' DED '
        ],
        {
            D: '#forge:dusts/diamond',
            E: 'minecraft:light_blue_dye',
            F: 'minecraft:blue_dye',
            G: 'angelring:diamond_ring'
        }
    )

    // 3. 灌注合金混合搅拌 (物品红石版本) —— 加热混合
    // 注意：必须在“加热的工作盆”(烈焰人燃烧室/热源)上才会处理
    event.recipes.create.mixing(
        '4x mekanism:alloy_infused',
        ['minecraft:redstone', 'minecraft:iron_ingot']
    ).heated()

    // [调试探针] 非加热版，用于判断是“注册问题”还是“加热显示/生产问题”。
    // 若此条在 JEI 能看到，说明注册正常，问题在加热；若两条都看不到，查 logs/latest.log。
    event.recipes.create.mixing(
        'mekanism:alloy_infused',
        ['minecraft:redstone', 'minecraft:iron_ingot']
    )

})
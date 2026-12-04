ServerEvents.recipes(event => {
    // 动物笼 原料：铁链、铁栏杆、铁存储器
    event.shaped(
        Item.of('cagedmobs:mob_cage'),
        [
            ' A ',
            'B B',
            'CCC'
        ],
        {
            A: Item.of('iceandfire:chain', '{}'),
            B: Item.of('immersiveengineering:steel_fence', '{}'),
            C: Item.of('immersiveengineering:storage_steel', '{}')
        }
    )
        event.smithing(
        Item.of('cagedmobs:netherite_dna_sampler'),
        'minecraft:netherite_upgrade_smithing_template',
        'cagedmobs:diamond_dna_sampler',
        'minecraft:netherite_ingot'
    )
})


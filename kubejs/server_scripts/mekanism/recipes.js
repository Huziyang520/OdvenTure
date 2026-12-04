ServerEvents.recipes(event => {
    // 冶金灌注机 原料：铁板、加热器、红石、钢板
    event.shaped(
        Item.of('mekanism:metallurgic_infuser'),
        [
            'ABA',
            'CDC',
            'ABA'
        ],
        {
            B: Item.of('immersiveengineering:furnace_heater', '{}'),
            A: Item.of('#forge:plates/iron', '{}'),
            C: Item.of('minecraft:redstone', '{}'),
            D: Item.of('#forge:plates/steel', '{}')
        }
    )
    // 机械Suit 头盔 原料：HDPE板、反物质颗粒、龙钢火胸甲、钋颗粒、龙钢冰胸甲、终极感应单元、龙钢雷电胸甲
    event.shaped(
        Item.of('mekanism:mekasuit_helmet'),
        [
            'ABA',
            'CDE',
            'FGF'
        ],
        {
            A: 'mekanism:hdpe_sheet',
            B: 'mekanism:pellet_antimatter',
            C: 'iceandfire:dragonsteel_fire_helmet',
            F: 'mekanism:pellet_polonium',
            D: 'iceandfire:dragonsteel_ice_helmet',
            G: 'mekanism:ultimate_induction_cell',
            E: 'iceandfire:dragonsteel_lightning_helmet'
        }
    )
    // 机械Suit 胸甲
    event.shaped(
        Item.of('mekanism:mekasuit_bodyarmor'),
        [
            'ABA',
            'CDE',
            'FGF'
        ],
        {
            A: 'mekanism:hdpe_sheet',
            E: 'iceandfire:dragonsteel_lightning_chestplate',
            B: 'mekanism:pellet_antimatter',
            F: 'mekanism:pellet_polonium',
            C: 'iceandfire:dragonsteel_fire_chestplate',
            G: 'mekanism:ultimate_induction_cell',
            D: 'iceandfire:dragonsteel_ice_chestplate'
        }
    )
    // 机械Suit 腿甲
    event.shaped(
        Item.of('mekanism:mekasuit_pants'),
        [
            'ABA',
            'CDE',
            'FGF'
        ],
        {
            A: 'mekanism:hdpe_sheet',
            C: 'iceandfire:dragonsteel_fire_leggings',
            B: 'mekanism:pellet_antimatter',
            F: 'mekanism:pellet_polonium',
            E: 'iceandfire:dragonsteel_lightning_leggings',
            G: 'mekanism:ultimate_induction_cell',
            D: 'iceandfire:dragonsteel_ice_leggings'
        }
    )
    // 机械Suit 靴子
    event.shaped(
        Item.of('mekanism:mekasuit_boots'),
        [
            'ABA',
            'CDE',
            'FGF'
        ],
        {
            A: 'mekanism:hdpe_sheet',
            B: 'mekanism:pellet_antimatter',
            F: 'mekanism:pellet_polonium',
            C: 'iceandfire:dragonsteel_fire_boots',
            E: 'iceandfire:dragonsteel_lightning_boots',
            G: 'mekanism:ultimate_induction_cell',
            D: 'iceandfire:dragonsteel_ice_boots'
        }
    )
    // 机械工具 原料：HDPE板、反物质颗粒、龙钢火剑、钋颗粒、龙钢冰剑、终极感应单元、龙钢雷电剑
    event.shaped(
        Item.of('mekanism:meka_tool'),
        [
            'ABA',
            'CDE',
            'FGF'
        ],
        {
            A: 'mekanism:hdpe_sheet',
            B: 'mekanism:pellet_antimatter',
            E: 'iceandfire:dragonsteel_lightning_sword',
            F: 'mekanism:pellet_polonium',
            C: 'iceandfire:dragonsteel_fire_sword',
            G: 'mekanism:ultimate_induction_cell',
            D: 'iceandfire:dragonsteel_ice_sword'
        }
    )
    // 原子破坏者 原料：原子合金、烈焰之心、能量单元、精炼黑曜石
    event.shaped(
        Item.of('mekanism:atomic_disassembler'),
        [
            'ABA',
            ' C ',
            ' D '
        ],
        {
            A: 'mekanism:alloy_atomic',
            C: 'ae2:dense_energy_cell',
            B: 'mekanism:block_refined_obsidian',
            D: 'mekanism:ingot_refined_obsidian'
        }
    )
})

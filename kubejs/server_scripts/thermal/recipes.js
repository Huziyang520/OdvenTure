ServerEvents.recipes(event => {
    // 冲压机 原料：铁板、铜板、红石、钢板
    event.shaped(
        Item.of('thermal:machine_smelter'),
        [
            'ABC',
            'DEF',
            'GHG'
        ],
        {
            A: Item.of('#forge:ingots/bronze', '{}'),
            C: Item.of('#forge:ingots/constantan', '{}'),
            F: Item.of('#forge:ingots/electrum', '{}'),
            B: Item.of('create:brass_ingot', '{}'),
            G: Item.of('#forge:gears/invar', '{}'),
            D: Item.of('tconstruct:rose_gold_ingot', '{}'),
            E: Item.of('thermal:machine_frame', '{}'),
            H: Item.of('thermal:rf_coil', '{}')
        }
    )
})

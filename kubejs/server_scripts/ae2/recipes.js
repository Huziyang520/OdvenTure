ServerEvents.recipes(event => {
    // 充能器 原料：铁板、铜板
    event.shaped(
        Item.of('ae2:charger', 2),
        [
            'ABA',
            'A  ',
            'ABA'
        ],
        {
            A: Item.of('#forge:plates/iron', '{}'),
            B: Item.of('#forge:plates/copper', '{}')
        }
    )
    // 刻印机 原料：铁板、粘性活塞、铜板
    event.shaped(
        Item.of('ae2:inscriber', 2),
        [
            'ABA',
            'C A',
            'ABA'
        ],
        {
            B: Item.of('minecraft:sticky_piston', '{}'),
            A: Item.of('#forge:plates/iron', '{}'),
            C: Item.of('#forge:plates/copper', '{}')
        }
    )
    // 驱动器 原料：工程处理器、荧光玻璃线缆、钢板
    event.shaped(
        Item.of('ae2:drive'),
        [
            'ABA',
            'C C',
            'ABA'
        ],
        {
            B: Item.of('ae2:engineering_processor', '{}'),
            C: Item.of('ae2:fluix_glass_cable', '{}'),
            A: Item.of('#forge:plates/steel', '{}')
        }
    )
})

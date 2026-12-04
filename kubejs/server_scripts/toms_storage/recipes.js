ServerEvents.recipes(event => {
    // 高级无线终端 原料：黑染料、无线终端
        event.shaped(
        Item.of('toms_storage:ts.adv_wireless_terminal'),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            B: Item.of('toms_storage:ts.wireless_terminal', '{}'),
            A: Item.of('minecraft:black_dye', '{}')
        }
    )
    // 仓库连接器 原料：铁锭、木板、箱子
            event.shaped(
        Item.of('toms_storage:ts.inventory_connector'),
        [
            'ABA',
            'BCB',
            'ABA'
        ],
        {
            C: 'minecraft:iron_ingot',
            B: '#forge:chests/wooden',
            A: '#minecraft:planks'
        }
    )
})

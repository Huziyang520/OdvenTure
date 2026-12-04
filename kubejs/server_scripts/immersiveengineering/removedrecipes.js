ServerEvents.recipes(event => {
    // 移除所有输入包含工程师锤的配方,输出包含板材的配方
    event.remove({
        input: 'immersiveengineering:hammer',
        output: '#forge:plates'
    })
    // 移除所有输入包含线缆切割器的配方,输出包含线材的配方
    event.remove({
        input: Item.of('immersiveengineering:wirecutter'),
        output: '#forge:wires'
    })
    // 移除所有输入包含铁锭的配方,输出包含工程师锤的配方
    event.remove({
        input: Item.of('minecraft:iron_ingot'),
        output: 'immersiveengineering:hammer'
    })
})

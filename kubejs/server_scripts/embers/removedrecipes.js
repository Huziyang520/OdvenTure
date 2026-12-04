ServerEvents.recipes(event => {
    // 移除所有输入包含Tinker锤的配方,输出包含板材的配方
    event.remove({
        input: 'embers:tinker_hammer',
        output: '#forge:plates'
    })
})

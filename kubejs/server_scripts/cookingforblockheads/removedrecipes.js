ServerEvents.recipes(event => {
    // 移除水桶做水槽的配方
    event.remove({
        input: 'minecraft:water_bucket',
        output: 'cookingforblockheads:sink'
    })
})

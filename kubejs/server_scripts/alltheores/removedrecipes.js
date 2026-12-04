ServerEvents.recipes(event => {
    // 移除所有锤子-板的配方
    event.remove({
        input: '#alltheores:ore_hammers',
        output: '#forge:plates'
    }),
    // 移除所有锤子-钢尘的配方
    event.remove({
        input: '#alltheores:ore_hammers',
        output: '#forge:dusts/steel'
    })
})
ServerEvents.recipes(event => {
    // 移除飞机机身原版配方
    event.remove({ output: 'immersive_aircraft:hull' })
})

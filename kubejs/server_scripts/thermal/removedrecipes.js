ServerEvents.recipes(event => {
    // 移除冲压机原版配方
    event.remove({ output: 'thermal:machine_smelter' })
})

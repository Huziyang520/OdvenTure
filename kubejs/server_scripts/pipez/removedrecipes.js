ServerEvents.recipes(event => {
    // 移除Pipez原版配方
    const items = [
        'pipez:item_pipe',
        'pipez:fluid_pipe',
        'pipez:gas_pipe',
        'pipez:energy_pipe',
        'pipez:universal_pipe'
    ]
    items.forEach(id => event.remove({ output: id }))
})

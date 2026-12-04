ServerEvents.recipes(event => {
    // 移除AE2原版配方
    const items = [
        'ae2:charger',
        'ae2:inscriber',
        'ae2:drive'
    ]
    items.forEach(id => event.remove({ output: id }))
})

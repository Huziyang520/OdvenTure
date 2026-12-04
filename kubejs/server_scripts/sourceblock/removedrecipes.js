ServerEvents.recipes(event => {
    // 移除Sourceblock原版配方
    const items = [
        'sourceblock:empty_source_block',
        'sourceblock:empty_item_source_block'
    ]
    items.forEach(id => event.remove({ output: id }))
})

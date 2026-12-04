ServerEvents.recipes(event => {
    // 移除传送石配方
    event.remove({ output: 'waystones:warp_stone' })
})
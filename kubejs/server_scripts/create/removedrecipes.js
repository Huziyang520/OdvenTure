ServerEvents.recipes(event => {
    // 移除搅拌器原版配方
    event.remove({ output: 'create:whisk' 
    });
    event.remove({ output: 
        "create:empty_blaze_burner"

    })
})

ServerEvents.recipes(event => {
    // 移除动物笼原版配方
    event.remove({ output: 'cagedmobs:mob_cage' })
    event.remove({ output: 'cagedmobs:netherite_dna_sampler' })
})

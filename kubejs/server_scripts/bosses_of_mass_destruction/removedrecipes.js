ServerEvents.recipes(event => {
    // 移除硫磺花蜜原版配方
    event.remove({ output: 'bosses_of_mass_destruction:brimstone_nectar' })
})

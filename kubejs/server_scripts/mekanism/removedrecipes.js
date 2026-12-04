ServerEvents.recipes(event => {
    // 移除Mekanism原版配方
    const items = [
        'mekanism:metallurgic_infuser',
        'mekanism:mekasuit_helmet',
        'mekanism:mekasuit_bodyarmor',
        'mekanism:mekasuit_pants',
        'mekanism:mekasuit_boots',
        'mekanism:meka_tool',
        'mekanism:atomic_disassembler'
    ]
    items.forEach(id => event.remove({ output: id }))
})

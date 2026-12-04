// priority: 0
// 注册自定义物品

StartupEvents.registry('item', event => {
    // 钻石指环材料（Diamond Ring Material）
    event.create('odventure:diamond_ring_material')
        .displayName('§b钻石戒指材料')
        .maxStackSize(64)
        .texture('odventure:item/diamond_ring_material')
        .tooltip('§7简单模式奖励')
        .rarity('COMMON')

    // 欧布之环（Orb Ring）
    event.create('odventure:orb_ring')
        .displayName('§b欧布之环')
        .maxStackSize(1)
        .texture('odventure:item/orb_ring')
        .tooltip('§7寄宿着光之力量的圆环')
        .rarity('RARE')

    // 黑暗之环（Dark Ring）
    event.create('odventure:dark_ring')
        .displayName('§c黑暗之环')
        .maxStackSize(1)
        .texture('odventure:item/dark_ring')
        .tooltip('§7寄宿着黑暗力量的圆环')
        .rarity('RARE')
})

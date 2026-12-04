ServerEvents.recipes(event => {
    // 下界合金活板门 原料：金活板门、下界合金粒
    event.shapeless(
        Item.of('supplementaries:netherite_trapdoor'),
        [
            'supplementaries:gold_trapdoor',
            '#forge:nuggets/netherite'
        ]
    )
})

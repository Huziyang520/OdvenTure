ServerEvents.recipes(event => {
    // 搅拌器 原料：铁板、合金板、安山岩石块
    event.shaped(
        Item.of('create:whisk'),
        [
            ' A ',
            'BAB',
            'BBB'
        ],
        {
            B: Item.of('#forge:plates/invar', '{}'),
            A: Item.of('create:andesite_alloy', '{}')
        }
    )
   
    // 保险箱 原料：铁板、合金板
    event.recipes.create.item_application(
        'create:item_vault',
         ['minecraft:barrel', '#forge:plates/iron']
    );
    // 流体储罐 原料：铁板、铜板
    event.recipes.create.item_application(
        'create:fluid_tank',
         ['minecraft:barrel', '#forge:plates/copper']
    );
    // 木制储罐 原料：木板、合金板
     event.recipes.create.item_application(
        'immersiveengineering:wooden_barrel',
         ['minecraft:barrel', '#forge:treated_wood_slab']
    );
    // 金属储罐 原料：铁板、合金板
     event.recipes.create.item_application(
        'immersiveengineering:metal_barrel',
         ['immersiveengineering:wooden_barrel', 'immersiveengineering:slab_sheetmetal_iron']
    );
    // 烈焰人燃烧室 原料：下界石块、钢锭
        event.shaped(
        Item.of('create:empty_blaze_burner'),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            A: '#forge:nugget/steel',
            B: 'minecraft:netherrack'
        }
    )
})

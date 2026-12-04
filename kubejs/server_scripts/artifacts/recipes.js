ServerEvents.recipes(event => {
    // 挖掘爪 原料：铁镐、铁斧、铁锹、铁锄、机械手
    event.shaped(
        Item.of('artifacts:digging_claws'),
        [
            ' A ',
            'BCD',
            ' E '
        ],
        {
            B: 'minecraft:iron_axe',
            D: 'minecraft:iron_hoe',
            A: 'minecraft:iron_shovel',
            C: 'create:deployer',
            E: 'minecraft:iron_pickaxe'
        }
    )
    // 夜视护目镜 原料：夜视药水、工程师护目镜、发光金属板
    event.shaped(
        Item.of('artifacts:night_vision_goggles'),
        [
            ' A ',
            'BCB',
            ' A '
        ],
        {
            A: Item.of('thermal:lumium_plate', '{}'),
            C: Item.of('botania:cosmetic_engineer_goggles', '{}'),
            B: Item.of('minecraft:potion', '{Potion:"minecraft:long_night_vision"}').strongNBT()
        }
    )
    // 氦气火烈鸟 原料：氢气球、线材、绳索
    event.shaped(
        Item.of('artifacts:helium_flamingo'),
        [
            ' A ',
            'BCB',
            'DDD'
        ],
        {
            A: Item.of('minecraft:potion', '{Potion:"minecraft:water_breathing"}').strongNBT(),
            B: 'immersive_aircraft:hull',
            D: 'immersive_aircraft:sail',
            C: 'cataclysm:belt_of_beginner'
        }
    )
    // 加热镐 原料：银板、鞭打手套、炽热锭
    event.shaped(
        Item.of('artifacts:pickaxe_heater'),
        [
            ' A ',
            'ABA',
            ' C '
        ],
        {
            A: Item.of('thermal:silver_plate', '{}'),
            B: Item.of('goety:thrash_glove', '{}'),
            C: Item.of('twilightforest:fiery_ingot', '{}')
        }
    )
})

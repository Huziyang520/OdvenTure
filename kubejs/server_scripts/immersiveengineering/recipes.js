ServerEvents.recipes(event => {
    // 工程师锤 原料：铁板、处理过的木棍、线
    event.shaped(
        Item.of('immersiveengineering:hammer', '{Damage:0}'),
        [
            ' AB',
            ' CA',
            'C  '
        ],
        {
            A: Item.of('#forge:plates/iron', '{}'),
            C: '#forge:rods/wooden',
            B: Item.of('minecraft:string', '{}')
        }
    )
    
}) 

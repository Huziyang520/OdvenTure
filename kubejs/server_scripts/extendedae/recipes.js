ServerEvents.recipes(event => {
    // 无限水元件 原料：钻石、artz玻璃、水桶、水槽、16k单元组件
    event.shaped(
        Item.of('expatternprovider:infinity_cell', {record: {"#c": "ae2:f", id: "minecraft:water"}}),
        [
            'ABA',
            'CDC',
            'EEE'
        ],
        {
            E: 'minecraft:diamond',
            A: 'ae2:quartz_glass',
            C: 'minecraft:water_bucket',
            B: 'cookingforblockheads:sink',
            D: 'ae2:cell_component_16k'
        }
    )
})

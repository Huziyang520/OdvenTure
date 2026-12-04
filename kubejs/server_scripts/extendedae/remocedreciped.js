ServerEvents.recipes(event => {
    // 移除无限水元件配方
    event.remove({
        output: {
            item: 'expatternprovider:infinity_cell',
            nbt: {
                record: {
                    "#c": "ae2:f",
                    id: "minecraft:water"
                }
            }
        }
    })
})

ServerEvents.recipes(event => {
    // 线缆 原料：石英处理过的铁、线缆模具、线缆
     event.custom({
        type: "immersiveengineering:metal_press",
        input: {
            item: "refinedstorage:quartz_enriched_iron"
        },
        mold: "immersiveengineering:mold_rod",
        result: {
            item: "refinedstorage:cable",
            count: 8
        },
        energy: 2400
        }
    )  
    // 石英玻璃线缆 原料：石英处理过的铁、线缆模具、石英玻璃线缆
    event.custom({
        type: "immersiveengineering:metal_press",
        input: { 
            item: "ae2:fluix_crystal"
        },
        mold: "immersiveengineering:mold_rod",
        result: {
            item: "ae2:fluix_glass_cable",
            count: 8
        },
        energy: 2400
        }
    )  
    })
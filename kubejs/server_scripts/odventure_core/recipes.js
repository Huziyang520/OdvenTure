ServerEvents.recipes(event => {
    // 暮色奖杯
    event.shaped(
        Item.of('odventure_core:trophy_base', '{BlockEntityTag:{ContentId:"twilightforest:twilight_portal_miniature_structure",ContentLocked:1b,ContentType:"BLOCK",CustomName:"暮色奖杯",DisplayScale:1.5f,DisplayY:-0.1f,DisplayYaw:0.0f,NameLocked:1b}}'),
        [
            'AAA',
            'ABA',
            'BCB'
        ],
        {
            C: Item.of('minecraft:smooth_stone_slab', '{}'),
            A: Item.of('twilightforest:fiery_block', '{}'),
            B: Item.of('twilightforest:magic_map_focus', '{}')
        }
    )
    // 牛牛奖杯
    event.shaped(
        Item.of(Item.of('odventure_core:trophy_base', '{BlockEntityTag:{ContentId:"minecraft:cow",ContentLocked:1b,ContentType:"ENTITY",CustomName:"硕牛奖杯",DisplayScale:1.0f,DisplayY:0.0f,DisplayYaw:0.0f,NameLocked:1b}}')),
        [
            'ABC',
            'DEF',
            'GHI'
        ],
        {
            D: 'minecraft:diamond_block',
            A: 'minecraft:lapis_block',
            F: 'minecraft:redstone_block',
            B: 'minecraft:milk_bucket',
            C: 'minecraft:emerald_block',
            E: 'minecraft:iron_block',
            H: 'minecraft:smooth_stone_slab',
            G: 'minecraft:quartz_block',
            I: 'minecraft:gold_block'
        }
    )
    // RS奖杯
    event.shaped(
        Item.of('odventure_core:trophy_base', '{BlockEntityTag:{ContentId:"refinedstorage:portable_grid",ContentLocked:1b,ContentType:"BLOCK",CustomName:"RS奖杯",DisplayScale:1.2f,DisplayY:0.0f,DisplayYaw:4.0f,NameLocked:1b}}'),
        [
            'AAA',
            'BCD',
            'EFG'
        ],
        {
            D: Item.of('refinedstorage:crafting_grid', '{}'),
            E: Item.of('refinedstorage:network_transmitter', '{}'),
            G: Item.of('refinedstorage:network_receiver', '{}'),
            F: Item.of('minecraft:smooth_stone_slab', '{}'),
            B: Item.of('refinedstorage:pattern_grid', '{}'),
            C: Item.of('refinedstorage:cyan_grid', '{}'),
            A: Item.of('rsinfinitybooster:dimension_card', '{}')
        }
    )
    // liluo23的头颅 原料：猪排、猪皮
    event.shaped(
        Item.of('minecraft:player_head', '{SkullOwner:{Id:[I;1892393195,1299400517,-2064133607,430781882],Name:"liluo23",Properties:{textures:[{Signature:"tf/GMJ6zBKQIxcMvlmx2I/CjKO3AubXT0YXC48WYiBd5S4WdDU9hXES620H48FiqdYu/cCV4fUydG0EVUy1r35/DUbBCaqsNToxrW2nHkliOIGD5nfthRlt5nEgPtttqDD2+iEQs6RDMWnm++M9pkA0uyUwHSO+jD3XkQwQpFM1GrhfIsoL/J+sCRwxqIv+VCl2ogYmjtrLbWb2ZMymTSCXP1E8G/hIIwi8OJLht2JffsOABdComMMKhK9tKtmHN3eZ927aYNYtDh9GkRu1dXJGT9u8aynOqJP5I3WDyuFoCBzHPrdpoAE0HlKvXp8c+2+YOZzR+l0dlICtwCujyFHMZ97pHu9fyIoFpleXhZhnt3yanspeHS2jLAzdyv2pCOtXav93O7NGIFYjFcd/8b32gzv6ToboE85AGOyndCOKuHd08pKCYkDNFcrmbq38wx/eOnl/T5CzVMrkJOoHEl7s9JuPXP5kzIGj94nCyYD1lc1WtqQsfX4AAATZFCMBLA8pYvcV4WSwPgnsIOiRrdhMiJBfJ5Gdw4zggaXEdBQtdH8rdZmXio91lUdnqZ7cjl+4G6qb4YlubUzfrKeR10GAm/pKLvneOjBmo6HdcdVTCGRMXpCq1CORCClpiHYWiQymKzC4met0chFDw8b+N2xq1ZRR3g4+cPFZ7Vzfc5/s=",Value:"ewogICJ0aW1lc3RhbXAiIDogMTc4MTY4OTE4NjQzMSwKICAicHJvZmlsZUlkIiA6ICI3MGNiYTBlYjRkNzM0NzQ1ODRmN2QyMTkxOWFkMzViYSIsCiAgInByb2ZpbGVOYW1lIiA6ICJsaWx1bzIzIiwKICAic2lnbmF0dXJlUmVxdWlyZWQiIDogdHJ1ZSwKICAidGV4dHVyZXMiIDogewogICAgIlNLSU4iIDogewogICAgICAidXJsIiA6ICJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzljNWM2YzE0YTM3NWRiOGUxNGI2MDA1YjJlN2Q2NjRjY2Y4MTI3ODQ0YThmMmIwZjQ0NWViM2FhNTE2N2I5YyIsCiAgICAgICJtZXRhZGF0YSIgOiB7CiAgICAgICAgIm1vZGVsIiA6ICJzbGltIgogICAgICB9CiAgICB9LAogICAgIkNBUEUiIDogewogICAgICAidXJsIiA6ICJodHRwOi8vdGV4dHVyZXMubWluZWNyYWZ0Lm5ldC90ZXh0dXJlLzI4ZGU0YTgxNjg4YWQxOGI0OWU3MzVhMjczZTA4NmMxOGYxZTM5NjY5NTYxMjNjY2I1NzQwMzRjMDZmNWQzMzYiCiAgICB9CiAgfQp9"}]}}}'),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            B: Item.of('minecraft:porkchop', '{}'),
            A: Item.of('irons_spellbooks:hogskin', '{}')
        }
    )
    // 更多熔炉奖杯
    event.shaped(
        Item.of(Item.of('odventure_core:trophy_base', '{BlockEntityTag:{ContentId:"ironfurnaces:million_furnace",ContentLocked:1b,ContentType:"BLOCK",CustomName:"更多熔炉奖杯",DisplayScale:1.0f,DisplayY:0.0f,DisplayYaw:0.0f,NameLocked:1b}}')),
        [
            'AAA',
            'AAA',
            'BCB'
        ],
        {
            A: Item.of('ironfurnaces:million_furnace', '{}'),
            C: Item.of('minecraft:smooth_stone_slab', '{}'),
            B: Item.of('minecraft:nether_star', '{}')
        }
    )
    // 天境奖杯
    event.shaped(
        Item.of('odventure_core:trophy_base', '{BlockEntityTag:{ContentId:"aether:sun_spirit",ContentLocked:1b,ContentType:"ENTITY",CustomName:"天境奖杯",DisplayScale:1.0f,DisplayY:0.0f,DisplayYaw:0.0f,NameLocked:1b}}'),
        [
            'ABC',
            'DEF',
            'GHI'
        ],
        {
            D: Item.of('aether_treasure_reforging:pyral_block', '{}'),
            F: Item.of('aether_treasure_reforging:valkyrum_block', '{}'),
            H: Item.of('minecraft:smooth_stone_slab', '{}'),
            I: Item.of('deep_aether:brass_dungeon_key', '{}'),
            C: Item.of('aether:gold_dungeon_key', '{}'),
            G: Item.of('aether:bronze_dungeon_key', '{}'),
            A: Item.of('aether:silver_dungeon_key', '{}'),
            B: Item.of('aether:sun_altar', '{}'),
            E: Item.of('lost_aether_content:platinum_key', '{}')
        }
    )
    // 冰火奖杯
    event.shaped(
        Item.of('odventure_core:trophy_base', '{BlockEntityTag:{ContentId:"iceandfire:hippogryph",ContentLocked:1b,ContentType:"ENTITY",CustomName:"冰火奖杯",DisplayScale:1.0f,DisplayY:0.0f,DisplayYaw:0.0f,NameLocked:1b}}'),
        [
            'ABC',
            'DEF',
            'GHI'
        ],
        {
            D: Item.of('iceandfire:dragonsteel_fire_block', '{}'),
            H: Item.of('minecraft:smooth_stone_slab', '{}'),
            A: Item.of('iceandfire:cockatrice_eye', '{}'),
            C: Item.of('iceandfire:siren_tear', '{}'),
            G: Item.of('iceandfire:hippocampus_fin', '{}'),
            E: Item.of('iceandfire:dragonsteel_ice_block', '{}'),
            B: Item.of('iceandfire:pixie_wings', '{}'),
            I: Item.of('iceandfire:deathworm_tounge', '{}'),
            F: Item.of('iceandfire:dragonsteel_lightning_block', '{}')
        }
    )
    // 通用机械奖杯
    event.shaped(
        Item.of('odventure_core:trophy_base', '{BlockEntityTag:{ContentId:"mekanism:robit",ContentLocked:1b,ContentType:"ENTITY",CustomName:"通用机械奖杯",DisplayScale:1.0f,DisplayY:0.0f,DisplayYaw:0.0f,NameLocked:1b}}'),
        [
            'ABC',
            'DEF',
            'GHI'
        ],
        {
            A: Item.of('mekanism:mekasuit_helmet', '{}'),
            E: Item.of('mekanism:pellet_antimatter', '{}'),
            F: Item.of('mekanism:mekasuit_pants', '{}'),
            D: Item.of('mekanism:mekasuit_bodyarmor', '{}'),
            H: Item.of('minecraft:smooth_stone_slab', '{}'),
            B: Item.of('mekanism:meka_tool', '{}'),
            G: Item.of('mekanism:ultimate_induction_provider', '{}'),
            C: Item.of('mekanism:mekasuit_boots', '{}'),
            I: Item.of('mekanism:ultimate_induction_cell', '{mekData:{EnergyContainers:[]}}')
        }
    )
    // 沉浸工程奖杯
        event.shaped(
        Item.of('odventure_core:trophy_base', '{BlockEntityTag:{ContentId:"immersiveengineering:metal_press",ContentLocked:1b,ContentType:"BLOCK",CustomName:"沉浸工程奖杯",DisplayScale:0.5f,DisplayY:0.3f,DisplayYaw:0.0f,NameLocked:1b}}'),
        [
            'ABA',
            'CDC',
            'BEB'
        ],
        {
            C: Item.of('immersiveengineering:conveyor_basic', '{}'),
            B: Item.of('cagedmobs:star_infused_netherite_block', '{}'),
            E: Item.of('minecraft:smooth_stone_slab', '{}'),
            A: Item.of('advanced_ae:quantum_alloy_plate', '{}'),
            D: Item.of('thermal:netherite_plate', '{}')
        }
    )
})

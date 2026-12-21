// priority: -30
"use strict";

// TerraFirmaGreg 0.13.21, Immersive Vehicles 25.0.0.
// Each paint entry holds [item ID, TFC dye, integrated circuit setting].
// Keep the same table for vehicle tags and workshop outputs.
const tfgWorkshopExtras = [
    {
        // nugget
        tag: 'mts:nugget',
        variants: [
            ["mts:belroftmotors.nugget_blue", "blue", 27],
            ["mts:belroftmotors.nugget_cyan", "cyan", 27],
            ["mts:belroftmotors.nugget_gray", "gray", 27],
            ["mts:belroftmotors.nugget_black", "black", 27],
            ["mts:belroftmotors.nugget_brown", "brown", 27],
            ["mts:belroftmotors.nugget_cherry_red", "red", 27],
            ["mts:belroftmotors.nugget_copper", "orange", 27],
            ["mts:belroftmotors.nugget_green", "green", 27],
            ["mts:belroftmotors.nugget_emerald", "green", 28],
            ["mts:belroftmotors.nugget_purple", "purple", 27],
            ["mts:belroftmotors.nugget_red", "red", 28],
            ["mts:belroftmotors.nugget_tan", "yellow", 27],
            ["mts:belroftmotors.nugget_white", "white", 27],
            ["mts:belroftmotors.nugget_white_sport", "white", 28],
            ["mts:belroftmotors.nugget_yellow", "yellow", 28]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.bee_i3_engine', '#create:valve_handles', '6x #forge:glass',
                    '2x #gtceu:circuits/lv', '2x #gtceu:batteries/lv', '6x #forge:plates/invar',
                    '2x #forge:frames/invar', '4x mts:mtsofficialpack.headlight', '3x #forge:springs/steel')
                .inputFluids(Fluid.of('gtceu:tin', 1152),
                    Fluid.of('tfc:' + row[1] + '_dye', 864))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.LV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // nugget_police
        tag: 'mts:nugget',
        variants: [
            ["mts:belroftmotors.nugget_police_black", "black", 30],
            ["mts:belroftmotors.nugget_police_blue", "blue", 30],
            ["mts:belroftmotors.nugget_police_green", "green", 30]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.bee_i3_engine', '#create:valve_handles', '6x #forge:glass',
                    '2x #gtceu:circuits/lv', '2x #gtceu:batteries/lv', '6x #forge:plates/invar',
                    '2x #forge:frames/invar', '4x mts:mtsofficialpack.headlight', '3x #forge:springs/steel',
                    'gtceu:lv_sensor')
                .inputFluids(Fluid.of('gtceu:tin', 1152),
                    Fluid.of('tfc:' + row[1] + '_dye', 864))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.LV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // galore
        tag: 'mts:galore',
        variants: [
            ["mts:belroftmotors.galore_black", "black", 27],
            ["mts:belroftmotors.galore_blue", "blue", 27],
            ["mts:belroftmotors.galore_brown", "brown", 27],
            ["mts:belroftmotors.galore_cherry_red", "red", 27],
            ["mts:belroftmotors.galore_copper", "orange", 27],
            ["mts:belroftmotors.galore_cyan", "cyan", 27],
            ["mts:belroftmotors.galore_dark_cherry", "red", 28],
            ["mts:belroftmotors.galore_emerald", "green", 27],
            ["mts:belroftmotors.galore_gray", "gray", 27],
            ["mts:belroftmotors.galore_green", "green", 28],
            ["mts:belroftmotors.galore_khaki", "light_gray", 27],
            ["mts:belroftmotors.galore_marine", "blue", 28],
            ["mts:belroftmotors.galore_olive", "green", 29],
            ["mts:belroftmotors.galore_purple", "purple", 27],
            ["mts:belroftmotors.galore_red", "red", 29],
            ["mts:belroftmotors.galore_tan", "yellow", 27],
            ["mts:belroftmotors.galore_white", "white", 27],
            ["mts:belroftmotors.galore_yellow", "yellow", 28]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.engine_comet_i4', '#create:valve_handles', '6x #forge:glass',
                    '2x #gtceu:circuits/lv', '2x #gtceu:batteries/lv', '8x #forge:plates/invar',
                    '2x #forge:frames/invar', '4x mts:mtsofficialpack.headlight', '4x #forge:springs/steel')
                .inputFluids(Fluid.of('gtceu:tin', 1152),
                    Fluid.of('tfc:' + row[1] + '_dye', 864))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.LV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // fisker_type_b
        tag: 'mts:fisker_type_b',
        variants: [
            ["mts:belroftmotors.fisker_type_b_black", "black", 27],
            ["mts:belroftmotors.fisker_type_b_blue", "blue", 27],
            ["mts:belroftmotors.fisker_type_b_brown", "brown", 27],
            ["mts:belroftmotors.fisker_type_b_cherry_red", "red", 27],
            ["mts:belroftmotors.fisker_type_b_copper", "orange", 27],
            ["mts:belroftmotors.fisker_type_b_cyan", "cyan", 27],
            ["mts:belroftmotors.fisker_type_b_emerald", "green", 27],
            ["mts:belroftmotors.fisker_type_b_gray", "gray", 27],
            ["mts:belroftmotors.fisker_type_b_khaki", "light_gray", 27],
            ["mts:belroftmotors.fisker_type_b_marine", "blue", 28],
            ["mts:belroftmotors.fisker_type_b_olive", "green", 28],
            ["mts:belroftmotors.fisker_type_b_purple", "purple", 27],
            ["mts:belroftmotors.fisker_type_b_red", "red", 28],
            ["mts:belroftmotors.fisker_type_b_tan", "yellow", 27],
            ["mts:belroftmotors.fisker_type_b_white", "white", 27],
            ["mts:belroftmotors.fisker_type_b_yellow", "yellow", 28]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.engine_tuna', '5x #forge:glass', '2x #forge:frames/invar',
                    '10x #forge:plates/invar', '#gtceu:circuits/ulv', 'create:controls',
                    '2x #gtceu:batteries/lv', '4x #forge:single_cables/tin', 'mts:belroftmotors.tuna_propeller')
                .inputFluids(Fluid.of('gtceu:rubber', 1152),
                    Fluid.of('tfc:' + row[1] + '_dye', 864))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.LV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // adventure_police
        tag: 'mts:adventure',
        variants: [
            ["mts:belroftmotors.adventure_police_black", "black", 27],
            ["mts:belroftmotors.adventure_police_blue", "blue", 27],
            ["mts:belroftmotors.adventure_police_green", "green", 27],
            ["mts:belroftmotors.adventure_police_black_white", "black", 28],
            ["mts:belroftmotors.adventure_police_blue_white", "blue", 28],
            ["mts:belroftmotors.adventure_police_green_white", "green", 28],
            ["mts:belroftmotors.adventure_police_marine_white", "cyan", 27],
            ["mts:belroftmotors.adventure_police_marine", "blue", 29],
            ["mts:belroftmotors.adventure_police_white", "white", 27]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.enginepounderv8', '#create:valve_handles', '8x gtceu:tempered_glass',
                    '2x #gtceu:circuits/mv', '2x gtceu:computer_monitor_cover', '2x #gtceu:batteries/mv',
                    '16x #forge:plates/magnalium', '4x #forge:frames/aluminium', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/aluminium', 'gtceu:mv_sensor')
                .inputFluids(Fluid.of('gtceu:soldering_alloy', 1440),
                    Fluid.of('gtceu:polyethylene', 1440),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // emperor
        tag: 'mts:emperor',
        variants: [
            ["mts:belroftmotors.emperor_black", "black", 27],
            ["mts:belroftmotors.emperor_blue", "blue", 27],
            ["mts:belroftmotors.emperor_brown", "brown", 27],
            ["mts:belroftmotors.emperor_cherry_red", "red", 27],
            ["mts:belroftmotors.emperor_copper", "orange", 27],
            ["mts:belroftmotors.emperor_cyan", "cyan", 27],
            ["mts:belroftmotors.emperor_emerald", "green", 27],
            ["mts:belroftmotors.emperor_gray", "gray", 27],
            ["mts:belroftmotors.emperor_green", "green", 28],
            ["mts:belroftmotors.emperor_khaki", "light_gray", 27],
            ["mts:belroftmotors.emperor_marine", "blue", 28],
            ["mts:belroftmotors.emperor_olive", "green", 29],
            ["mts:belroftmotors.emperor_purple", "purple", 27],
            ["mts:belroftmotors.emperor_red", "red", 28],
            ["mts:belroftmotors.emperor_tan", "yellow", 27],
            ["mts:belroftmotors.emperor_yellow_checkers", "yellow", 28],
            ["mts:belroftmotors.emperor_white", "white", 27],
            ["mts:belroftmotors.emperor_yellow", "yellow", 29]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.engine_royal_v8', '#create:valve_handles', '8x gtceu:tempered_glass',
                    '2x #gtceu:circuits/mv', '2x gtceu:computer_monitor_cover', '2x #gtceu:batteries/mv',
                    '16x #forge:plates/magnalium', '4x #forge:frames/aluminium', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/aluminium')
                .inputFluids(Fluid.of('gtceu:soldering_alloy', 1440),
                    Fluid.of('gtceu:polyethylene', 1440),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // emperor_police
        tag: 'mts:emperor',
        variants: [
            ["mts:belroftmotors.emperor_police_black", "black", 30],
            ["mts:belroftmotors.emperor_police_blue", "blue", 30],
            ["mts:belroftmotors.emperor_police_green", "green", 30],
            ["mts:belroftmotors.emperor_police_black_white", "black", 31],
            ["mts:belroftmotors.emperor_police_blue_white", "blue", 31],
            ["mts:belroftmotors.emperor_police_green_white", "green", 31],
            ["mts:belroftmotors.emperor_police_marine_white", "cyan", 30],
            ["mts:belroftmotors.emperor_police_marine", "blue", 32],
            ["mts:belroftmotors.emperor_police_white", "white", 30]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.engine_royal_v8', '#create:valve_handles', '8x gtceu:tempered_glass',
                    '2x #gtceu:circuits/mv', '2x gtceu:computer_monitor_cover', '2x #gtceu:batteries/mv',
                    '16x #forge:plates/magnalium', '4x #forge:frames/aluminium', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/aluminium', 'gtceu:mv_sensor')
                .inputFluids(Fluid.of('gtceu:soldering_alloy', 1440),
                    Fluid.of('gtceu:polyethylene', 1440),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // emperor_fire_chief
        tag: 'mts:emperor',
        variants: [
            ["mts:belroftmotors.emperor_fire_chief", "red", 32]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.engine_royal_v8', '#create:valve_handles', '8x gtceu:tempered_glass',
                    '2x #gtceu:circuits/mv', '2x gtceu:computer_monitor_cover', '2x #gtceu:batteries/mv',
                    '16x #forge:plates/magnalium', '4x #forge:frames/aluminium', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/aluminium', 'gtceu:mv_sensor')
                .inputFluids(Fluid.of('gtceu:soldering_alloy', 1440),
                    Fluid.of('gtceu:polyethylene', 1440),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // conquest
        tag: 'mts:conquest',
        variants: [
            ["mts:belroftmotors.conquest_black", "black", 27],
            ["mts:belroftmotors.conquest_blue", "blue", 27],
            ["mts:belroftmotors.conquest_brown", "brown", 27],
            ["mts:belroftmotors.conquest_cherry_red", "red", 27],
            ["mts:belroftmotors.conquest_copper", "orange", 27],
            ["mts:belroftmotors.conquest_cyan", "cyan", 27],
            ["mts:belroftmotors.conquest_emerald", "green", 27],
            ["mts:belroftmotors.conquest_gray", "gray", 27],
            ["mts:belroftmotors.conquest_green", "green", 28],
            ["mts:belroftmotors.conquest_khaki", "light_gray", 27],
            ["mts:belroftmotors.conquest_marine", "blue", 28],
            ["mts:belroftmotors.conquest_olive", "green", 29],
            ["mts:belroftmotors.conquest_purple", "purple", 27],
            ["mts:belroftmotors.conquest_red", "red", 28],
            ["mts:belroftmotors.conquest_tan", "yellow", 27],
            ["mts:belroftmotors.conquest_white", "white", 27],
            ["mts:belroftmotors.conquest_yellow", "yellow", 28]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.enginepounderv8', '#create:valve_handles', '8x gtceu:tempered_glass',
                    '2x #gtceu:circuits/mv', 'gtceu:steel_gearbox', '2x #gtceu:batteries/mv',
                    '16x #forge:plates/magnalium', '4x #forge:frames/aluminium', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/aluminium')
                .inputFluids(Fluid.of('gtceu:soldering_alloy', 1440),
                    Fluid.of('gtceu:polyethylene', 1440),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // conquest_police
        tag: 'mts:conquest',
        variants: [
            ["mts:belroftmotors.conquest_police_black", "black", 30],
            ["mts:belroftmotors.conquest_police_black_white", "black", 31],
            ["mts:belroftmotors.conquest_police_blue_white", "blue", 30],
            ["mts:belroftmotors.conquest_police_green_white", "green", 30],
            ["mts:belroftmotors.conquest_police_marine_white", "cyan", 30],
            ["mts:belroftmotors.conquest_police_olive_white", "lime", 30],
            ["mts:belroftmotors.conquest_police_white", "white", 30]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.enginepounderv8', '#create:valve_handles', '8x gtceu:tempered_glass',
                    '2x #gtceu:circuits/mv', 'gtceu:steel_gearbox', '2x #gtceu:batteries/mv',
                    '16x #forge:plates/magnalium', '4x #forge:frames/aluminium', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/aluminium', 'gtceu:mv_sensor')
                .inputFluids(Fluid.of('gtceu:soldering_alloy', 1440),
                    Fluid.of('gtceu:polyethylene', 1440),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // harpy
        tag: 'mts:harpy',
        variants: [
            ["mts:belroftmotors.harpy_black", "black", 27],
            ["mts:belroftmotors.harpy_blue", "blue", 27],
            ["mts:belroftmotors.harpy_brown", "brown", 27],
            ["mts:belroftmotors.harpy_cherry_red", "red", 27],
            ["mts:belroftmotors.harpy_copper", "orange", 27],
            ["mts:belroftmotors.harpy_cyan", "cyan", 27],
            ["mts:belroftmotors.harpy_emerald", "green", 27],
            ["mts:belroftmotors.harpy_gray", "gray", 27],
            ["mts:belroftmotors.harpy_green", "green", 28],
            ["mts:belroftmotors.harpy_khaki", "light_gray", 27],
            ["mts:belroftmotors.harpy_marine", "blue", 28],
            ["mts:belroftmotors.harpy_olive", "green", 29],
            ["mts:belroftmotors.harpy_purple", "purple", 27],
            ["mts:belroftmotors.harpy_red", "red", 28],
            ["mts:belroftmotors.harpy_tan", "yellow", 27],
            ["mts:belroftmotors.harpy_white", "white", 27],
            ["mts:belroftmotors.harpy_yellow", "yellow", 28]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.engine_granite', '#create:valve_handles', '6x gtceu:tempered_glass',
                    '4x #gtceu:circuits/mv', '2x gtceu:computer_monitor_cover', '4x #gtceu:batteries/mv',
                    '10x #forge:double_plates/magnalium', '8x #forge:frames/aluminium', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/aluminium')
                .inputFluids(Fluid.of('gtceu:soldering_alloy', 2304),
                    Fluid.of('gtceu:polyethylene', 2304),
                    Fluid.of('tfc:' + row[1] + '_dye', 1440))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // cosmos
        tag: 'mts:cosmos',
        variants: [
            ["mts:belroftmotors.cosmos_black", "black", 27],
            ["mts:belroftmotors.cosmos_blue", "blue", 27],
            ["mts:belroftmotors.cosmos_brown", "brown", 27],
            ["mts:belroftmotors.cosmos_cherry_red", "red", 27],
            ["mts:belroftmotors.cosmos_copper", "orange", 27],
            ["mts:belroftmotors.cosmos_cyan", "cyan", 27],
            ["mts:belroftmotors.cosmos_emerald", "green", 27],
            ["mts:belroftmotors.cosmos_gray", "gray", 27],
            ["mts:belroftmotors.cosmos_green", "green", 28],
            ["mts:belroftmotors.cosmos_khaki", "light_gray", 27],
            ["mts:belroftmotors.cosmos_marine", "blue", 28],
            ["mts:belroftmotors.cosmos_olive", "green", 29],
            ["mts:belroftmotors.cosmos_purple", "purple", 27],
            ["mts:belroftmotors.cosmos_red", "red", 28],
            ["mts:belroftmotors.cosmos_tan", "yellow", 27],
            ["mts:belroftmotors.cosmos_white", "white", 27],
            ["mts:belroftmotors.cosmos_yellow", "yellow", 28]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.engine_nebula_i6', '#create:valve_handles', '6x gtceu:tempered_glass',
                    '4x #gtceu:circuits/hv', '4x gtceu:computer_monitor_cover', '6x #gtceu:batteries/hv',
                    '16x #forge:plates/vanadium_steel', '4x #forge:frames/stainless_steel', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/blue_steel')
                .inputFluids(Fluid.of('tfg:woods_metal', 1152),
                    Fluid.of('gtceu:polyvinyl_chloride', 1152),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.HV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // horizon
        tag: 'mts:horizon',
        variants: [
            ["mts:belroftmotors.horizon_red", "red", 27],
            ["mts:belroftmotors.horizon_purple", "purple", 27],
            ["mts:belroftmotors.horizon_yellow", "yellow", 27],
            ["mts:belroftmotors.horizon_copper", "orange", 27],
            ["mts:belroftmotors.horizon_green", "green", 27],
            ["mts:belroftmotors.horizon_emerald", "green", 28],
            ["mts:belroftmotors.horizon_cyan", "cyan", 27],
            ["mts:belroftmotors.horizon_blue", "blue", 27],
            ["mts:belroftmotors.horizon_gray", "gray", 27],
            ["mts:belroftmotors.horizon_black", "black", 27],
            ["mts:belroftmotors.horizon_black_red", "red", 28],
            ["mts:belroftmotors.horizon_brown", "brown", 27],
            ["mts:belroftmotors.horizon_marine", "blue", 28],
            ["mts:belroftmotors.horizon_tan", "yellow", 28],
            ["mts:belroftmotors.horizon_olive", "green", 29],
            ["mts:belroftmotors.horizon_khaki", "light_gray", 27],
            ["mts:belroftmotors.horizon_white", "white", 27],
            ["mts:belroftmotors.horizon_cherry_red", "red", 29]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:belroftmotors.engine_sunbeam_v8', '#create:valve_handles', '6x gtceu:tempered_glass',
                    '4x #gtceu:circuits/hv', '4x gtceu:computer_monitor_cover', '6x #gtceu:batteries/hv',
                    '16x #forge:plates/vanadium_steel', '4x #forge:frames/stainless_steel', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/blue_steel')
                .inputFluids(Fluid.of('tfg:woods_metal', 1152),
                    Fluid.of('gtceu:polyvinyl_chloride', 1152),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.HV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // scout
        tag: 'mts:scout',
        variants: [
            ["mts:mtsofficialpack.scout_gold", "yellow", 27],
            ["mts:mtsofficialpack.scout_netherite", "gray", 27]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:mtsofficialpack.engineamci4', '#create:valve_handles', '6x #forge:glass',
                    '2x #gtceu:circuits/lv', '2x #gtceu:batteries/lv', '8x #forge:plates/invar',
                    'mts:mtsofficialpack.scoutbedpickup', '4x mts:mtsofficialpack.headlight', '4x #forge:springs/steel')
                .inputFluids(Fluid.of('gtceu:tin', 1152),
                    Fluid.of('tfc:' + row[1] + '_dye', 864))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.LV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // merc230
        tag: 'mts:merc230',
        variants: [
            ["mts:mtsofficialpack.merc230_extravagant", "purple", 27]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:mtsofficialpack.enginemercedesm102', '#create:valve_handles', '6x gtceu:tempered_glass',
                    '4x #gtceu:circuits/hv', '4x gtceu:computer_monitor_cover', '6x #gtceu:batteries/hv',
                    '16x #forge:plates/vanadium_steel', '4x #forge:frames/stainless_steel', '6x mts:mtsofficialpack.headlight',
                    '4x #forge:springs/blue_steel')
                .inputFluids(Fluid.of('tfg:woods_metal', 1152),
                    Fluid.of('gtceu:polyvinyl_chloride', 1152),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.HV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // bell206
        tag: 'mts:bell206',
        variants: [
            ["mts:mtsofficialpack.bell206_festive", "red", 27]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '4x gtceu:tempered_glass', '16x #forge:plates/magnalium', '2x gtceu:computer_monitor_cover',
                    'create:controls', '2x gtceu:mv_sensor', '6x #forge:frames/aluminium',
                    '#forge:rotors/magnalium', '4x #forge:rods/long/aluminium', '4x #gtceu:batteries/mv',
                    '8x #forge:single_cables/copper', 'gtceu:steel_gearbox')
                .inputFluids(Fluid.of('gtceu:tin', 1440),
                    Fluid.of('gtceu:polyethylene', 720),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // vulcanair
        tag: 'mts:vulcanair',
        variants: [
            ["mts:mtsofficialpack.vulcanair_bluestripe", "light_blue", 27],
            ["mts:mtsofficialpack.vulcanair_cow", "brown", 27],
            ["mts:mtsofficialpack.vulcanair_red", "red", 27],
            ["mts:mtsofficialpack.vulcanair_redsnail", "red", 28],
            ["mts:mtsofficialpack.vulcanair_seagreen", "cyan", 27],
            ["mts:mtsofficialpack.vulcanair_winged", "white", 27]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '6x gtceu:tempered_glass', '2x gtceu:stainless_steel_gearbox', '4x gtceu:hv_sensor',
                    '4x gtceu:computer_monitor_cover', '2x create:controls', '6x #gtceu:batteries/hv',
                    '6x #forge:frames/mo_50_re', '12x #forge:single_cables/gold', '16x #forge:plates/rocket_alloy_t1',
                    '2x #forge:plates/rocket_alloy_t1')
                .inputFluids(Fluid.of('tfg:woods_metal', 1440),
                    Fluid.of('gtceu:polyvinyl_chloride', 2304),
                    Fluid.of('tfc:' + row[1] + '_dye', 1728))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.HV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // biplane
        tag: 'mts:transport_biplane',
        variants: [
            ["mts:automotives.biplane_black", "black", 27],
            ["mts:automotives.biplane_blue", "blue", 27],
            ["mts:automotives.biplane_brown", "brown", 27],
            ["mts:automotives.biplane_cyan", "cyan", 27],
            ["mts:automotives.biplane_gray", "gray", 27],
            ["mts:automotives.biplane_green", "green", 27],
            ["mts:automotives.biplane_lightblue", "light_blue", 27],
            ["mts:automotives.biplane_lightgray", "light_gray", 27],
            ["mts:automotives.biplane_lime", "lime", 27],
            ["mts:automotives.biplane_magenta", "magenta", 27],
            ["mts:automotives.biplane_orange", "orange", 27],
            ["mts:automotives.biplane_pink", "magenta", 28],
            ["mts:automotives.biplane_purple", "purple", 27],
            ["mts:automotives.biplane_red", "red", 27],
            ["mts:automotives.biplane_yellow", "yellow", 27]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '10x create:brass_casing', '8x firmaciv:small_triangular_sail', '6x create:shadow_steel_casing',
                    '2x mts:mtsofficialpack.wheelmedium', 'tfg:generators/steel_combustion_engine', '#create:seats',
                    '4x gtceu:ulv_machine_casing', 'gtceu:steel_drum', 'mts:mtsofficialpack.propellersmall3blade',
                    '2x #forge:plates/steel')
                .inputFluids(Fluid.of('tfc:' + row[1] + '_dye', 432))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.LV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // mc172
        tag: 'mts:mc172',
        variants: [
            ["mts:mtsofficialpack.mc172_oak", "yellow", 27],
            ["mts:mtsofficialpack.mc172_spruce", "brown", 27],
            ["mts:mtsofficialpack.mc172_birch", "white", 27],
            ["mts:mtsofficialpack.mc172_jungle", "orange", 27],
            ["mts:mtsofficialpack.mc172_acacia", "orange", 28],
            ["mts:mtsofficialpack.mc172_darkoak", "brown", 28],
            ["mts:mtsofficialpack.mc172_bamboo", "lime", 27],
            ["mts:mtsofficialpack.mc172_mangrove", "red", 27],
            ["mts:mtsofficialpack.mc172_cherry", "magenta", 27],
            ["mts:mtsofficialpack.mc172_crimson", "red", 28],
            ["mts:mtsofficialpack.mc172_warped", "cyan", 27],
            ["mts:mtsofficialpack.mc172_poplar", "light_gray", 27]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '8x #tfc:lumber', '4x #forge:glass', 'gtceu:steel_gearbox',
                    '2x gtceu:mv_sensor', '2x create:controls', '2x #gtceu:batteries/mv',
                    '4x #forge:frames/aluminium', '6x #forge:single_cables/copper', '12x #forge:plates/magnalium')
                .inputFluids(Fluid.of('gtceu:soldering_alloy', 864),
                    Fluid.of('gtceu:polyethylene', 720),
                    Fluid.of('tfc:' + row[1] + '_dye', 864))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // ft17
        tag: 'mts:ft17',
        variants: [
            ["mts:mtsofficialpack.ft17_olive", "green", 27],
            ["mts:mtsofficialpack.ft17_tan", "yellow", 27],
            ["mts:mtsofficialpack.ft17_gray", "gray", 27],
            ["mts:mtsofficialpack.ft17_blue", "blue", 27]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'mts:mtsofficialpack.enginedetroitdiesel', 'gtceu:stainless_steel_gearbox', '2x #gtceu:circuits/hv',
                    '4x #gtceu:batteries/hv', '8x #forge:frames/stainless_steel', '16x #forge:plates/vanadium_steel',
                    '10x #forge:double_plates/magnalium', 'create:controls', '4x #forge:springs/blue_steel')
                .inputFluids(Fluid.of('tfg:woods_metal', 1728),
                    Fluid.of('gtceu:polyvinyl_chloride', 1728),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.HV])
                .duration(1200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // ft17track
        tag: '',
        variants: [
            ["mts:mtsofficialpack.ft17track", "", 28]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '8x #forge:plates/steel', '4x #forge:rods/steel', '4x #forge:rings/steel',
                    '4x #forge:bolts/steel')
                .inputFluids(Fluid.of('gtceu:rubber', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(600)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // gunft17turret
        tag: '',
        variants: [["mts:mtsofficialpack.gunft17turret", "", 29]],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '8x #forge:plates/vanadium_steel', '3x #forge:small_gears/steel', '2x greate:steel_shaft',
                    'greate:large_steel_cogwheel', '16x #forge:screws/stainless_steel', 'firmaciv:cannon_barrel',
                    'tfc:lens', '#gtceu:circuits/hv')
                .inputFluids(Fluid.of('tfg:woods_metal', 576))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.HV])
                .duration(800)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // bullet3700solid
        tag: '',
        variants: [["mts:mtsofficialpack.bullet3700solid", "", 30]],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    'tfg:shell_bullet_casing', '2x #forge:bolts/lead', '#forge:plates/steel',
                    '#forge:dusts/gunpowder')
                .inputFluids(Fluid.of('gtceu:tin', 72))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(40)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // ammocrate_shell37_ap
        tag: '',
        variants: [["mts:mtsofficialpack.ammocrate_shell37_ap", "", 31]],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '8x #tfc:lumber', '8x #forge:screws/steel', '2x #forge:plates/steel')
                .inputFluids(Fluid.of('tfc:green_dye', 144))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.LV])
                .duration(100)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // fifthwheel_harpy
        tag: '',
        variants: [
            ["mts:belroftmotors.fifthwheel_harpy", "", 29]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '2x #forge:rings/steel', '2x #forge:plates/steel', '2x #forge:bolts/steel')
                .inputFluids(Fluid.of('gtceu:tin', 288))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.LV])
                .duration(400)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // tofu_plate
        tag: '',
        variants: [
            ["mts:belroftmotors.tofu_plate", "", 30]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '#forge:plates/steel', '2x #forge:screws/steel')
                .inputFluids(Fluid.of('tfc:white_dye', 144))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.LV])
                .duration(200)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    },
    {
        // harpy_dry_van
        tag: 'mts:harpy_dry_van',
        variants: [
            ["mts:belroftmotors.harpy_dry_van_black", "black", 27],
            ["mts:belroftmotors.harpy_dry_van_blue", "blue", 27],
            ["mts:belroftmotors.harpy_dry_van_brown", "brown", 27],
            ["mts:belroftmotors.harpy_dry_van_cherry_red", "red", 27],
            ["mts:belroftmotors.harpy_dry_van_copper", "orange", 27],
            ["mts:belroftmotors.harpy_dry_van_cyan", "cyan", 27],
            ["mts:belroftmotors.harpy_dry_van_emerald", "green", 27],
            ["mts:belroftmotors.harpy_dry_van_gray", "gray", 27],
            ["mts:belroftmotors.harpy_dry_van_green", "green", 28],
            ["mts:belroftmotors.harpy_dry_van_khaki", "light_gray", 27],
            ["mts:belroftmotors.harpy_dry_van_marine", "blue", 28],
            ["mts:belroftmotors.harpy_dry_van_olive", "green", 29],
            ["mts:belroftmotors.harpy_dry_van_purple", "purple", 27],
            ["mts:belroftmotors.harpy_dry_van_red", "red", 28],
            ["mts:belroftmotors.harpy_dry_van_tan", "yellow", 27],
            ["mts:belroftmotors.harpy_dry_van_white", "white", 27],
            ["mts:belroftmotors.harpy_dry_van_yellow", "yellow", 28]
        ],
        register: (event, row) => {
            event.recipes.gtceu.automotive_workshop('tfg:transport_extra_' + row[0].split('.')[1])
                .itemInputs(
                    '16x #forge:plates/aluminium', '4x #forge:frames/aluminium', '2x #minecraft:doors')
                .inputFluids(Fluid.of('gtceu:soldering_alloy', 576),
                    Fluid.of('tfc:' + row[1] + '_dye', 1152))
                .itemOutputs(row[0])
                .EUt(GTValues.VHA[GTValues.MV])
                .duration(800)
                .circuit(row[2])
                .addMaterialInfo(true);
        }
    }
];

ServerEvents.recipes(event => {
    tfgWorkshopExtras.forEach(model => {
        model.variants.forEach(row => model.register(event, row));
    });
});

ServerEvents.tags('item', event => {
    tfgWorkshopExtras.forEach(model => {
        if (model.tag) event.add(model.tag, model.variants.map(row => row[0]));
    });
    event.add('mts:all_vehicles', [
        '#mts:mc172', '#mts:ft17', '#mts:nugget', '#mts:fisker_type_b',
        '#mts:galore', '#mts:emperor', '#mts:conquest', '#mts:harpy',
        '#mts:cosmos', '#mts:horizon', '#mts:transport_biplane'
    ]);
    event.add('mts:wheels', 'mts:mtsofficialpack.ft17track');
    event.add('mts:vehicle_attachments', [
        'mts:mtsofficialpack.gunft17turret', 'mts:mtsofficialpack.ammocrate_shell37_ap',
        '#mts:harpy_dry_van', 'mts:belroftmotors.tofu_plate', 'mts:belroftmotors.fifthwheel_harpy'
    ]);
});

// Existing size rules already cover the original groups, FT-17 and MC-172.
TFCEvents.data(event => {
    event.itemSize('#mts:nugget', 'huge', 'very_heavy');
    event.itemSize('#mts:fisker_type_b', 'huge', 'very_heavy');
    event.itemSize('#mts:galore', 'huge', 'very_heavy');
    event.itemSize('#mts:emperor', 'huge', 'very_heavy');
    event.itemSize('#mts:conquest', 'huge', 'very_heavy');
    event.itemSize('#mts:harpy', 'huge', 'very_heavy');
    event.itemSize('#mts:cosmos', 'huge', 'very_heavy');
    event.itemSize('#mts:horizon', 'huge', 'very_heavy');
    event.itemSize('#mts:transport_biplane', 'huge', 'very_heavy');
    event.itemSize('#mts:harpy_dry_van', 'huge', 'very_heavy');
    event.itemSize('mts:mtsofficialpack.ammocrate_shell37_ap', 'large', 'heavy');
    event.itemSize('mts:mtsofficialpack.bullet3700solid', 'normal', 'medium');
    event.itemSize('mts:belroftmotors.fifthwheel_harpy', 'large', 'heavy');
    event.itemSize('mts:belroftmotors.tofu_plate', 'normal', 'medium');
});

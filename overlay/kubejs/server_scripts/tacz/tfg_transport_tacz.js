// priority: -35
"use strict";

// Additional GT assembler recipes. The stock TaCZ workbenches stay disabled.
ServerEvents.recipes(event => {

    // LV equipment
    // create_armorer:special_melee_wrench | create_armorer:melee_weapon
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_create_armorer_special_melee_wrench_lv')
        .itemInputs('2x #forge:plates/steel', '2x #forge:rings/brass', 'greate:steel_cogwheel',
                    'gtceu:treated_wood_planks', '4x #forge:screws/steel')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 144))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"create_armorer:special_melee_wrench",HasBulletInBarrel:0b}'))
        .circuit(12)
        .EUt(GTValues.VA[GTValues.LV])
        .duration(60);


    // MV equipment
    // create_armorer:shotgun_db_stone | tacz:12g
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_create_armorer_shotgun_db_stone_mv')
        .itemInputs('2x gtceu:steel_small_fluid_pipe', '3x #forge:plates/black_steel', '4x gtceu:treated_wood_planks',
                    '2x #forge:plates/brass', '10x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"create_armorer:shotgun_db_stone",HasBulletInBarrel:0b}'))
        .circuit(12)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(100);

    // create_armorer:rifle_assult_roller | create_armorer:slap
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_create_armorer_rifle_assult_roller_mv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '4x #forge:plates/black_steel', '6x gtceu:treated_wood_planks',
                    '4x #forge:plates/brass', '3x greate:steel_cogwheel', 'tfg:advanced_clockwork_mechanism',
                    '14x #forge:screws/black_steel')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 720))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"create_armorer:rifle_assult_roller",HasBulletInBarrel:0b}'))
        .circuit(13)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(160);

    // tacz:taurus943 | tacz:22wmr
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_taurus943_mv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/black_steel', '2x #forge:ingots/aluminium',
                    '8x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', '2x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:taurus943",HasBulletInBarrel:0b}'))
        .circuit(14)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(90);

    // tacz:m1911 | tacz:45acp
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m1911_mv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/black_steel', '2x #forge:ingots/aluminium',
                    '8x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', '2x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:m1911",HasBulletInBarrel:0b}'))
        .circuit(15)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(90);

    // tacz:glock_17 | tacz:9mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_glock_17_mv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/black_steel', '2x #forge:ingots/aluminium',
                    '8x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', '2x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:glock_17",HasBulletInBarrel:0b}'))
        .circuit(16)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(90);

    // tacz:m9a4 | tacz:9mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m9a4_mv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/black_steel', '2x #forge:ingots/aluminium',
                    '8x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', '2x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:m9a4",HasBulletInBarrel:0b}'))
        .circuit(17)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(90);

    // tacz:p320 | tacz:45acp
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_p320_mv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/black_steel', '2x #forge:ingots/aluminium',
                    '8x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', '2x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:p320",HasBulletInBarrel:0b}'))
        .circuit(18)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(90);

    // tacz:b93r | tacz:9mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_b93r_mv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '4x #forge:plates/black_steel', '3x #forge:ingots/aluminium',
                    '10x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', 'create:precision_mechanism',
                    '#gtceu:circuits/mv')
        .inputFluids(Fluid.of('gtceu:polyethylene', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"BURST",GunId:"tacz:b93r",HasBulletInBarrel:0b}'))
        .circuit(19)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(120);

    // tacz:cz75 | tacz:9mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_cz75_mv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '4x #forge:plates/black_steel', '3x #forge:ingots/aluminium',
                    '10x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', 'create:precision_mechanism',
                    '#gtceu:circuits/mv')
        .inputFluids(Fluid.of('gtceu:polyethylene', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:cz75",HasBulletInBarrel:0b}'))
        .circuit(20)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(120);

    // tacz:m870 | tacz:12g
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m870_mv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '5x #forge:plates/black_steel', '14x #forge:screws/black_steel',
                    'tfg:advanced_clockwork_mechanism', '8x gtceu:treated_wood_planks', '2x #forge:rods/black_steel')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 720))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:m870",HasBulletInBarrel:0b}'))
        .circuit(21)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(150);

    // tacz:kar98 | tacz:792x57
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_kar98_mv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '5x #forge:plates/black_steel', '14x #forge:screws/black_steel',
                    'tfg:advanced_clockwork_mechanism', '8x gtceu:treated_wood_planks', '2x #forge:rods/black_steel')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 720))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:kar98",HasBulletInBarrel:0b}'))
        .circuit(22)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(150);

    // tacz:sks_tactical | tacz:762x39
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_sks_tactical_mv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '5x #forge:plates/black_steel', '14x #forge:screws/black_steel',
                    'tfg:advanced_clockwork_mechanism', '8x gtceu:treated_wood_planks', '2x #forge:rods/black_steel')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 720))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:sks_tactical",HasBulletInBarrel:0b}'))
        .circuit(23)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(150);

    // tacz:uzi | tacz:9mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_uzi_mv')
        .itemInputs('2x gtceu:steel_small_fluid_pipe', '4x #forge:plates/black_steel', '4x #forge:ingots/aluminium',
                    '12x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', 'create:precision_mechanism',
                    '#gtceu:circuits/mv')
        .inputFluids(Fluid.of('gtceu:polyethylene', 576))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:uzi",HasBulletInBarrel:0b}'))
        .circuit(24)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(140);

    // tacz:hk_mp5a5 | tacz:9mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_hk_mp5a5_mv')
        .itemInputs('2x gtceu:steel_small_fluid_pipe', '4x #forge:plates/black_steel', '4x #forge:ingots/aluminium',
                    '12x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', 'create:precision_mechanism',
                    '#gtceu:circuits/mv')
        .inputFluids(Fluid.of('gtceu:polyethylene', 576))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:hk_mp5a5",HasBulletInBarrel:0b}'))
        .circuit(25)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(140);

    // tacz:ump45 | tacz:45acp
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_ump45_mv')
        .itemInputs('2x gtceu:steel_small_fluid_pipe', '4x #forge:plates/black_steel', '4x #forge:ingots/aluminium',
                    '12x #forge:screws/black_steel', 'tfg:advanced_clockwork_mechanism', 'create:precision_mechanism',
                    '#gtceu:circuits/mv')
        .inputFluids(Fluid.of('gtceu:polyethylene', 576))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:ump45",HasBulletInBarrel:0b}'))
        .circuit(26)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(140);

    // tacz:ak47 | tacz:762x39
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_ak47_mv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/black_steel', '4x #forge:ingots/aluminium',
                    '16x #forge:screws/black_steel', '2x tfg:advanced_clockwork_mechanism', '6x gtceu:treated_wood_planks',
                    '#gtceu:circuits/mv')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:ak47",HasBulletInBarrel:0b}'))
        .circuit(27)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(180);

    // tacz:type_81 | tacz:762x39
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_type_81_mv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/black_steel', '4x #forge:ingots/aluminium',
                    '16x #forge:screws/black_steel', '2x tfg:advanced_clockwork_mechanism', '6x gtceu:treated_wood_planks',
                    '#gtceu:circuits/mv')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:type_81",HasBulletInBarrel:0b}'))
        .circuit(28)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(180);

    // tacz:m16a1 | tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m16a1_mv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/black_steel', '4x #forge:ingots/aluminium',
                    '16x #forge:screws/black_steel', '2x tfg:advanced_clockwork_mechanism', '6x gtceu:treated_wood_planks',
                    '#gtceu:circuits/mv')
        .inputFluids(Fluid.of('gtceu:soldering_alloy', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:m16a1",HasBulletInBarrel:0b}'))
        .circuit(29)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(180);


    // HV equipment
    // tacz:deagle | tacz:50ae
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_deagle_hv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/stainless_steel', '3x #forge:ingots/magnalium',
                    '10x #forge:screws/stainless_steel', 'tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:deagle",HasBulletInBarrel:0b}'))
        .circuit(12)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(140);

    // tacz:deagle_golden | tacz:357mag
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_deagle_golden_hv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/stainless_steel', '3x #forge:ingots/magnalium',
                    '10x #forge:screws/stainless_steel', 'tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    '4x #forge:plates/gold')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:deagle_golden",HasBulletInBarrel:0b}'))
        .circuit(13)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(140);

    // tacz:hk_mk23 | tacz:45acp
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_hk_mk23_hv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/stainless_steel', '3x #forge:ingots/magnalium',
                    '10x #forge:screws/stainless_steel', 'tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:hk_mk23",HasBulletInBarrel:0b}'))
        .circuit(14)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(140);

    // tacz:taurus500 | tacz:500mag
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_taurus500_hv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/stainless_steel', '3x #forge:ingots/magnalium',
                    '10x #forge:screws/stainless_steel', 'tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:taurus500",HasBulletInBarrel:0b}'))
        .circuit(15)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(140);

    // tacz:timeless50 | tacz:50ae
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_timeless50_hv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/stainless_steel', '3x #forge:ingots/magnalium',
                    '10x #forge:screws/stainless_steel', 'tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:timeless50",HasBulletInBarrel:0b}'))
        .circuit(16)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(140);

    // tacz:lonetrail | tacz:30_06
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_lonetrail_hv')
        .itemInputs('gtceu:steel_small_fluid_pipe', '3x #forge:plates/stainless_steel', '3x #forge:ingots/magnalium',
                    '10x #forge:screws/stainless_steel', 'tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 432))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:lonetrail",HasBulletInBarrel:0b}'))
        .circuit(17)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(140);

    // tacz:m1014 | tacz:12g
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m1014_hv')
        .itemInputs('2x gtceu:steel_normal_fluid_pipe', '5x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '16x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    '2x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:m1014",HasBulletInBarrel:0b}'))
        .circuit(18)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(200);

    // tacz:spas_12 | tacz:12g
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_spas_12_hv')
        .itemInputs('2x gtceu:steel_normal_fluid_pipe', '5x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '16x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    '2x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:spas_12",HasBulletInBarrel:0b}'))
        .circuit(19)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(200);

    // tacz:aa12 | tacz:12g
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_aa12_hv')
        .itemInputs('2x gtceu:steel_normal_fluid_pipe', '5x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '16x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    '2x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:aa12",HasBulletInBarrel:0b}'))
        .circuit(20)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(200);

    // tacz:p90 | tacz:57x28
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_p90_hv')
        .itemInputs('2x gtceu:steel_small_fluid_pipe', '4x #forge:plates/stainless_steel', '4x #forge:ingots/magnalium',
                    '14x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'gtceu:hv_electric_motor', 'tfc:lens')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 576))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:p90",HasBulletInBarrel:0b}'))
        .circuit(21)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(170);

    // tacz:vector45 | tacz:45acp
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_vector45_hv')
        .itemInputs('2x gtceu:steel_small_fluid_pipe', '4x #forge:plates/stainless_steel', '4x #forge:ingots/magnalium',
                    '14x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'gtceu:hv_electric_motor')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 576))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:vector45",HasBulletInBarrel:0b}'))
        .circuit(22)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(170);

    // tacz:m4a1 | tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m4a1_hv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '18x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'create:precision_mechanism')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:m4a1",HasBulletInBarrel:0b}'))
        .circuit(23)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(210);

    // tacz:hk416d | tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_hk416d_hv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '18x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'create:precision_mechanism')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:hk416d",HasBulletInBarrel:0b}'))
        .circuit(24)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(210);

    // tacz:scar_l | tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_scar_l_hv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '18x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'create:precision_mechanism')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:scar_l",HasBulletInBarrel:0b}'))
        .circuit(25)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(210);

    // tacz:aug | tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_aug_hv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '18x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'create:precision_mechanism', 'tfc:lens')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:aug",HasBulletInBarrel:0b}'))
        .circuit(26)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(210);

    // tacz:g36k | tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_g36k_hv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '18x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'create:precision_mechanism')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:g36k",HasBulletInBarrel:0b}'))
        .circuit(27)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(210);

    // tacz:qbz_95 | tacz:58x42
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_qbz_95_hv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '18x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'create:precision_mechanism')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:qbz_95",HasBulletInBarrel:0b}'))
        .circuit(28)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(210);

    // tacz:qbz_191 | tacz:58x42
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_qbz_191_hv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '18x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'create:precision_mechanism')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:qbz_191",HasBulletInBarrel:0b}'))
        .circuit(29)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(210);

    // tacz:m16a4 | tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m16a4_hv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '18x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'create:precision_mechanism')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"BURST",GunId:"tacz:m16a4",HasBulletInBarrel:0b}'))
        .circuit(30)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(210);

    // tacz:spr15hb | tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_spr15hb_hv')
        .itemInputs('3x gtceu:steel_small_fluid_pipe', '6x #forge:plates/stainless_steel', '5x #forge:ingots/magnalium',
                    '18x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'create:precision_mechanism')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 864))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:spr15hb",HasBulletInBarrel:0b}'))
        .circuit(31)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(210);

    // tacz:fn_fal | tacz:308
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_fn_fal_hv')
        .itemInputs('2x gtceu:steel_normal_fluid_pipe', '8x #forge:plates/stainless_steel', '6x #forge:ingots/magnalium',
                    '20x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    '4x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 1152))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:fn_fal",HasBulletInBarrel:0b}'))
        .circuit(12)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(230);

    // tacz:hk_g3 | tacz:308
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_hk_g3_hv')
        .itemInputs('2x gtceu:steel_normal_fluid_pipe', '8x #forge:plates/stainless_steel', '6x #forge:ingots/magnalium',
                    '20x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    '4x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 1152))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:hk_g3",HasBulletInBarrel:0b}'))
        .circuit(13)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(230);

    // tacz:mk14 | tacz:308
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_mk14_hv')
        .itemInputs('2x gtceu:steel_normal_fluid_pipe', '8x #forge:plates/stainless_steel', '6x #forge:ingots/magnalium',
                    '20x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    '4x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 1152))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:mk14",HasBulletInBarrel:0b}'))
        .circuit(14)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(230);

    // tacz:scar_h | tacz:308
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_scar_h_hv')
        .itemInputs('2x gtceu:steel_normal_fluid_pipe', '8x #forge:plates/stainless_steel', '6x #forge:ingots/magnalium',
                    '20x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    '4x #forge:springs/aluminium')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 1152))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:scar_h",HasBulletInBarrel:0b}'))
        .circuit(15)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(230);

    // tacz:ai_awp | tacz:338
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_ai_awp_hv')
        .itemInputs('4x gtceu:steel_small_fluid_pipe', '8x #forge:plates/stainless_steel', '6x #forge:ingots/magnalium',
                    '20x #forge:screws/stainless_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/hv',
                    'gtceu:hv_sensor')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 1152))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:ai_awp",HasBulletInBarrel:0b}'))
        .circuit(32)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(260);

    // tacz:rpk | tacz:762x39
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_rpk_hv')
        .itemInputs('3x gtceu:steel_normal_fluid_pipe', '10x #forge:plates/stainless_steel', '8x #forge:ingots/magnalium',
                    '24x #forge:screws/stainless_steel', '3x tfg:advanced_clockwork_mechanism', '2x #gtceu:circuits/hv',
                    'gtceu:hv_electric_motor')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 1440))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:rpk",HasBulletInBarrel:0b}'))
        .circuit(17)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(260);

    // tacz:m249 | tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m249_hv')
        .itemInputs('3x gtceu:steel_normal_fluid_pipe', '10x #forge:plates/stainless_steel', '8x #forge:ingots/magnalium',
                    '24x #forge:screws/stainless_steel', '3x tfg:advanced_clockwork_mechanism', '2x #gtceu:circuits/hv',
                    'gtceu:hv_electric_motor')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 1440))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:m249",HasBulletInBarrel:0b}'))
        .circuit(18)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(260);

    // tacz:fn_evolys | tacz:308
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_fn_evolys_hv')
        .itemInputs('3x gtceu:steel_normal_fluid_pipe', '10x #forge:plates/stainless_steel', '8x #forge:ingots/magnalium',
                    '24x #forge:screws/stainless_steel', '3x tfg:advanced_clockwork_mechanism', '2x #gtceu:circuits/hv',
                    'gtceu:hv_electric_motor')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 1440))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:fn_evolys",HasBulletInBarrel:0b}'))
        .circuit(19)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(260);


    // EV equipment
    // tacz:m95 | tacz:50bmg
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m95_ev')
        .itemInputs('4x gtceu:titanium_small_fluid_pipe', '10x #forge:plates/stainless_steel', '4x #forge:rods/long/titanium',
                    '24x #forge:screws/hsla_steel', '3x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/ev',
                    'gtceu:ev_sensor')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 1440))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:m95",HasBulletInBarrel:0b}'))
        .circuit(12)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(300);

    // tacz:m107 | tacz:50bmg
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m107_ev')
        .itemInputs('4x gtceu:titanium_small_fluid_pipe', '10x #forge:plates/stainless_steel', '4x #forge:rods/long/titanium',
                    '24x #forge:screws/hsla_steel', '3x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/ev',
                    'gtceu:ev_sensor')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 1440))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:m107",HasBulletInBarrel:0b}'))
        .circuit(13)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(300);

    // tacz:minigun | tacz:308
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_minigun_ev')
        .itemInputs('6x gtceu:titanium_small_fluid_pipe', '12x #forge:plates/stainless_steel', '10x #forge:ingots/titanium',
                    '32x #forge:screws/hsla_steel', '4x tfg:advanced_clockwork_mechanism', '2x #gtceu:circuits/ev',
                    '2x gtceu:ev_electric_motor')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 2304))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"tacz:minigun",HasBulletInBarrel:0b}'))
        .circuit(14)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(400);

    // tacz:m320 | tacz:40mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_m320_ev')
        .itemInputs('4x gtceu:steel_normal_fluid_pipe', '6x #forge:ingots/titanium', '8x #forge:plates/stainless_steel',
                    '20x #forge:screws/hsla_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/ev',
                    'gtceu:ev_sensor')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 1152))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:m320",HasBulletInBarrel:0b}'))
        .circuit(15)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(260);

    // tacz:rpg7 | tacz:rpg_rocket
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_tacz_rpg7_ev')
        .itemInputs('4x gtceu:steel_normal_fluid_pipe', '6x #forge:ingots/titanium', '8x #forge:plates/stainless_steel',
                    '20x #forge:screws/hsla_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/ev',
                    'gtceu:ev_sensor')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 1152))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:rpg7",HasBulletInBarrel:0b}'))
        .circuit(16)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(260);

    // create_armorer:gl_revolver_devastator | create_armorer:gernade
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_create_armorer_gl_revolver_devastator_ev')
        .itemInputs('4x gtceu:steel_normal_fluid_pipe', '6x #forge:ingots/titanium', '8x #forge:plates/stainless_steel',
                    '20x #forge:screws/hsla_steel', '2x tfg:advanced_clockwork_mechanism', '#gtceu:circuits/ev',
                    'gtceu:ev_sensor')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 1152))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"create_armorer:gl_revolver_devastator",HasBulletInBarrel:0b}'))
        .circuit(17)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(260);

    // applied_armorer:niklas_pistol_semi_union | applied_armorer:etched_quartz_bullet
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_applied_armorer_niklas_pistol_semi_union_ev')
        .itemInputs('gtceu:titanium_small_fluid_pipe', '4x #forge:plates/stainless_steel', '6x #forge:ingots/titanium',
                    '12x #forge:screws/hsla_steel', 'tfg:certus_mechanism', '#forge:rods/long/titanium')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 1152))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"applied_armorer:niklas_pistol_semi_union",HasBulletInBarrel:0b}'))
        .circuit(18)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(120);

    // applied_armorer:niklas_lever_vigenere | applied_armorer:hard_core_quartz_bullet
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_applied_armorer_niklas_lever_vigenere_ev')
        .itemInputs('3x gtceu:titanium_small_fluid_pipe', '8x #forge:plates/stainless_steel', '8x #forge:ingots/titanium',
                    '18x #forge:screws/hsla_steel', 'tfg:certus_mechanism', '3x #forge:rods/long/titanium')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 1440))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"applied_armorer:niklas_lever_vigenere",HasBulletInBarrel:0b}'))
        .circuit(19)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(220);

    // applied_armorer:moritz_mg_emg_prototype | applied_armorer:fluix_battery
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_applied_armorer_moritz_mg_emg_prototype_ev')
        .itemInputs('4x gtceu:titanium_small_fluid_pipe', '10x #forge:plates/stainless_steel', '12x #forge:ingots/titanium',
                    '26x #forge:screws/hsla_steel', '2x tfg:certus_mechanism', '#gtceu:circuits/ev',
                    'gtceu:ev_electric_motor')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 2160))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"applied_armorer:moritz_mg_emg_prototype",HasBulletInBarrel:0b}'))
        .circuit(20)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(320);

    // applied_armorer:moritz_mg_hmg22 | applied_armorer:fluix_battery
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_applied_armorer_moritz_mg_hmg22_ev')
        .itemInputs('4x gtceu:titanium_small_fluid_pipe', '10x #forge:plates/stainless_steel', '12x #forge:ingots/titanium',
                    '26x #forge:screws/hsla_steel', '2x tfg:certus_mechanism', '#gtceu:circuits/ev',
                    'gtceu:ev_electric_motor', 'tfc:lens')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 2160))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"AUTO",GunId:"applied_armorer:moritz_mg_hmg22",HasBulletInBarrel:0b}'))
        .circuit(21)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(320);

    // applied_armorer:special_melee_task_manager | applied_armorer:melee
    event.recipes.gtceu.assembler('tfg_tacz:transport_gun_applied_armorer_special_melee_task_manager_ev')
        .itemInputs('4x #forge:ingots/titanium', '3x #forge:plates/stainless_steel', '8x #forge:screws/hsla_steel',
                    'tfg:certus_mechanism', 'ae2:charged_certus_quartz_crystal')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 576))
        .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:1,GunFireMode:"SEMI",GunId:"applied_armorer:special_melee_task_manager",HasBulletInBarrel:0b}'))
        .circuit(22)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(100);


    // MV ammunition
    // tacz:22wmr
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_22wmr_mv')
        .itemInputs('8x tfg:small_bullet_casing', '8x #forge:nuggets/lead', '4x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:22wmr"}'))
        .circuit(12)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(40);

    // tacz:9mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_9mm_mv')
        .itemInputs('8x tfg:small_bullet_casing', '8x #forge:nuggets/lead', '4x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:9mm"}'))
        .circuit(13)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(40);

    // tacz:45acp
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_45acp_mv')
        .itemInputs('8x tfg:small_bullet_casing', '8x #forge:nuggets/lead', '4x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:45acp"}'))
        .circuit(14)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(40);

    // tacz:762x39
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_762x39_mv')
        .itemInputs('8x tfg:large_bullet_casing', '8x #forge:bolts/lead', '8x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:762x39"}'))
        .circuit(19)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(40);

    // tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_556x45_mv')
        .itemInputs('8x tfg:large_bullet_casing', '8x #forge:bolts/lead', '8x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:556x45"}'))
        .circuit(20)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(40);

    // tacz:792x57
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_792x57_mv')
        .itemInputs('8x tfg:large_bullet_casing', '8x #forge:bolts/lead', '8x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:792x57"}'))
        .circuit(21)
        .EUt(GTValues.VA[GTValues.MV])
        .duration(40);


    // HV ammunition
    // tacz:357mag
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_357mag_hv')
        .itemInputs('8x tfg:small_bullet_casing', '8x #forge:bolts/lead', '6x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .inputFluids(Fluid.of('gtceu:polyethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:357mag"}'))
        .circuit(15)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(40);

    // tacz:50ae
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_50ae_hv')
        .itemInputs('8x tfg:small_bullet_casing', '8x #forge:bolts/lead', '6x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .inputFluids(Fluid.of('gtceu:polyethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:50ae"}'))
        .circuit(16)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(40);

    // tacz:500mag
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_500mag_hv')
        .itemInputs('8x tfg:small_bullet_casing', '8x #forge:bolts/lead', '6x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .inputFluids(Fluid.of('gtceu:polyethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:500mag"}'))
        .circuit(17)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(40);

    // tacz:57x28
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_57x28_hv')
        .itemInputs('8x tfg:small_bullet_casing', '8x #forge:bolts/lead', '6x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .inputFluids(Fluid.of('gtceu:polyethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:57x28"}'))
        .circuit(18)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(40);

    // tacz:58x42
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_58x42_hv')
        .itemInputs('8x tfg:large_bullet_casing', '8x #forge:rods/annealed_copper', '8x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 144))
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:58x42"}'))
        .circuit(22)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(40);

    // tacz:308
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_308_hv')
        .itemInputs('8x tfg:large_bullet_casing', '8x #forge:rods/annealed_copper', '8x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 144))
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:308"}'))
        .circuit(23)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(40);

    // tacz:338
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_338_hv')
        .itemInputs('8x tfg:large_bullet_casing', '8x #forge:rods/annealed_copper', '8x #forge:foils/steel',
                    '2x #forge:dusts/gunpowder')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 144))
        .itemOutputs(Item.of('tacz:ammo', 8, '{AmmoId:"tacz:338"}'))
        .circuit(24)
        .EUt(GTValues.VA[GTValues.HV])
        .duration(40);


    // EV ammunition
    // tacz:22wmr
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_22wmr_ev')
        .itemInputs('16x tfg:small_bullet_casing', '16x #forge:nuggets/lead', '8x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:22wmr"}'))
        .circuit(12)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:9mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_9mm_ev')
        .itemInputs('16x tfg:small_bullet_casing', '16x #forge:nuggets/lead', '8x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:9mm"}'))
        .circuit(13)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:45acp
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_45acp_ev')
        .itemInputs('16x tfg:small_bullet_casing', '16x #forge:nuggets/lead', '8x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:45acp"}'))
        .circuit(14)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:357mag
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_357mag_ev')
        .itemInputs('16x tfg:small_bullet_casing', '16x #forge:bolts/lead', '12x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .inputFluids(Fluid.of('gtceu:polyethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:357mag"}'))
        .circuit(15)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:50ae
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_50ae_ev')
        .itemInputs('16x tfg:small_bullet_casing', '16x #forge:bolts/lead', '12x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .inputFluids(Fluid.of('gtceu:polyethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:50ae"}'))
        .circuit(16)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:500mag
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_500mag_ev')
        .itemInputs('16x tfg:small_bullet_casing', '16x #forge:bolts/lead', '12x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .inputFluids(Fluid.of('gtceu:polyethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:500mag"}'))
        .circuit(17)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:57x28
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_57x28_ev')
        .itemInputs('16x tfg:small_bullet_casing', '16x #forge:bolts/lead', '12x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .inputFluids(Fluid.of('gtceu:polyethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:57x28"}'))
        .circuit(18)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:762x39
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_762x39_ev')
        .itemInputs('16x tfg:large_bullet_casing', '16x #forge:bolts/lead', '16x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:762x39"}'))
        .circuit(19)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:556x45
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_556x45_ev')
        .itemInputs('16x tfg:large_bullet_casing', '16x #forge:bolts/lead', '16x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:556x45"}'))
        .circuit(20)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:792x57
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_792x57_ev')
        .itemInputs('16x tfg:large_bullet_casing', '16x #forge:bolts/lead', '16x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:792x57"}'))
        .circuit(21)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:58x42
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_58x42_ev')
        .itemInputs('16x tfg:large_bullet_casing', '16x #forge:rods/annealed_copper', '16x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 144))
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:58x42"}'))
        .circuit(22)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:308
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_308_ev')
        .itemInputs('16x tfg:large_bullet_casing', '16x #forge:rods/annealed_copper', '16x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 144))
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:308"}'))
        .circuit(23)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:338
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_338_ev')
        .itemInputs('16x tfg:large_bullet_casing', '16x #forge:rods/annealed_copper', '16x #forge:foils/steel',
                    '2x tfg:nitrocellulose')
        .inputFluids(Fluid.of('gtceu:polyvinyl_chloride', 144))
        .itemOutputs(Item.of('tacz:ammo', 16, '{AmmoId:"tacz:338"}'))
        .circuit(24)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(20);

    // tacz:50bmg
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_50bmg_ev')
        .itemInputs('4x tfg:large_bullet_casing', '4x #forge:rods/annealed_copper', '4x #forge:foils/steel',
                    '2x tfg:nitrocellulose', '2x #forge:plates/stainless_steel')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 4, '{AmmoId:"tacz:50bmg"}'))
        .circuit(25)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(40);

    // tacz:40mm
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_40mm_ev')
        .itemInputs('2x tfg:shell_bullet_casing', '2x #forge:ingots/magnalium', '2x tfg:hexotol',
                    '4x tfg:nitrocellulose')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 2, '{AmmoId:"tacz:40mm"}'))
        .circuit(26)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(60);

    // create_armorer:gernade
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_create_armorer_gernade_ev')
        .itemInputs('2x tfg:shell_bullet_casing', '2x #forge:plates/brass', '2x tfg:hexotol',
                    '4x tfg:nitrocellulose')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 144))
        .itemOutputs(Item.of('tacz:ammo', 2, '{AmmoId:"create_armorer:gernade"}'))
        .circuit(27)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(60);

    // tacz:rpg_rocket
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_tacz_rpg_rocket_ev')
        .itemInputs('tfg:prepackaged_rocket_motor', '2x #forge:plates/stainless_steel', '2x tfg:hexotol',
                    'tfg:shell_bullet_casing')
        .inputFluids(Fluid.of('gtceu:polytetrafluoroethylene', 288))
        .itemOutputs(Item.of('tacz:ammo', 1, '{AmmoId:"tacz:rpg_rocket"}'))
        .circuit(28)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(80);

    // applied_armorer:fluix_battery
    event.recipes.gtceu.assembler('tfg_tacz:transport_ammo_applied_armorer_fluix_battery_ev')
        .itemInputs('2x ae2:charged_certus_quartz_crystal', '4x #forge:plates/stainless_steel', '8x #forge:fine_wires/red_alloy',
                    '4x #forge:foils/copper')
        .inputFluids(Fluid.of('tfg:fluix', 576))
        .itemOutputs(Item.of('tacz:ammo', 20, '{AmmoId:"applied_armorer:fluix_battery"}'))
        .circuit(29)
        .EUt(GTValues.VA[GTValues.EV])
        .duration(60);

});

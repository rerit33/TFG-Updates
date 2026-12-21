// priority: -110
"use strict";

// Load immediately after TFG tacz/constants.js (-100). Keep its original entries.
[
    'applied_armorer:moritz_mg_emg_prototype',
    'applied_armorer:moritz_mg_hmg22',
    'applied_armorer:niklas_lever_vigenere',
    'applied_armorer:niklas_pistol_semi_union',
    'applied_armorer:special_melee_task_manager',
    'create_armorer:gl_revolver_devastator',
    'create_armorer:rifle_assult_roller',
    'create_armorer:shotgun_db_stone',
    'create_armorer:special_melee_wrench',
    'tacz:aa12',
    'tacz:ai_awp',
    'tacz:ak47',
    'tacz:aug',
    'tacz:b93r',
    'tacz:cz75',
    'tacz:deagle',
    'tacz:deagle_golden',
    'tacz:fn_evolys',
    'tacz:fn_fal',
    'tacz:g36k',
    'tacz:glock_17',
    'tacz:hk416d',
    'tacz:hk_g3',
    'tacz:hk_mk23',
    'tacz:hk_mp5a5',
    'tacz:kar98',
    'tacz:lonetrail',
    'tacz:m1014',
    'tacz:m107',
    'tacz:m16a1',
    'tacz:m16a4',
    'tacz:m1911',
    'tacz:m249',
    'tacz:m320',
    'tacz:m4a1',
    'tacz:m870',
    'tacz:m95',
    'tacz:m9a4',
    'tacz:minigun',
    'tacz:mk14',
    'tacz:p320',
    'tacz:p90',
    'tacz:qbz_191',
    'tacz:qbz_95',
    'tacz:rpg7',
    'tacz:rpk',
    'tacz:scar_h',
    'tacz:scar_l',
    'tacz:sks_tactical',
    'tacz:spas_12',
    'tacz:spr15hb',
    'tacz:taurus500',
    'tacz:taurus943',
    'tacz:timeless50',
    'tacz:type_81',
    'tacz:ump45',
    'tacz:uzi',
    'tacz:vector45'
].forEach(id => {
    if (!global.TACZ_ENABLED_GUNS.includes(id)) global.TACZ_ENABLED_GUNS.push(id);
});

// The two melee types are internal identifiers and have no cartridge recipe.
[
    'applied_armorer:fluix_battery',
    'applied_armorer:melee',
    'create_armorer:gernade',
    'create_armorer:melee_weapon',
    'tacz:22wmr',
    'tacz:308',
    'tacz:338',
    'tacz:357mag',
    'tacz:40mm',
    'tacz:45acp',
    'tacz:500mag',
    'tacz:50ae',
    'tacz:50bmg',
    'tacz:556x45',
    'tacz:57x28',
    'tacz:58x42',
    'tacz:762x39',
    'tacz:792x57',
    'tacz:9mm',
    'tacz:rpg_rocket'
].forEach(id => {
    if (!global.TACZ_ENABLED_AMMO.includes(id)) global.TACZ_ENABLED_AMMO.push(id);
});

// Hidden, integral optics for AUG and P90. No standalone items.
[
    'tacz:scope_aug_default',
    'tacz:sight_p90'
].forEach(id => {
    if (!global.TACZ_ENABLED_ATTACH.includes(id)) global.TACZ_ENABLED_ATTACH.push(id);
});

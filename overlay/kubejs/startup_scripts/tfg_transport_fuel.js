// priority: -30
"use strict";

// IV 25.0.0 loads packs during mod construction. Change only the motor fuel tank,
// once per vehicle definition. Paint variants may share the same motorized object.
StartupEvents.postInit(event => {
    const Parser = Java.loadClass('minecrafttransportsimulator.packloading.PackParser');
    const Vehicle = Java.loadClass('minecrafttransportsimulator.jsondefs.JSONVehicle');
    const Config = Java.loadClass('minecrafttransportsimulator.systems.ConfigSystem');
    const stock = {
        'automotives.biplane': 500,
        'automotives.boilerbox': 1000,
        'belroftmotors.adventure': 18000,
        'belroftmotors.adventure_ambulance': 18000,
        'belroftmotors.adventure_police': 18000,
        'belroftmotors.brotchen': 3000,
        'belroftmotors.bullfrog': 16000,
        'belroftmotors.citadel': 82000,
        'belroftmotors.conquest': 20000,
        'belroftmotors.conquest_police': 20000,
        'belroftmotors.corallum': 32000,
        'belroftmotors.corallum_police': 32000,
        'belroftmotors.cosmos': 16000,
        'belroftmotors.emperor': 16000,
        'belroftmotors.emperor_fire_chief': 16000,
        'belroftmotors.emperor_police': 16000,
        'belroftmotors.fisker_type_a': 6000,
        'belroftmotors.fisker_type_b': 6000,
        'belroftmotors.galore': 16000,
        'belroftmotors.harpy': 16000,
        'belroftmotors.horizon': 16000,
        'belroftmotors.keeper': 16000,
        'belroftmotors.keeper_fire_chief': 16000,
        'belroftmotors.keeper_police': 16000,
        'belroftmotors.nugget': 3000,
        'belroftmotors.nugget_police': 3000,
        'belroftmotors.paragon': 20000,
        'belroftmotors.silver': 2000,
        'belroftmotors.starfish': 32000,
        'mtsofficialpack.bell206': 18000,
        'mtsofficialpack.bell47g': 8000,
        'mtsofficialpack.comanche': 12000,
        'mtsofficialpack.e500': 10000,
        'mtsofficialpack.firetruck': 15000,
        'mtsofficialpack.fordmustang69': 8000,
        'mtsofficialpack.ft17': 15000,
        'mtsofficialpack.gmcbrig': 25000,
        'mtsofficialpack.mc172': 5000,
        'mtsofficialpack.merc230': 15000,
        'mtsofficialpack.pzl37los': 22000,
        'mtsofficialpack.pzlp11': 7000,
        'mtsofficialpack.quad': 2000,
        'mtsofficialpack.scout': 15000,
        'mtsofficialpack.skyhawk': 7000,
        'mtsofficialpack.trimotor': 32000,
        'mtsofficialpack.vulcanair': 14000
    };

    let changed = 0;
    let skipped = 0;
    Parser.getAllPackItems().forEach(item => {
        const def = item.definition;
        if (!(def instanceof Vehicle) || !def.motorized) return;
        const name = String(item.getRegistrationName());
        const suffix = String(item.subDefinition.subName);
        const id = name.substring(0, name.length - suffix.length);
        const base = stock[id];
        if (!base) return;
        const desired = Math.round(base * 1.5);
        const current = Number(def.motorized.fuelCapacity);
        if (current === desired) return;
        if (current !== base) {
            skipped++;
            console.warn('[TFG Transport] Unexpected tank size on ' + id + ', keeping ' + current);
            return;
        }
        def.motorized.fuelCapacity = desired;
        changed++;
    });

    // Absolute stock factor, not a repeated multiplier. Keep each fuel's relative potency.
    const usage = Config.settings.general.fuelUsageFactor;
    usage.value = 0.75;
    console.info('[TFG Transport] resized=' + changed + ', skipped=' + skipped
        + ', fuelUsageFactor=' + usage.value);
});

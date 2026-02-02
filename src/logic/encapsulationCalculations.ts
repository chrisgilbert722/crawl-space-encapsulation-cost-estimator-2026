export interface EncapsulationInput {
    crawlSpaceSqFt: number;
    height: 'low' | 'standard' | 'tall';
    severity: 'minor' | 'standing' | 'mold';
    encapsulationLevel: 'basic' | 'full' | 'full-dehumidifier';
    insulation: 'none' | 'foam-board' | 'spray-foam';
    accessibility: 'easy' | 'moderate' | 'difficult';
}

export interface EncapsulationResult {
    totalLow: number;
    totalHigh: number;
    vaporBarrierLow: number;
    vaporBarrierHigh: number;
    insulationCostLow: number;
    insulationCostHigh: number;
    dehumidifierCostLow: number;
    dehumidifierCostHigh: number;
    laborCostLow: number;
    laborCostHigh: number;
    costPerSqFtLow: number;
    costPerSqFtHigh: number;
    installDays: string;
    encapsulationLabel: string;
    severityNote: string;
}

export function calculateEncapsulationCost(input: EncapsulationInput): EncapsulationResult {
    const sqFt = Math.max(1, input.crawlSpaceSqFt);

    // Base encapsulation costs per sq ft
    const encapsulationCosts: Record<string, { low: number; high: number }> = {
        'basic': { low: 3, high: 6 },
        'full': { low: 6, high: 12 },
        'full-dehumidifier': { low: 8, high: 18 }
    };

    // Insulation add-on costs per sq ft
    const insulationCosts: Record<string, { low: number; high: number }> = {
        'none': { low: 0, high: 0 },
        'foam-board': { low: 2, high: 4 },
        'spray-foam': { low: 3, high: 6 }
    };

    // Moisture severity multipliers
    const severityMultipliers: Record<string, number> = {
        'minor': 1.00,
        'standing': 1.15,
        'mold': 1.30
    };

    // Access difficulty multipliers
    const accessMultipliers: Record<string, number> = {
        'easy': 1.00,
        'moderate': 1.10,
        'difficult': 1.20
    };

    // Height multipliers
    const heightMultipliers: Record<string, number> = {
        'low': 1.20,
        'standard': 1.00,
        'tall': 1.10
    };

    // Installation time estimates (days)
    const installTimes: Record<string, string> = {
        'basic': '1-2',
        'full': '2-3',
        'full-dehumidifier': '2-4'
    };

    // Get base values
    const encapsulation = encapsulationCosts[input.encapsulationLevel];
    const insulation = insulationCosts[input.insulation];
    const severityMult = severityMultipliers[input.severity];
    const accessMult = accessMultipliers[input.accessibility];
    const heightMult = heightMultipliers[input.height];

    // Combined multiplier
    const combinedMult = severityMult * accessMult * heightMult;

    // Calculate base costs
    const baseLow = encapsulation.low * sqFt;
    const baseHigh = encapsulation.high * sqFt;

    // Vapor barrier is roughly 40% of encapsulation cost
    const vaporBarrierLow = Math.round(baseLow * 0.4);
    const vaporBarrierHigh = Math.round(baseHigh * 0.4);

    // Calculate insulation costs
    const insulationCostLow = Math.round(insulation.low * sqFt);
    const insulationCostHigh = Math.round(insulation.high * sqFt);

    // Dehumidifier cost (flat, only for full-dehumidifier option)
    const dehumidifierCostLow = input.encapsulationLevel === 'full-dehumidifier' ? 800 : 0;
    const dehumidifierCostHigh = input.encapsulationLevel === 'full-dehumidifier' ? 2000 : 0;

    // Labor is roughly 50% of encapsulation cost
    const laborCostLow = Math.round(baseLow * 0.5);
    const laborCostHigh = Math.round(baseHigh * 0.5);

    // Calculate subtotal before multipliers
    const subtotalLow = baseLow + insulationCostLow;
    const subtotalHigh = baseHigh + insulationCostHigh;

    // Apply multipliers
    const totalLow = Math.round(subtotalLow * combinedMult);
    const totalHigh = Math.round(subtotalHigh * combinedMult);

    // Cost per sq ft
    const costPerSqFtLow = Math.round((totalLow / sqFt) * 100) / 100;
    const costPerSqFtHigh = Math.round((totalHigh / sqFt) * 100) / 100;

    // Labels
    const encapsulationLabels: Record<string, string> = {
        'basic': 'Basic Vapor Barrier',
        'full': 'Full Encapsulation',
        'full-dehumidifier': 'Encapsulation + Dehumidifier'
    };

    const severityNotes: Record<string, string> = {
        'minor': 'Minor humidity issues',
        'standing': 'Standing moisture (+15% for remediation)',
        'mold': 'Active mold present (+30% for remediation required)'
    };

    return {
        totalLow,
        totalHigh,
        vaporBarrierLow,
        vaporBarrierHigh,
        insulationCostLow,
        insulationCostHigh,
        dehumidifierCostLow,
        dehumidifierCostHigh,
        laborCostLow,
        laborCostHigh,
        costPerSqFtLow,
        costPerSqFtHigh,
        installDays: installTimes[input.encapsulationLevel],
        encapsulationLabel: encapsulationLabels[input.encapsulationLevel],
        severityNote: severityNotes[input.severity]
    };
}

type ElementType = 'METALS' | 'NON-METALS' | 'SEMI-METALS' | 'NOBLE-GASES'

export interface PeriodicElement {
    name: string,
    symbol: string,

    Z: number,
    A: number,
    oxidation_num: number[],

    family: number,
    period: number,

    type: ElementType,
    elecConf: string,
    eDistribution: number[],

    atomicMass: string,
    atomicRadius: number | null,
    electronegativity: number | null,
    ionizationEnergy: number | null
}
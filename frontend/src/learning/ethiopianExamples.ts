export interface EthiopianExample {
  id: string;
  title: string;
  scenario: string;
  calculation: string;
}

export const ETHIOPIAN_EDUCATIONAL_EXAMPLES: readonly EthiopianExample[] = [
  {
    id: 'solar-home',
    title: 'Rural Solar Home 12 V DC Lighting',
    scenario:
      'A 12 V off-grid solar battery powers a 24 Ω LED lamp circuit in a rural Ethiopian home.',
    calculation: 'I = V / R = 12 V / 24 Ω = 0.50 A.',
  },
  {
    id: 'dry-cell-torch',
    title: 'Two 1.5 V Dry Cells in a School Lab',
    scenario:
      'Connecting two 1.5 V dry cells in series gives 3.0 V across a 15 Ω laboratory resistor.',
    calculation: 'I = 3.0 V / 15 Ω = 0.20 A (200 mA).',
  },
  {
    id: 'injera-mitad-safety',
    title: 'High-Power Heating Elements & Circuit Breakers',
    scenario:
      'Heating appliances have low resistance compared to phone chargers, so they draw much higher current and require proper circuit breakers.',
    calculation: 'Lower R at fixed V always produces higher current I = V / R.',
  },
];

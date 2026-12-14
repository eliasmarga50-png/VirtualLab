export interface GuidedStepDefinition {
  id: string;
  title: string;
  summary: string;
}

export const EXPERIMENT_INTRODUCTION = {
  title: "Investigating Ohm's Law (V = IR)",
  overview:
    'In this virtual laboratory, you will investigate how electric current (I) in a conductor depends on the potential difference (voltage, V) across it and its electrical resistance (R).',
  realWorldContext:
    'Understanding Ohm’s Law helps explain how household wiring, solar battery systems, and school laboratory circuits safely control electric current.',
} as const;

export const LEARNING_OBJECTIVES: readonly string[] = [
  'Define electric voltage (V), electric current (I), and electrical resistance (R) with standard SI units.',
  'Explain why an ammeter is connected in series and a voltmeter is connected in parallel.',
  'Verify experimentally that current is directly proportional to voltage when resistance is constant.',
  'Verify that current is inversely proportional to resistance when voltage is constant.',
  'Determine unknown resistance from the slope of a voltage-current (V–I) graph.',
];

export interface EquipmentItem {
  id: string;
  name: string;
  symbol: string;
  connectionType: string;
  purpose: string;
}

export const EQUIPMENT_DESCRIPTIONS: readonly EquipmentItem[] = [
  {
    id: 'battery',
    name: 'DC Power Supply / Battery',
    symbol: '+ / -',
    connectionType: 'Series power source',
    purpose:
      'Provides adjustable potential difference (0–24 V) to push charges around the circuit.',
  },
  {
    id: 'resistor',
    name: 'Ohmic Resistor',
    symbol: 'R (Ω)',
    connectionType: 'Series load',
    purpose: 'Opposes electric current flow; resistance is measured in ohms (Ω).',
  },
  {
    id: 'switch',
    name: 'Single-Pole Switch',
    symbol: 'S',
    connectionType: 'Series control',
    purpose: 'Opens or closes the conducting loop to safely start or stop current.',
  },
  {
    id: 'ammeter',
    name: 'Ammeter',
    symbol: 'A',
    connectionType: 'Connected in series',
    purpose:
      'Measures the rate of charge flow (electric current) in amperes (A) or milliamperes (mA).',
  },
  {
    id: 'voltmeter',
    name: 'Voltmeter',
    symbol: 'V',
    connectionType: 'Connected in parallel across R',
    purpose: 'Measures the potential difference across the resistor in volts (V).',
  },
];

export const GUIDED_STEPS: readonly GuidedStepDefinition[] = [
  {
    id: 'intro',
    title: '1. Introduction & Objectives',
    summary: 'Review core concepts and goals.',
  },
  {
    id: 'equipment',
    title: '2. Equipment & Assembly',
    summary: 'Verify series and parallel connections.',
  },
  { id: 'constant-r', title: '3. Constant Resistance', summary: 'Keep R fixed and vary V.' },
  { id: 'constant-v', title: '4. Constant Voltage', summary: 'Keep V fixed and vary R.' },
  { id: 'predict', title: '5. Predictions & Summary', summary: 'Test your understanding.' },
];

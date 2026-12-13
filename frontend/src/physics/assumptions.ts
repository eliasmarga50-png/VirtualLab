export interface IdealCircuitAssumption {
  id: string;
  title: string;
  description: string;
}

export const IDEAL_CIRCUIT_ASSUMPTIONS: readonly IdealCircuitAssumption[] = [
  {
    id: 'ideal-wires',
    title: 'Zero Wire Resistance',
    description: 'Connecting wires and closed switch contacts have 0 Ω resistance.',
  },
  {
    id: 'ideal-battery',
    title: 'Ideal DC Power Supply',
    description: 'The battery maintains a constant terminal voltage with zero internal resistance.',
  },
  {
    id: 'ideal-ammeter',
    title: 'Ideal Ammeter (0 Ω)',
    description: 'The series ammeter introduces zero voltage drop into the circuit.',
  },
  {
    id: 'ideal-voltmeter',
    title: 'Ideal Voltmeter (∞ Ω)',
    description: 'The parallel voltmeter draws zero current from the resistor branch.',
  },
  {
    id: 'ohmic-resistor',
    title: 'Ohmic Resistor at Constant Temperature',
    description: 'Resistance remains constant regardless of current or heating.',
  },
];

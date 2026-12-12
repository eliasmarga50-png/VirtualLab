import { z } from 'zod';

export const ELECTRICAL_BOUNDS = {
  voltageMinV: 0,
  voltageMaxV: 24,
  resistanceMinOhm: 0,
  resistanceMaxOhm: 1000,
} as const;

export const circuitComponentTypeSchema = z.enum([
  'battery',
  'resistor',
  'switch',
  'ammeter',
  'voltmeter',
]);

export const electricalParametersSchema = z.object({
  voltageV: z
    .number()
    .finite()
    .min(ELECTRICAL_BOUNDS.voltageMinV)
    .max(ELECTRICAL_BOUNDS.voltageMaxV),
  resistanceOhm: z
    .number()
    .finite()
    .min(ELECTRICAL_BOUNDS.resistanceMinOhm)
    .max(ELECTRICAL_BOUNDS.resistanceMaxOhm),
  switchClosed: z.boolean(),
});

export const circuitStatusSchema = z.enum([
  'closed-valid',
  'open-circuit',
  'short-circuit-warning',
  'incomplete-circuit',
]);

export const simulationReadingSchema = z.object({
  voltageV: z.number().finite().nonnegative(),
  currentA: z.number().finite().nonnegative(),
  resistanceOhm: z.number().finite().nonnegative(),
  status: circuitStatusSchema,
  isIdealCircuit: z.literal(true),
});

export type CircuitComponentType = z.infer<typeof circuitComponentTypeSchema>;
export type ElectricalParameters = z.infer<typeof electricalParametersSchema>;
export type CircuitStatus = z.infer<typeof circuitStatusSchema>;
export type SimulationReading = z.infer<typeof simulationReadingSchema>;

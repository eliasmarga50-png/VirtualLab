import type { IdealPendulumAssumption } from './types';

export const SMALL_ANGLE_APPROXIMATION_NOTE =
  'The theoretical period formula T = 2π√(L/g) relies on the small-angle approximation (sin θ ≈ θ in radians), which is accurate within ~1% for initial angles up to ±15°. At larger angles, the true period is slightly longer than the small-angle prediction.';

export const IDEAL_PENDULUM_ASSUMPTIONS: readonly IdealPendulumAssumption[] = [
  {
    id: 'no-air-resistance',
    title: 'Negligible Air Resistance',
    description: 'Damping from air drag is ignored, so oscillation amplitude remains constant.',
  },
  {
    id: 'frictionless-pivot',
    title: 'Frictionless Pivot',
    description: 'No mechanical energy is lost at the suspension support point.',
  },
  {
    id: 'light-inextensible-string',
    title: 'Light, Inextensible String',
    description: 'The string has negligible mass and does not stretch under tension.',
  },
  {
    id: 'point-mass-bob',
    title: 'Point-Mass Bob',
    description: 'All mass is concentrated at the center of the bob at distance L from the pivot.',
  },
];

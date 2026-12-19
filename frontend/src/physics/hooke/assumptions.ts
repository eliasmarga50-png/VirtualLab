import type { IdealSpringAssumption } from './types';

export const LINEAR_ELASTIC_LIMIT_NOTE =
  'Hooke’s Law (F = kx) applies only within the linear elastic region (modeled up to 0.400 m extension in this virtual spring). Beyond the elastic limit, a real spring undergoes permanent plastic deformation and force is no longer proportional to extension.';

export const IDEAL_SPRING_ASSUMPTIONS: readonly IdealSpringAssumption[] = [
  {
    id: 'massless-spring',
    title: 'Massless Ideal Spring',
    description: 'The spring itself has negligible mass compared to the attached load.',
  },
  {
    id: 'linear-elasticity',
    title: 'Linear Elastic Behavior',
    description:
      'Spring stiffness k remains constant throughout the linear elastic operating range.',
  },
  {
    id: 'no-damping',
    title: 'Static Equilibrium Without Damping Loss',
    description:
      'Equilibrium extension is measured once the spring settles without internal hysteresis.',
  },
  {
    id: 'vertical-loading',
    title: 'Uniform Vertical Gravity',
    description: 'Attached masses experience uniform downward gravitational force F_g = m × g.',
  },
];

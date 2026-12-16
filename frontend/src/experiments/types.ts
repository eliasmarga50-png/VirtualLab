export type ExperimentId = 'ohms-law' | 'simple-pendulum' | 'hookes-law';

export interface ExperimentMetadata {
  id: ExperimentId;
  title: string;
  category: 'Electricity' | 'Mechanics';
  keyEquation: string;
  description: string;
}

export interface ExperimentEntryProps {
  reducedMotion: boolean;
}

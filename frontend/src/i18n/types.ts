export type SupportedLanguage = 'en' | 'am' | 'om';

export interface TranslationDictionary {
  languageName: string;
  appSubtitle: string;
  skipToLab: string;
  languageLabel: string;
  reducedMotionLabel: string;
  reducedMotionOn: string;
  reducedMotionOff: string;
  controlsTitle: string;
  voltageLabel: string;
  resistanceLabel: string;
  powerOn: string;
  powerOff: string;
  switchClosed: string;
  switchOpen: string;
  resetExperiment: string;
  recordMeasurement: string;
  conceptsTitle: string;
}

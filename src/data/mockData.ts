import type { DataPoint } from '../types';

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateLineChartData(): DataPoint[] {
  return MONTH_LABELS.map(label => ({ label, value: randomInt(20, 100) }));
}

export function generateBarChartData(): DataPoint[] {
  return WEEKDAY_LABELS.map(label => ({ label, value: randomInt(10, 90) }));
}

const TEXT_SAMPLES = [
  'Q1 revenue exceeded projections by 12% across all regions.',
  'User retention improved after the onboarding flow redesign.',
  'Infrastructure costs reduced by consolidating three legacy services.',
  'Customer support tickets decreased 23% following the knowledge base launch.',
  'Mobile engagement grew 18% after the push notification optimization.',
];

export function generateTextContent(): string {
  return TEXT_SAMPLES[randomInt(0, TEXT_SAMPLES.length - 1)];
}

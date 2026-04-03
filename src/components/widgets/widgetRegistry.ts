import { lazy } from 'react';
import { BlockType, WidgetRegistryEntry, BLOCK_TYPE } from '../../types';
import { TextWidget } from './TextWidget';

const LineChartWidget = lazy(() =>
  import('./LineChartWidget').then(m => ({ default: m.LineChartWidget }))
);
const BarChartWidget = lazy(() =>
  import('./BarChartWidget').then(m => ({ default: m.BarChartWidget }))
);

export const WIDGET_REGISTRY: Record<BlockType, WidgetRegistryEntry> = {
  [BLOCK_TYPE.LineChart]: {
    badgeLabel: 'Line Chart',
    badgeColorVar: '--color-badge-line-chart',
    defaultTitle: 'Mentions',
    component: LineChartWidget,
  },
  [BLOCK_TYPE.BarChart]: {
    badgeLabel: 'Bar Chart',
    badgeColorVar: '--color-badge-bar-chart',
    defaultTitle: 'Sentiment',
    component: BarChartWidget,
  },
  [BLOCK_TYPE.Text]: {
    badgeLabel: 'Text',
    badgeColorVar: '--color-badge-text',
    defaultTitle: 'Analysis Notes',
    component: TextWidget,
  },
};

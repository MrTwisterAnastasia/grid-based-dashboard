import type { BlockType, WidgetRegistryEntry } from '../../types';
import { BLOCK_TYPE } from '../../types';
import { LineChartWidget } from './LineChartWidget';
import { BarChartWidget } from './BarChartWidget';
import { TextWidget } from './TextWidget';

export const WIDGET_REGISTRY: Record<BlockType, WidgetRegistryEntry> = {
  [BLOCK_TYPE.LineChart]: {
    badgeLabel: 'LINE CHART',
    badgeColorVar: '--color-badge-line-chart',
    badgeBgVar: '--color-brand-tint',
    defaultTitle: 'Mentions',
    component: LineChartWidget,
  },
  [BLOCK_TYPE.BarChart]: {
    badgeLabel: 'BAR CHART',
    badgeColorVar: '--color-badge-bar-chart',
    badgeBgVar: '--color-badge-bar-chart-bg',
    defaultTitle: 'Sentiment',
    component: BarChartWidget,
  },
  [BLOCK_TYPE.Text]: {
    badgeLabel: 'TEXT',
    badgeColorVar: '--color-badge-text',
    badgeBgVar: '--color-bg-subtle',
    defaultTitle: 'Analysis Notes',
    component: TextWidget,
  },
};

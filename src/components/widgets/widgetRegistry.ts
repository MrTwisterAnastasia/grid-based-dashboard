import { lazy } from "react";
import { BlockType, WidgetRegistryEntry, BLOCK_TYPE } from "../../types";
import { DEFAULT_TITLES } from "../../config/blocks";
import { TextWidget } from "./TextWidget";

const LineChartWidget = lazy(() =>
  import("./LineChartWidget").then((m) => ({ default: m.LineChartWidget })),
);
const BarChartWidget = lazy(() =>
  import("./BarChartWidget").then((m) => ({ default: m.BarChartWidget })),
);

export const WIDGET_REGISTRY: Record<BlockType, WidgetRegistryEntry> = {
  [BLOCK_TYPE.LineChart]: {
    badgeLabel: "Line Chart",
    badgeColorVar: "--color-brand",
    defaultTitle: DEFAULT_TITLES[BLOCK_TYPE.LineChart],
    component: LineChartWidget,
  },
  [BLOCK_TYPE.BarChart]: {
    badgeLabel: "Bar Chart",
    badgeColorVar: "--color-badge-bar-chart",
    defaultTitle: DEFAULT_TITLES[BLOCK_TYPE.BarChart],
    component: BarChartWidget,
  },
  [BLOCK_TYPE.Text]: {
    badgeLabel: "Text",
    badgeColorVar: "--color-text-secondar",
    defaultTitle: DEFAULT_TITLES[BLOCK_TYPE.Text],
    component: TextWidget,
  },
};

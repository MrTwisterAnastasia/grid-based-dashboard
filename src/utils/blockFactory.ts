import { Block, BlockType, BLOCK_TYPE } from "../types";
import { DEFAULT_TITLES } from "../config/blocks";
import {
  generateLineChartData,
  generateBarChartData,
  generateTextContent,
} from "../data/mockData";

export function createBlock(type: BlockType): Block {
  const id = crypto.randomUUID();
  const title = DEFAULT_TITLES[type];

  switch (type) {
    case BLOCK_TYPE.LineChart:
      return { id, type, title, data: generateLineChartData() };
    case BLOCK_TYPE.BarChart:
      return { id, type, title, data: generateBarChartData() };
    case BLOCK_TYPE.Text:
      return { id, type, title, content: generateTextContent() };
  }
}

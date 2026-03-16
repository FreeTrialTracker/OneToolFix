export interface Tool {
  slug: string;
  name: string;
  description: string;
  category: string;
  inputType: 'text' | 'textarea';
  outputType: 'text' | 'textarea' | 'stats';
  run: (input: string) => string | ToolStats;
  exampleInput?: string;
  exampleOutput?: string;
}

export interface ToolStats {
  type: 'stats';
  data: {
    label: string;
    value: string | number;
  }[];
  copyText?: string;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  icon?: string;
  color?: string;
  builtin?: boolean;
}

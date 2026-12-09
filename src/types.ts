export interface iconType {
  inline?: boolean;
  width?: string | number;
  height?: string | number;
  horizontalFlip?: boolean;
  verticalFlip?: boolean;
  flip?: string;
  rotate?: number | string;
  color?: string;
  horizontalAlign?: boolean;
  verticalAlign?: boolean;
  align?: string;
  onLoad?: () => void;
  includes?: () => void;
  fill?: string;
  style?: object;
}

export type IconType = iconType;

export interface IconSelectTab {
  label: string;
  name: string;
}

export interface IconSelectLocale {
  searchPlaceholder?: string;
  noData?: string;
  clear?: string;
}

import type { App } from "vue";
import FontIcon from "./iconfont";
import IconifyIconOffline from "./iconifyIconOffline";
import IconifyIconOnline from "./iconifyIconOnline";
import IconSelect from "./Select.vue";

export { FontIcon, IconifyIconOffline, IconifyIconOnline, IconSelect };
export { useRenderIcon } from "./hooks";
export { IconJson } from "./data";
export type {
  iconType,
  IconType,
  IconSelectTab,
  IconSelectLocale
} from "./types";

export function installIcon(app: App) {
  app.component("IconifyIconOffline", IconifyIconOffline);
  app.component("IconifyIconOnline", IconifyIconOnline);
  app.component("FontIcon", FontIcon);
  app.component("IconSelect", IconSelect);
}

export default {
  install: installIcon
};

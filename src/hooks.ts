import { h, defineComponent, type Component } from "vue";
import FontIcon from "./iconfont";
import IconifyIconOffline from "./iconifyIconOffline";
import IconifyIconOnline from "./iconifyIconOnline";
import type { iconType } from "./types";

/**
 * 统一渲染 iconfont（IF-*）、自定义 SVG 组件以及 Iconify 本地/在线图标
 */
export function useRenderIcon(icon: any, attrs?: iconType): Component {
  const ifReg = /^IF-/;
  if (typeof icon === "string" && ifReg.test(icon)) {
    const name = icon.split(ifReg)[1];
    const spaceIndex = name.indexOf(" ");
    const iconName = name.slice(0, spaceIndex === -1 ? name.length : spaceIndex);
    const iconType = spaceIndex === -1 ? "" : name.slice(spaceIndex + 1);
    return defineComponent({
      name: "FontIcon",
      render() {
        return h(FontIcon, {
          icon: iconName,
          iconType,
          ...attrs
        });
      }
    });
  }
  if (typeof icon === "function" || typeof icon?.render === "function") {
    return (attrs ? h(icon, { ...attrs }) : icon) as Component;
  }
  if (icon && typeof icon === "object") {
    return defineComponent({
      name: "OfflineIcon",
      render() {
        return h(IconifyIconOffline, {
          icon,
          ...attrs
        });
      }
    });
  }
  return defineComponent({
    name: "Icon",
    render() {
      if (!icon) return null;
      const IconifyIcon =
        typeof icon === "string" && icon.includes(":")
          ? IconifyIconOnline
          : IconifyIconOffline;
      return h(IconifyIcon, {
        icon,
        ...attrs
      });
    }
  });
}

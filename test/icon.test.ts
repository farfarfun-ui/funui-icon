import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { h } from "vue";
import {
  FontIcon,
  IconJson,
  IconSelect,
  useRenderIcon
} from "../src";

describe("@farfarfun-ui/icon", () => {
  it("renders FontIcon in default, uni, and svg modes", () => {
    const w1 = mount(FontIcon, { props: { icon: "icon-home" } });
    expect(w1.find("i.iconfont.icon-home").exists()).toBe(true);

    const w2 = mount(FontIcon, { props: { icon: "icon-svg-id" }, attrs: { svg: true } });
    expect(w2.find("svg.icon-svg use").attributes("xlink:href")).toBe("#icon-svg-id");
  });

  it("useRenderIcon dispatches iconfont, component, and online iconify", () => {
    const FontComp = useRenderIcon("IF-icon-star");
    const w1 = mount(FontComp);
    expect(w1.find("i.iconfont.icon-star").exists()).toBe(true);

    const CustomSvg = () => h("svg", { class: "custom-svg" });
    const vnode = useRenderIcon(CustomSvg, { color: "red" });
    expect(vnode).toBeDefined();

    const OnlineComp = useRenderIcon("ep:search");
    const w2 = mount(OnlineComp);
    expect(w2.exists()).toBe(true);
  });

  it("IconSelect mounts cleanly without vue-i18n and exposes IconJson", () => {
    expect(IconJson["ep:"].length).toBeGreaterThan(100);
    const wrapper = mount(IconSelect, {
      props: { modelValue: "ep:edit" }
    });
    expect(wrapper.find(".funui-icon-select").exists()).toBe(true);
    wrapper.unmount();
  });
});

import { h, defineComponent } from "vue";

export default defineComponent({
  name: "FontIcon",
  props: {
    icon: {
      type: String,
      default: ""
    }
  },
  render() {
    const attrs = this.$attrs as Record<string, any>;
    if (Object.keys(attrs).includes("uni") || attrs?.iconType === "uni") {
      return h(
        "i",
        {
          class: "iconfont",
          ...attrs
        },
        this.icon
      );
    }
    if (Object.keys(attrs).includes("svg") || attrs?.iconType === "svg") {
      return h(
        "svg",
        {
          class: "icon-svg"
        },
        {
          default: () => [
            h("use", {
              "xlink:href": `#${this.icon}`
            })
          ]
        }
      );
    }
    return h("i", {
      class: `iconfont ${this.icon}`,
      ...attrs
    });
  }
});

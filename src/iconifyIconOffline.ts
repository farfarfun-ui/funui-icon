import { h, defineComponent } from "vue";
import { Icon as IconifyIcon, addIcon } from "@iconify/vue/dist/offline";

export default defineComponent({
  name: "IconifyIconOffline",
  components: { IconifyIcon },
  props: {
    icon: {
      default: null as any
    }
  },
  render() {
    if (this.icon && typeof this.icon === "object") {
      (addIcon as (name: unknown, data: unknown) => void)(
        this.icon,
        this.icon
      );
    }
    const attrs = this.$attrs as Record<string, any>;
    const style = attrs?.style
      ? Object.assign({}, attrs.style, { outline: "none" })
      : { outline: "none" };
    if (typeof this.icon === "string") {
      return h(
        IconifyIcon,
        {
          icon: this.icon,
          "aria-hidden": false,
          ...attrs,
          style
        },
        { default: () => [] }
      );
    }
    return h(
      this.icon,
      {
        "aria-hidden": false,
        ...attrs,
        style
      },
      { default: () => [] }
    );
  }
});

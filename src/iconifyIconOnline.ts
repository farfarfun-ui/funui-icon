import { h, defineComponent } from "vue";
import { Icon as IconifyIcon } from "@iconify/vue";

export default defineComponent({
  name: "IconifyIconOnline",
  components: { IconifyIcon },
  props: {
    icon: {
      type: String,
      default: ""
    }
  },
  render() {
    const attrs = this.$attrs as Record<string, any>;
    const style = attrs?.style
      ? Object.assign({}, attrs.style, { outline: "none" })
      : { outline: "none" };
    return h(
      IconifyIcon,
      {
        icon: `${this.icon}`,
        "aria-hidden": false,
        ...attrs,
        style
      },
      { default: () => [] }
    );
  }
});

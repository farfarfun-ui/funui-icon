# @farfarfun-ui/icon

面向 Vue 3 的统一图标渲染与图标选择器组件库，兼容 Iconify 在线/离线图标、Iconfont（`font-class` / `unicode` / `symbol`）、自定义 SVG 组件以及可视化分页搜索 `IconSelect`。

## 安装

```bash
pnpm add @farfarfun-ui/icon @iconify/vue element-plus
```

## 核心功能

- **`useRenderIcon(icon, attrs?)`**：统一渲染入口，自动识别 4 类图标来源并返回 Vue 组件/VNode：
  - `IF-icon-xxx`（可选空格后附 `uni` / `svg`）→ 渲染 `FontIcon`
  - 函数式组件 / Vue SVG 组件 → 直接渲染
  - 对象（Iconify 图标数据）或不含 `:` 的字符串 → 渲染 `IconifyIconOffline`
  - 含 `:` 的字符串（如 `ep:edit`、`ri:home-line`）→ 渲染 `IconifyIconOnline`
- **`IconifyIconOffline` / `IconifyIconOnline` / `FontIcon`**：独立图标组件，可全局注册或按需使用。
- **`IconSelect`**：可视化图标选择器，内置 Element Plus (`ep:`)、Remix Icon (`ri:`)、Font Awesome 5 Solid (`fa-solid:`) 图标清单（`IconJson`），支持关键词过滤、分页浏览、自定义图标集（`icons` / `tabs`）与可选多语言文案（`locale`）。

## 使用方法

### 1. 注册样式与全局组件

```ts
// main.ts
import { createApp } from "vue";
import "@farfarfun-ui/icon/style.css";
import IconPlugin from "@farfarfun-ui/icon";
import App from "./App.vue";

const app = createApp(App);
app.use(IconPlugin); // 注册 IconifyIconOffline / IconifyIconOnline / FontIcon / IconSelect
```

### 2. 使用 `useRenderIcon` 统一渲染图标

```vue
<script setup lang="ts">
import { useRenderIcon } from "@farfarfun-ui/icon";
import EditIcon from "./EditIcon.vue";
</script>

<template>
  <!-- 在线 Iconify 图标 -->
  <el-button :icon="useRenderIcon('ep:search')">搜索</el-button>

  <!-- Iconfont（font-class / symbol） -->
  <component :is="useRenderIcon('IF-icon-dashboard')" />
  <component :is="useRenderIcon('IF-icon-logo svg')" />

  <!-- 自定义 SVG / Vue 组件 -->
  <el-button :icon="useRenderIcon(EditIcon, { width: 16 })">编辑</el-button>
</template>
```

### 3. 使用 `IconSelect` 选择图标

```vue
<script setup lang="ts">
import { ref } from "vue";
import { IconSelect } from "@farfarfun-ui/icon";

const selectedIcon = ref("ep:menu");
</script>

<template>
  <IconSelect
    v-model="selectedIcon"
    :locale="{ searchPlaceholder: '搜索图标', noData: '无匹配图标', clear: '清空' }"
  />
</template>
```

### 4. 内网离线图标注册

```ts
import { addIcon } from "@iconify/vue/dist/offline";
import { getSvgInfo } from "@farfarfun-ui/utils";

// 将原始 SVG 注册到离线缓存，之后可通过 <IconifyIconOffline icon="ep/menu" /> 渲染
addIcon("ep/menu", getSvgInfo(rawSvgString));
```

## 开发与校验

```bash
pnpm run build      # vite build + vue-tsc 类型声明
pnpm run typecheck  # vue-tsc --noEmit
pnpm run test       # vitest run -c test/vitest.config.ts
```

## License

MIT

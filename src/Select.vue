<script setup lang="ts">
import {
  ElButton,
  ElEmpty,
  ElInput,
  ElPagination,
  ElPopover,
  ElScrollbar,
  ElTabPane,
  ElTabs
} from "element-plus";
import { cloneDeep, isAllEmpty } from "@farfarfun-ui/utils";
import {
  computed,
  type CSSProperties,
  getCurrentInstance,
  ref,
  watch
} from "vue";
import { IconJson } from "./data";
import IconifyIconOnline from "./iconifyIconOnline";
import type { IconSelectLocale, IconSelectTab } from "./types";

type ParameterCSSProperties = (_item?: string) => CSSProperties | undefined;

defineOptions({
  name: "IconSelect"
});

const props = withDefaults(
  defineProps<{
    icons?: Record<string, string[]>;
    tabs?: IconSelectTab[];
    locale?: IconSelectLocale;
  }>(),
  {
    icons: () => IconJson,
    tabs: () => [
      { label: "Element Plus", name: "ep:" },
      { label: "Remix Icon", name: "ri:" },
      { label: "Font Awesome 5 Solid", name: "fa-solid:" }
    ],
    locale: () => ({})
  }
);

const inputValue = defineModel<string>({ type: String });
const instance = getCurrentInstance();

const resolveText = (
  localeKey: keyof IconSelectLocale,
  i18nKey: string,
  fallback: string
): string => {
  if (props.locale?.[localeKey]) return props.locale[localeKey]!;
  const globalT = (instance?.appContext.config.globalProperties as any)?.$t;
  if (typeof globalT === "function") {
    const translated = globalT(i18nKey);
    if (translated && translated !== i18nKey) return translated;
  }
  return fallback;
};

const icon = ref("");
const currentActiveType = ref(props.tabs[0]?.name ?? "ep:");
const copyIconList = computed(() => cloneDeep(props.icons));
const totalPage = ref(0);
const pageSize = ref(35);
const currentPage = ref(1);
const filterValue = ref("");

const currentList = computed(
  () => copyIconList.value[currentActiveType.value] ?? []
);

const pageList = computed(() =>
  currentList.value
    .filter((i: string) => i.includes(filterValue.value))
    .slice(
      (currentPage.value - 1) * pageSize.value,
      currentPage.value * pageSize.value
    )
);

const iconItemStyle = computed((): ParameterCSSProperties => {
  return item => {
    if (inputValue.value === currentActiveType.value + item) {
      return {
        borderColor: "var(--el-color-primary)",
        color: "var(--el-color-primary)"
      };
    }
  };
});

function setVal() {
  const val = inputValue.value ?? "";
  const idx = val.indexOf(":");
  if (idx === -1) {
    icon.value = val;
    return;
  }
  currentActiveType.value = val.substring(0, idx + 1);
  icon.value = val.substring(idx + 1);
}

function onBeforeEnter() {
  if (isAllEmpty(icon.value) || isAllEmpty(inputValue.value)) return;
  setVal();
  const curIconIndex = currentList.value.findIndex(
    (i: string) => i === icon.value
  );
  if (curIconIndex >= 0) {
    currentPage.value = Math.ceil((curIconIndex + 1) / pageSize.value);
  }
}

function onAfterLeave() {
  filterValue.value = "";
}

function handleClick(tab: any) {
  currentPage.value = 1;
  currentActiveType.value = tab?.props?.name ?? currentActiveType.value;
}

function onChangeIcon(item: string) {
  icon.value = item;
  inputValue.value = currentActiveType.value + item;
}

function onCurrentChange(page: number) {
  currentPage.value = page;
}

function onClear() {
  icon.value = "";
  inputValue.value = "";
}

watch(
  () => [pageList.value, filterValue.value, currentActiveType.value],
  () => {
    totalPage.value = currentList.value.filter((i: string) =>
      i.includes(filterValue.value)
    ).length;
  },
  { immediate: true }
);

watch(
  () => inputValue.value,
  val => {
    if (val) setVal();
  },
  { immediate: true }
);

watch(
  () => filterValue.value,
  () => {
    currentPage.value = 1;
  }
);
</script>

<template>
  <div class="funui-icon-select">
    <ElInput v-model="inputValue" disabled>
      <template #append>
        <ElPopover
          :width="350"
          trigger="click"
          popper-class="pure-popper"
          :popper-options="{ placement: 'auto' }"
          @before-enter="onBeforeEnter"
          @after-leave="onAfterLeave"
        >
          <template #reference>
            <div class="funui-icon-select__trigger">
              <svg
                v-if="!icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z"
                />
              </svg>
              <IconifyIconOnline v-else :icon="inputValue" />
            </div>
          </template>

          <ElInput
            v-model="filterValue"
            class="funui-icon-select__search"
            :placeholder="resolveText('searchPlaceholder', 'buttons.search', '搜索图标')"
            clearable
          />

          <ElTabs v-model="currentActiveType" @tab-click="handleClick">
            <ElTabPane
              v-for="(pane, index) in tabs"
              :key="index"
              :label="pane.label"
              :name="pane.name"
            >
              <ElScrollbar height="220px">
                <ul class="funui-icon-select__grid">
                  <li
                    v-for="(item, key) in pageList"
                    :key="key"
                    :title="item"
                    class="funui-icon-select__item"
                    :style="iconItemStyle(item)"
                    @click="onChangeIcon(item)"
                  >
                    <IconifyIconOnline
                      :icon="currentActiveType + item"
                      width="20px"
                      height="20px"
                    />
                  </li>
                </ul>
                <ElEmpty
                  v-show="pageList.length === 0"
                  :description="`${filterValue} ${resolveText('noData', 'layout.noData', '暂无数据')}`"
                  :image-size="60"
                />
              </ElScrollbar>
            </ElTabPane>
          </ElTabs>

          <div class="funui-icon-select__footer">
            <ElPagination
              class="funui-icon-select__pager"
              :total="totalPage"
              :current-page="currentPage"
              :page-size="pageSize"
              :pager-count="5"
              layout="pager"
              background
              size="small"
              @current-change="onCurrentChange"
            />
            <ElButton
              class="funui-icon-select__clear"
              type="danger"
              size="small"
              text
              bg
              @click="onClear"
            >
              {{ resolveText("clear", "buttons.unSelectAll", "清空") }}
            </ElButton>
          </div>
        </ElPopover>
      </template>
    </ElInput>
  </div>
</template>

<style scoped>
.funui-icon-select__trigger {
  width: 40px;
  height: 32px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}

.funui-icon-select__search {
  padding: 8px 8px 0;
}

.funui-icon-select__grid {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  margin: 0 0 0 8px;
  padding: 0 8px;
}

.funui-icon-select__item {
  padding: 8px;
  cursor: pointer;
  margin-right: 8px;
  margin-top: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #e5e7eb;
}

.funui-icon-select__item:hover {
  color: var(--el-color-primary);
  border-color: var(--el-color-primary);
  transform: scaleX(1.05);
  transition: all 0.4s;
}

.funui-icon-select__footer {
  width: 100%;
  height: 36px;
  display: flex;
  align-items: center;
  overflow: auto;
  border-top: 1px solid #e5e7eb;
}

.funui-icon-select__pager {
  flex: 1 1 auto;
  margin-left: 8px;
}

.funui-icon-select__clear {
  margin: 0 8px;
}

:deep(.el-tabs__nav-next) {
  font-size: 15px;
  line-height: 32px;
  box-shadow: -5px 0 5px -6px #ccc;
}

:deep(.el-tabs__nav-prev) {
  font-size: 15px;
  line-height: 32px;
  box-shadow: 5px 0 5px -6px #ccc;
}

:deep(.el-input-group__append) {
  padding: 0;
}

:deep(.el-tabs__item) {
  height: 30px;
  font-size: 12px;
  font-weight: normal;
  line-height: 30px;
}

:deep(.el-tabs__header),
:deep(.el-tabs__nav-wrap) {
  position: static;
  margin: 0;
  box-shadow: 0 2px 5px rgb(0 0 0 / 6%);
}

:deep(.el-tabs__nav-wrap::after) {
  height: 0;
}

:deep(.el-tabs__nav-wrap) {
  padding: 0 24px;
}

:deep(.el-tabs__content) {
  margin-top: 4px;
}
</style>

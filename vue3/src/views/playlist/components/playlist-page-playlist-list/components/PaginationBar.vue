<script setup lang="ts">
import { useI18nStore } from '@/stores'

const i18nStore = useI18nStore()
</script>

<template>
  <!-- 分页栏（当前静态样式） -->
  <div>
    <div class="overflow-hidden bg-color-background-soft">
      <div class="flex items-stretch">
        <!-- 上一页 -->
        <div class="flex items-center">
          <div
            class="mx-[12px] my-[12px] cursor-not-allowed text-color-text-soft"
          >
            <RiArrowLeftWideFill></RiArrowLeftWideFill>
          </div>
        </div>
        <div class="border-l-[3px] border-color-background"></div>
        <!-- 分页按钮栏 -->
        <div class="flex-1 overflow-hidden">
          <div class="flow-root h-full">
            <ElScrollbar
              height="100%"
              :viewStyle="{
                height: '100%',
              }"
            >
              <div class="flex h-full w-fit items-stretch">
                <!-- 当前页 -->
                <div
                  class="flex flex-shrink-0 cursor-pointer items-center bg-el-primary-light-6"
                >
                  <div
                    class="mx-[12px] my-[12px] min-w-[24px] select-none text-center text-[16px] font-bold text-color-text"
                  >
                    1
                  </div>
                </div>
                <div class="border-l-[3px] border-color-background"></div>
                <!-- 没有更多了 -->
                <div class="flex flex-shrink-0 items-center">
                  <div
                    class="mx-[24px] my-[12px] select-none text-center text-[14px] font-bold italic text-color-text-soft"
                  >
                    {{ i18nStore.t('playlistPagePaginationBarNoMoreText')() }}
                  </div>
                </div>
              </div>
            </ElScrollbar>
          </div>
        </div>
        <div class="border-l-[3px] border-color-background"></div>
        <!-- 下一页 -->
        <div class="flex items-center">
          <div
            class="mx-[12px] my-[12px] cursor-not-allowed text-color-text-soft"
          >
            <RiArrowRightWideFill></RiArrowRightWideFill>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>

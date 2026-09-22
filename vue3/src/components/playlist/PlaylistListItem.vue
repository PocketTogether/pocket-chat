<script setup lang="ts">
import type { PlaylistListItemType } from './type'

const props = defineProps<{
  playlistItem: PlaylistListItemType
}>()
</script>

<template>
  <!-- 播放列表卡片样式（Test1438 示例样式2 单卡） -->
  <div class="relative flow-root h-[120px]">
    <!-- 左右图片背景 -->
    <div class="absolute inset-0 flex items-stretch">
      <!-- 左，方形图片 -->
      <div
        class="w-[130px] bg-color-background-soft"
        :style="{
          backgroundImage: `url(${props.playlistItem.cover})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }"
      ></div>
      <!-- 右，长条图片 -->
      <div
        class="mr-[32px] flex-1 bg-color-background-soft"
        :style="{
          backgroundImage: `url(${props.playlistItem.cover})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }"
      ></div>
    </div>
    <!-- 内容 -->
    <div class="relative flex h-full items-stretch">
      <!-- 1，正方形占位 -->
      <div class="w-[106px]"></div>
      <!-- 2，内容 -->
      <div class="play-panel__info flex-1 rounded-l-[24px]">
        <div
          class="flex flex-col justify-between px-[14px] py-[10px]"
          style="height: 100%"
        >
          <!-- 标题 -->
          <div
            class="select-none truncate text-[16px] font-bold text-color-text"
          >
            {{ props.playlistItem.name }}
          </div>
          <!-- 由 xxx 创建 靠左  头像靠右 -->
          <div class="flex items-center">
            <div
              class="min-w-0 flex-1 select-none truncate text-[12px] text-color-text-soft"
            >
              {{ props.playlistItem.authorName }}
            </div>
            <div
              class="ml-[8px] flex h-[28px] w-[28px] flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-color-background-soft"
            >
              <RiUserFill size="16px" class="text-color-text-soft"></RiUserFill>
            </div>
          </div>
        </div>
      </div>
      <!-- 3，menu -->
      <div
        class="play-panel__menu-container relative w-[32px] overflow-visible bg-color-background-soft"
      >
        <!-- 左上角装饰 -->
        <div
          class="play-panel__menu-container__top-round absolute right-full top-0 h-[24px] w-[24px] bg-color-background-soft"
        ></div>
        <!-- 左下角装饰 -->
        <div
          class="play-panel__menu-container__bottom-round absolute bottom-0 right-full h-[24px] w-[24px] bg-color-background-soft"
        ></div>
        <!-- 两个图标，水平居中纵向排列，一个右箭头图标，一个播放符号图标 -->
        <div class="flex h-full flex-col items-center justify-center gap-[8px]">
          <div class="cursor-pointer text-color-text-soft">
            <RiArrowRightSFill size="22px"></RiArrowRightSFill>
          </div>
          <div class="cursor-pointer text-color-text-soft">
            <RiPlayFill size="22px"></RiPlayFill>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.play-panel__info {
  background: linear-gradient(
    to right,
    var(--color-background-soft) 24px,
    var(--color-background-soft-a80) 90%
  );
}
.play-panel__menu-container__top-round {
  clip-path: path('M25 -1 L25 24 L24 24 A24 24 0 0 0 0 0 L0 -1 Z');
}
.play-panel__menu-container__bottom-round {
  clip-path: path('M25 25 L25 0 L24 0 A24 24 0 0 1 0 24 L 0 25 Z');
}
</style>

<script setup lang="ts">
import { useI18nStore } from '@/stores'
import { useWindowSize } from '@vueuse/core'
import {
  PlaylistPageControlPanel,
  PlaylistPagePlaylistList,
  PlaylistPageTopBar,
} from './components'
import { ContainerCol2 } from '@/components'

const i18nStore = useI18nStore()

useSeoMeta({
  title: computed(() => i18nStore.t('pagePlaylist')()),
})

const windowSize = useWindowSize()
</script>

<template>
  <div>
    <!-- 大屏 双列 -->
    <div v-if="windowSize.width.value >= 768" class="">
      <ContainerCol2
        col1Position="right"
        :col2StyleValue="{
          width: (() => {
            // 大于1024时左栏宽度较大，小于则左栏宽度较小
            if (windowSize.width.value >= 1024) {
              return `500px`
            }
            return `400px`
          })(),
        }"
        col1Twcss="flex-1 overflow-hidden"
      >
        <!-- 顶栏 操作面板 -->
        <template #col2>
          <div class="ml-6 mr-4">
            <div class="relative">
              <div class="sticky top-0 z-[1] flow-root">
                <!-- 播放列表页顶栏 -->
                <PlaylistPageTopBar
                  :pageTitle="i18nStore.t('pagePlaylist')()"
                ></PlaylistPageTopBar>
              </div>
              <!-- 操作面板 -->
              <div class="mt-4">
                <PlaylistPageControlPanel></PlaylistPageControlPanel>
              </div>
            </div>
          </div>
        </template>
        <!-- 播放列表卡片网格 -->
        <template #col1>
          <div class="my-4 ml-2 mr-6">
            <PlaylistPagePlaylistList></PlaylistPagePlaylistList>
          </div>
        </template>
      </ContainerCol2>
    </div>
    <!-- 小屏 单列 -->
    <div v-else>
      <div class="mx-[8px]">
        <div
          class="mx-auto"
          :style="{
            maxWidth: '500px',
          }"
        >
          <div class="relative mb-4">
            <!-- 顶栏 -->
            <div class="sticky top-0 z-[1] flow-root">
              <PlaylistPageTopBar
                :pageTitle="i18nStore.t('pagePlaylist')()"
              ></PlaylistPageTopBar>
            </div>
            <!-- 操作面板 -->
            <div class="mt-4">
              <PlaylistPageControlPanel></PlaylistPageControlPanel>
            </div>
            <!-- 播放列表卡片网格 -->
            <div class="mt-4">
              <PlaylistPagePlaylistList></PlaylistPagePlaylistList>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>

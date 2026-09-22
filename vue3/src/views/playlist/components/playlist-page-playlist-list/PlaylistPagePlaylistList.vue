<script setup lang="ts">
import { useElementSize } from '@vueuse/core'
import { PlaylistListItem } from '@/components'
import { useI18nStore } from '@/stores'
import { dataProcessChunkArrayBalancedUtil } from '@/utils'
import { playlistSampleData } from '@/views/playlist/playlist-sample-data'
import { PaginationBar } from './components'

const i18nStore = useI18nStore()

const refContentBox = ref<HTMLElement | null>(null)
const sizeContentBox = useElementSize(refContentBox)

// 根据整体盒子宽度算每行卡片数：宽度除以400看能塞下几个，每个卡片flex-1
const playlistItemsPerRowCalcFn = (width: number): number => {
  return Math.max(1, Math.floor(width / 400))
}
const playlistItemsPerRow = computed(() => {
  return playlistItemsPerRowCalcFn(sizeContentBox.width.value)
})

// 将卡片尽量均匀分行为多行
const playlistItemsRows = computed(() => {
  return dataProcessChunkArrayBalancedUtil(
    playlistSampleData,
    playlistItemsPerRow.value
  )
})
</script>

<template>
  <div>
    <!-- 样式盒子 -->
    <div class="overflow-hidden rounded-[24px] bg-color-background-soft">
      <div v-if="playlistItemsRows.length > 0">
        <!-- 每行 -->
        <template v-for="(row, rowIndex) in playlistItemsRows" :key="rowIndex">
          <div
            v-if="rowIndex > 0"
            class="border-t-[3px] border-color-background"
          ></div>
          <div class="flex items-stretch">
            <!-- 每行中的卡片 -->
            <template
              v-for="(item, colIndex) in row"
              :key="`${rowIndex}-${colIndex}`"
            >
              <div
                v-if="colIndex > 0"
                class="border-l-[3px] border-color-background"
              ></div>
              <div class="flex-1 overflow-hidden">
                <PlaylistListItem :playlistItem="item"></PlaylistListItem>
              </div>
            </template>
          </div>
        </template>
        <!-- 分割线 -->
        <div class="border-t-[3px] border-color-background"></div>
        <!-- 分页栏 -->
        <PaginationBar></PaginationBar>
      </div>
      <!-- 空列表占位 -->
      <div v-else class="flex h-[200px] items-center justify-center">
        <div class="flex flex-col items-center text-color-background">
          <div class="h-[100px] w-[100px] overflow-hidden">
            <RiPlayListFill size="100px"></RiPlayListFill>
          </div>
          <div
            class="mt-[8px] select-none text-[14px] font-bold text-color-text-soft"
          >
            {{ i18nStore.t('playlistPageEmptyText')() }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>

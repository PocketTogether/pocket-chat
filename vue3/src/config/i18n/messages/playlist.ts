import type { I18nMessagesSatisfiesType } from '.'

/**
 * i18nMessages 播放列表相关部分
 */
export const i18nMessagesPlaylistPart = {
  playlistPageRefreshText: {
    'en-US': () => 'Refresh' as const,
    'zh-CN': () => '刷新' as const,
    'zh-TW': () => '重新整理' as const,
    'ja-JP': () => '更新' as const,
    'ko-KR': () => '새로고침' as const,
    'ru-RU': () => 'Обновить' as const,
  },

  playlistPageSearchPlaceholderText: {
    'en-US': () => 'Search playlist title' as const,
    'zh-CN': () => '搜索播放列表标题' as const,
    'zh-TW': () => '搜尋播放列表標題' as const,
    'ja-JP': () => 'プレイリストのタイトルを検索' as const,
    'ko-KR': () => '재생 목록 제목 검색' as const,
    'ru-RU': () => 'Поиск по названию плейлиста' as const,
  },

  playlistPageSortDescText: {
    'en-US': () => 'Descending' as const,
    'zh-CN': () => '降序排序' as const,
    'zh-TW': () => '降序排序' as const,
    'ja-JP': () => '降順' as const,
    'ko-KR': () => '내림차순' as const,
    'ru-RU': () => 'По убыванию' as const,
  },

  playlistPageSortAscText: {
    'en-US': () => 'Ascending' as const,
    'zh-CN': () => '升序排序' as const,
    'zh-TW': () => '升序排序' as const,
    'ja-JP': () => '昇順' as const,
    'ko-KR': () => '오름차순' as const,
    'ru-RU': () => 'По возрастанию' as const,
  },

  playlistPageSortFieldCreatedAtText: {
    'en-US': () => 'Create Time' as const,
    'zh-CN': () => '创建时间' as const,
    'zh-TW': () => '建立時間' as const,
    'ja-JP': () => '作成時間' as const,
    'ko-KR': () => '생성 시간' as const,
    'ru-RU': () => 'Время создания' as const,
  },

  playlistPagePaginationBarNoMoreText: {
    'en-US': () => 'No more...' as const,
    'zh-CN': () => '没有更多了...' as const,
    'zh-TW': () => '沒有更多了...' as const,
    'ja-JP': () => 'これ以上ありません...' as const,
    'ko-KR': () => '더 이상 없습니다...' as const,
    'ru-RU': () => 'Больше нет...' as const,
  },

  playlistPageEmptyText: {
    'en-US': () => 'No playlists yet' as const,
    'zh-CN': () => '还没有播放列表' as const,
    'zh-TW': () => '還沒有播放列表' as const,
    'ja-JP': () => 'プレイリストがまだありません' as const,
    'ko-KR': () => '아직 재생 목록이 없습니다' as const,
    'ru-RU': () => 'Плейлистов пока нет' as const,
  },
} as const satisfies I18nMessagesSatisfiesType

/*
    'en-US': () => '' as const,
    'zh-CN': () => '' as const,
    'zh-TW': () => '' as const,
    'ja-JP': () => '' as const,
    'ko-KR': () => '' as const,
    'ru-RU': () => '' as const,
*/

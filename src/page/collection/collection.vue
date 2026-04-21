<template>
  <div class="collection">
    <div class="collection-header">
      <h3>我的收藏</h3>
    </div>
    <div class="collection-body">
      <div class="category-nav">
        <div
          class="category-item"
          v-for="(category, index) in categories"
          :key="index"
          :class="{ active: currentCategory === category.value }"
          @click="selectCategory(category.value)"
        >
          <i class="iconfont" :class="category.icon"></i>
          <span>{{ category.label }}</span>
        </div>
      </div>
      <div class="content-area">
        <div class="collection-list" v-if="!showDetail">
          <div
            class="collection-item"
            v-for="(item, index) in filteredCollections"
            :key="index"
            @click="openItem(item)"
          >
            <div class="item-icon" :class="item.type">
              <i class="iconfont" :class="getIconClass(item.type)"></i>
            </div>
            <div class="item-content">
              <div class="item-title">{{ item.title }}</div>
              <div class="item-desc" v-if="item.description">{{ item.description }}</div>
              <div class="item-meta">
                <span class="item-time">{{ formatTime(item.time) }}</span>
                <span class="item-source" v-if="item.source">来自：{{ item.source }}</span>
              </div>
            </div>
            <div class="item-preview" v-if="item.preview">
              <img :src="item.preview" class="preview-img">
            </div>
          </div>
        </div>
        <div class="collection-detail" v-else>
          <div class="detail-header">
            <span class="back-btn" @click="closeDetail">
              <i class="iconfont icon-more"></i>
              返回
            </span>
          </div>
          <div class="detail-content" v-if="selectedItem">
            <div class="detail-icon" :class="selectedItem.type">
              <i class="iconfont" :class="getIconClass(selectedItem.type)"></i>
            </div>
            <div class="detail-title">{{ selectedItem.title }}</div>
            <div class="detail-meta">
              <span>{{ formatTime(selectedItem.time) }}</span>
              <span v-if="selectedItem.source">来自：{{ selectedItem.source }}</span>
            </div>
            <div class="detail-body">
              <div class="detail-preview" v-if="selectedItem.preview">
                <img :src="selectedItem.preview" class="detail-preview-img">
              </div>
              <div class="detail-desc" v-if="selectedItem.description">
                {{ selectedItem.description }}
              </div>
              <div class="detail-type">
                <span>类型：{{ getTypeLabel(selectedItem.type) }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="collection-empty" v-if="!showDetail && (!filteredCollections || filteredCollections.length === 0)">
          <i class="iconfont icon-collection"></i>
          <p>暂无收藏内容</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  data() {
    return {
      currentCategory: 'all',
      showDetail: false,
      selectedItem: null,
      categories: [
        { value: 'all', label: '全部', icon: 'icon-collection' },
        { value: 'text', label: '文字', icon: 'icon-text' },
        { value: 'image', label: '图片', icon: 'icon-image' },
        { value: 'link', label: '链接', icon: 'icon-link' },
        { value: 'file', label: '文件', icon: 'icon-file' },
        { value: 'audio', label: '音频', icon: 'icon-audio' },
        { value: 'video', label: '视频', icon: 'icon-video' },
        { value: 'location', label: '位置', icon: 'icon-location' }
      ]
    }
  },
  computed: {
    ...mapState([
      'collections'
    ]),
    filteredCollections() {
      if (this.currentCategory === 'all') {
        return this.collections
      }
      return this.collections.filter(item => item.type === this.currentCategory)
    }
  },
  methods: {
    selectCategory(category) {
      this.currentCategory = category
      this.showDetail = false
      this.selectedItem = null
    },
    getIconClass(type) {
      const icons = {
        text: 'icon-text',
        image: 'icon-image',
        link: 'icon-link',
        file: 'icon-file',
        audio: 'icon-audio',
        video: 'icon-video',
        location: 'icon-location'
      }
      return icons[type] || 'icon-text'
    },
    getTypeLabel(type) {
      const labels = {
        text: '文字',
        image: '图片',
        link: '链接',
        file: '文件',
        audio: '音频',
        video: '视频',
        location: '位置'
      }
      return labels[type] || '其他'
    },
    formatTime(time) {
      const now = new Date()
      const date = new Date(time)
      const isToday = date.toDateString() === now.toDateString()
      const isThisYear = date.getFullYear() === now.getFullYear()
      
      if (isToday) {
        const hours = date.getHours().toString().padStart(2, '0')
        const minutes = date.getMinutes().toString().padStart(2, '0')
        return `${hours}:${minutes}`
      } else if (isThisYear) {
        return `${date.getMonth() + 1}月${date.getDate()}日`
      } else {
        return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
      }
    },
    openItem(item) {
      this.selectedItem = item
      this.showDetail = true
      console.log('打开收藏项:', item)
    },
    closeDetail() {
      this.showDetail = false
      this.selectedItem = null
    }
  }
}
</script>

<style lang="stylus" scoped>
.collection
  width 100%
  height 100%
  background-color #f2f2f2
  display flex
  flex-direction column

.collection-header
  height 50px
  background-color #ededed
  display flex
  align-items center
  justify-content center
  border-bottom 1px solid #d6d6d6
  h3
    font-size 16px
    color #333
    font-weight 500

.collection-body
  flex 1
  display flex
  overflow hidden

.category-nav
  width 180px
  background-color #f7f7f7
  border-right 1px solid #e5e5e5
  overflow-y auto
  flex-shrink 0

.category-item
  display flex
  flex-direction row
  align-items center
  justify-content flex-start
  padding 10px 15px
  cursor pointer
  font-size 13px
  color #666
  border-left 3px solid transparent
  &.active
    background-color #fff
    border-left-color #07c160
    color #07c160
  &:hover
    background-color #f0f0f0
  &.active:hover
    background-color #fff
  .iconfont
    font-size 18px
    margin-right 10px

.content-area
  flex 1
  display flex
  flex-direction column
  overflow hidden

.collection-list
  flex 1
  overflow-y auto

.collection-item
  display flex
  padding 12px 15px
  background-color #fff
  border-bottom 1px solid #e5e5e5
  cursor pointer
  &:hover
    background-color #fafafa

.item-icon
  width 36px
  height 36px
  border-radius 4px
  display flex
  align-items center
  justify-content center
  margin-right 10px
  font-size 18px
  color #fff
  flex-shrink 0
  &.text
    background-color #5a9fe0
  &.image
    background-color #f7941d
  &.link
    background-color #52c41a
  &.file
    background-color #722ed1
  &.audio
    background-color #eb2f96
  &.video
    background-color #1890ff
  &.location
    background-color #fa8c16

.item-content
  flex 1
  min-width 0
  display flex
  flex-direction column
  justify-content center

.item-title
  font-size 14px
  color #333
  line-height 1.4
  overflow hidden
  text-overflow ellipsis
  display -webkit-box
  -webkit-line-clamp 1
  -webkit-box-orient vertical

.item-desc
  font-size 12px
  color #999
  margin-top 3px
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.item-meta
  display flex
  align-items center
  margin-top 4px
  font-size 11px
  color #b2b2b2

.item-time
  margin-right 8px

.item-source
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.item-preview
  width 44px
  height 44px
  margin-left 8px
  flex-shrink 0

.preview-img
  width 100%
  height 100%
  object-fit cover
  border-radius 2px

.collection-detail
  flex 1
  display flex
  flex-direction column
  background-color #fff
  overflow hidden

.detail-header
  height 44px
  background-color #ededed
  display flex
  align-items center
  padding 0 15px
  border-bottom 1px solid #d6d6d6

.back-btn
  display flex
  align-items center
  cursor pointer
  font-size 14px
  color #576b95
  .iconfont
    margin-right 5px
    font-size 16px
    transform rotate(180deg)
  &:hover
    color #333

.detail-content
  flex 1
  padding 20px
  overflow-y auto

.detail-icon
  width 60px
  height 60px
  border-radius 8px
  display flex
  align-items center
  justify-content center
  margin 0 auto 20px
  font-size 30px
  color #fff
  &.text
    background-color #5a9fe0
  &.image
    background-color #f7941d
  &.link
    background-color #52c41a
  &.file
    background-color #722ed1
  &.audio
    background-color #eb2f96
  &.video
    background-color #1890ff
  &.location
    background-color #fa8c16

.detail-title
  font-size 18px
  color #333
  font-weight 500
  text-align center
  margin-bottom 15px
  line-height 1.5

.detail-meta
  text-align center
  font-size 13px
  color #999
  margin-bottom 20px
  span
    margin 0 10px

.detail-body
  border-top 1px solid #e5e5e5
  padding-top 20px

.detail-preview
  width 100%
  max-width 300px
  margin 0 auto 20px

.detail-preview-img
  width 100%
  height auto
  border-radius 4px

.detail-desc
  font-size 15px
  color #333
  line-height 1.8
  margin-bottom 20px
  white-space pre-wrap

.detail-type
  font-size 13px
  color #999
  text-align center

.collection-empty
  flex 1
  display flex
  flex-direction column
  align-items center
  justify-content center
  color #999
  .iconfont
    font-size 60px
    margin-bottom 20px
    opacity 0.5
  p
    font-size 14px
</style>

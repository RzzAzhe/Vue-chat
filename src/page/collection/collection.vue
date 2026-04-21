<template>
  <div class="collection">
    <div class="collection-header">
      <h3>我的收藏</h3>
    </div>
    <div class="collection-list">
      <div class="collection-item" v-for="(item, index) in collections" :key="index" @click="openItem(item)">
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
    <div class="collection-empty" v-if="!collections || collections.length === 0">
      <i class="iconfont icon-collection"></i>
      <p>暂无收藏内容</p>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  computed: {
    ...mapState([
      'collections'
    ])
  },
  methods: {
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
      console.log('打开收藏项:', item)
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

.collection-list
  flex 1
  overflow-y auto

.collection-item
  display flex
  padding 15px
  background-color #fff
  border-bottom 1px solid #e5e5e5
  cursor pointer
  &:hover
    background-color #fafafa

.item-icon
  width 40px
  height 40px
  border-radius 4px
  display flex
  align-items center
  justify-content center
  margin-right 12px
  font-size 20px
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
  font-size 15px
  color #333
  line-height 1.4
  overflow hidden
  text-overflow ellipsis
  display -webkit-box
  -webkit-line-clamp 2
  -webkit-box-orient vertical

.item-desc
  font-size 13px
  color #999
  margin-top 4px
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.item-meta
  display flex
  align-items center
  margin-top 6px
  font-size 12px
  color #b2b2b2

.item-time
  margin-right 10px

.item-source
  overflow hidden
  text-overflow ellipsis
  white-space nowrap

.item-preview
  width 50px
  height 50px
  margin-left 10px
  flex-shrink 0

.preview-img
  width 100%
  height 100%
  object-fit cover
  border-radius 2px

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

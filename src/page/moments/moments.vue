<template>
  <div class="moments">
    <div class="header-bg">
      <div class="user-info">
        <span class="user-name">{{ user.name }}</span>
        <img :src="user.img" class="user-avatar">
      </div>
    </div>
    <div class="moments-list">
      <div class="moment-item" v-for="(moment, index) in moments" :key="index">
        <img :src="moment.avatar" class="moment-avatar">
        <div class="moment-content">
          <div class="moment-name">{{ moment.name }}</div>
          <div class="moment-text">{{ moment.content }}</div>
          <div class="moment-images" v-if="moment.images && moment.images.length > 0">
            <img :src="img" class="moment-image" v-for="(img, imgIndex) in moment.images" :key="imgIndex">
          </div>
          <div class="moment-time">
            <span>{{ formatTime(moment.time) }}</span>
            <span class="like-btn" @click="toggleLike(moment, index)">
              <i class="iconfont" :class="moment.isLiked ? 'icon-like' : 'icon-heart'"></i>
            </span>
          </div>
          <div class="moment-actions" v-if="moment.likes > 0 || moment.comments.length > 0">
            <div class="likes" v-if="moment.likes > 0">
              <i class="iconfont icon-heart"></i>
              <span>{{ moment.likes }}人觉得很赞</span>
            </div>
            <div class="comments" v-if="moment.comments.length > 0">
              <div class="comment-item" v-for="(comment, cIndex) in moment.comments" :key="cIndex">
                <span class="comment-name">{{ comment.name }}：</span>
                <span class="comment-text">{{ comment.content }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  computed: {
    ...mapState([
      'user',
      'moments'
    ])
  },
  methods: {
    formatTime(time) {
      const now = new Date()
      const diff = now - new Date(time)
      const minutes = Math.floor(diff / (1000 * 60))
      const hours = Math.floor(diff / (1000 * 60 * 60))
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      
      if (minutes < 1) return '刚刚'
      if (minutes < 60) return `${minutes}分钟前`
      if (hours < 24) return `${hours}小时前`
      if (days < 7) return `${days}天前`
      
      const date = new Date(time)
      return `${date.getMonth() + 1}月${date.getDate()}日`
    },
    toggleLike(moment, index) {
      this.$store.commit('toggleLike', index)
    }
  }
}
</script>

<style lang="stylus" scoped>
.moments
  width 100%
  height 100%
  background-color #f2f2f2
  overflow-y auto
  position relative

.header-bg
  width 100%
  height 250px
  background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
  background-size cover
  background-position center
  position relative

.user-info
  position absolute
  bottom 15px
  right 20px
  display flex
  align-items center

.user-name
  color #fff
  font-size 18px
  margin-right 20px
  text-shadow 1px 1px 2px rgba(0,0,0,0.5)

.user-avatar
  width 80px
  height 80px
  border 2px solid #fff
  border-radius 4px

.moments-list
  padding 10px 0

.moment-item
  display flex
  padding 15px 15px
  border-bottom 1px solid #e5e5e5

.moment-avatar
  width 40px
  height 40px
  border-radius 4px
  margin-right 10px

.moment-content
  flex 1
  min-width 0

.moment-name
  font-size 15px
  color #576b95
  font-weight 500
  margin-bottom 5px

.moment-text
  font-size 15px
  color #333
  line-height 1.6
  margin-bottom 8px

.moment-images
  display flex
  flex-wrap wrap
  gap 4px
  margin-bottom 8px

.moment-image
  width 80px
  height 80px
  object-fit cover
  border-radius 2px

.moment-time
  display flex
  justify-content space-between
  align-items center
  font-size 12px
  color #b2b2b2
  margin-top 5px

.like-btn
  cursor pointer
  color #b2b2b2
  font-size 14px
  &:hover
    color #576b95

.moment-actions
  background-color #f7f7f7
  border-radius 4px
  padding 5px 10px
  margin-top 5px

.likes
  display flex
  align-items center
  font-size 13px
  color #576b95
  margin-bottom 5px
  .iconfont
    margin-right 4px
    font-size 12px

.comments
  border-top 1px solid #e5e5e5
  padding-top 5px

.comment-item
  font-size 13px
  line-height 1.5
  margin 2px 0

.comment-name
  color #576b95
  font-weight 500

.comment-text
  color #333
</style>

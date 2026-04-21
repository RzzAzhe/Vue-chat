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
            <div class="action-wrapper">
              <div class="like-btn" @click="toggleActionMenu(index)">
                <i class="iconfont icon-dot"></i>
              </div>
              <div class="action-menu" v-if="showActionMenuIndex === index">
                <div class="action-item" @click="handleLike(moment, index)">
                  <i class="iconfont" :class="moment.isLiked ? 'icon-heart' : 'icon-like'"></i>
                  <span>{{ moment.isLiked ? '取消赞' : '赞' }}</span>
                </div>
                <div class="action-item" @click="showCommentInput(index)">
                  <i class="iconfont icon-comment"></i>
                  <span>评论</span>
                </div>
              </div>
            </div>
          </div>
          <div class="comment-input-wrapper" v-if="showCommentInputIndex === index">
            <input
              type="text"
              class="comment-input"
              :ref="'commentInput-' + index"
              v-model="commentText"
              placeholder="评论..."
              @keyup.enter="submitComment(moment, index)"
              @blur="hideCommentInputDelayed"
            >
            <button class="send-btn" @click="submitComment(moment, index)">发送</button>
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
import { mapState, mapActions } from 'vuex'
export default {
  data() {
    return {
      showActionMenuIndex: -1,
      showCommentInputIndex: -1,
      commentText: '',
      hideCommentTimer: null
    }
  },
  computed: {
    ...mapState([
      'user',
      'moments'
    ])
  },
  methods: {
    ...mapActions([
      'toggleLike'
    ]),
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
    toggleActionMenu(index) {
      if (this.showActionMenuIndex === index) {
        this.showActionMenuIndex = -1
      } else {
        this.showActionMenuIndex = index
      }
    },
    handleLike(moment, index) {
      this.$store.commit('toggleLike', index)
      this.showActionMenuIndex = -1
    },
    showCommentInput(index) {
      this.showActionMenuIndex = -1
      this.showCommentInputIndex = index
      this.commentText = ''
      this.$nextTick(() => {
        const input = this.$refs['commentInput-' + index]
        if (input) {
          input.focus()
        }
      })
    },
    hideCommentInputDelayed() {
      this.hideCommentTimer = setTimeout(() => {
        this.showCommentInputIndex = -1
        this.commentText = ''
      }, 200)
    },
    submitComment(moment, index) {
      if (this.hideCommentTimer) {
        clearTimeout(this.hideCommentTimer)
        this.hideCommentTimer = null
      }
      
      const text = this.commentText.trim()
      if (!text) {
        this.showCommentInputIndex = -1
        return
      }
      
      this.$store.commit('addComment', {
        momentIndex: index,
        comment: {
          name: this.user.name,
          content: text
        }
      })
      
      this.commentText = ''
      this.showCommentInputIndex = -1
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

.action-wrapper
  position relative
  display flex
  align-items center

.like-btn
  cursor pointer
  color #b2b2b2
  font-size 14px
  padding 4px 8px
  border-radius 4px
  &:hover
    color #576b95
    background-color #f0f0f0
  .iconfont
    font-size 16px

.action-menu
  position absolute
  right 0
  top 100%
  margin-top 4px
  background-color #4c4c4c
  border-radius 4px
  display flex
  padding 4px 8px
  z-index 10
  &::before
    content ''
    position absolute
    right 12px
    top -6px
    border-left 6px solid transparent
    border-right 6px solid transparent
    border-bottom 6px solid #4c4c4c

.action-item
  display flex
  align-items center
  padding 4px 12px
  cursor pointer
  color #fff
  font-size 13px
  &:hover
    background-color #5a5a5a
  .iconfont
    margin-right 6px
    font-size 14px

.comment-input-wrapper
  display flex
  align-items center
  margin-top 8px
  padding 8px
  background-color #f7f7f7
  border-radius 4px

.comment-input
  flex 1
  height 32px
  padding 0 10px
  border 1px solid #e5e5e5
  border-radius 4px
  font-size 14px
  outline none
  &:focus
    border-color #576b95

.send-btn
  height 32px
  padding 0 16px
  margin-left 8px
  background-color #576b95
  color #fff
  border none
  border-radius 4px
  font-size 14px
  cursor pointer
  &:hover
    background-color #4a5f85

.moment-actions
  background-color #f7f7f7
  border-radius 4px
  padding 5px 10px
  margin-top 8px

.likes
  display flex
  align-items center
  font-size 13px
  color #576b95
  margin-bottom 5px
  .iconfont
    margin-right 4px
    font-size 12px
    color #fa5151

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

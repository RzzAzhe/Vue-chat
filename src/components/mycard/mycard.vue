<!-- 最左边的选择框 -->
<template>
	<div class="mycard">
	    <header>
	    	<img :src="user.img" class="avatar">
	    </header>
	    <div class="navbar" @click="clearSearch">
	         <router-link to="/chat" class="icon iconfont icon-msg" title="消息"></router-link>
	         <router-link to="/friend" class="icon iconfont icon-friend" title="通讯录"></router-link>
	         <router-link to="/collection" class="icon iconfont icon-collection" title="收藏"></router-link>
	         <router-link to="/moments" class="icon moments-camera" title="朋友圈">
           <div class="camera-icon">
             <div class="camera-body">
               <div class="camera-lens"></div>
               <div class="camera-flash"></div>
             </div>
           </div>
         </router-link>
	    </div>
	    <footer @click="toggleMenu">
	        <i class="icon iconfont icon-more"></i>
	    </footer>
	    <div class="settings-menu" v-if="showSettingsMenu" @click.stop>
	        <div class="menu-item" @click="openSettings">
	            <i class="iconfont icon-settings"></i>
	            <span>设置</span>
	        </div>
	        <div class="menu-item" @click="openAbout">
	            <i class="iconfont icon-about"></i>
	            <span>关于</span>
	        </div>
	        <div class="menu-item" @click="openFeedback">
	            <i class="iconfont icon-feedback"></i>
	            <span>意见反馈</span>
	        </div>
	        <div class="menu-item" @click="logout">
	            <i class="iconfont icon-logout"></i>
	            <span>退出登录</span>
	        </div>
	    </div>
	    <div class="menu-overlay" v-if="showSettingsMenu" @click="closeMenu"></div>
	</div>
</template>

<script>
import { mapState } from 'vuex'
export default {
    computed: {
       ...mapState([
       	  'user',
       	  'showSettingsMenu'
       ])
    },
    methods: {
    	clearSearch() {
    		this.$store.dispatch('search', '')
    	},
    	toggleMenu() {
    		this.$store.dispatch('toggleSettingsMenu')
    	},
    	closeMenu() {
    		this.$store.dispatch('closeSettingsMenu')
    	},
    	openSettings() {
    		alert('设置功能开发中...')
    		this.closeMenu()
    	},
    	openAbout() {
    		alert('关于：Vue Chat v1.0\n一个仿照微信的聊天应用')
    		this.closeMenu()
    	},
    	openFeedback() {
    		alert('意见反馈功能开发中...')
    		this.closeMenu()
    	},
    	logout() {
    		if(confirm('确定要退出登录吗？')) {
    			alert('已退出登录')
    		}
    		this.closeMenu()
    	}
    }
}
</script>

<style lang="stylus" scoped>
@import '../../assets/fonts/iconfont.css'
.mycard
    position: relative
    width: 100%
    height: 100%
    .avatar
	    width: 36px
	    height: 36px
	    margin: 20px 12px 0 12px
	    border-radius: 2px
	    cursor: pointer
    .navbar
        width: 100%
        text-align: center
	    .icon
	        display: inline-block
	        font-size: 26px
	        margin-top: 20px
	        padding: 0 16px
	        box-sizing: border-box
	        color: rgb(173,174,175)
	        opacity: 0.8
	        cursor: pointer
	        &.active
	            color: rgb(0,220,65)
	        &:hover
	            opacity: 1
	    .icon-msg,.icon-more
	        font-size: 22px
	    .icon-msg
	        padding: 0 19px
	    .moments-camera
	        display inline-block
	        margin-top 20px
	        padding 0 16px
	        box-sizing border-box
	        cursor pointer
	        &.active
	          .camera-icon
	            border-color rgb(0,220,65)
	            .camera-body
	              background-color rgb(0,220,65)
	              .camera-lens
	                background-color rgb(0,220,65)
	                  &::before
	                    background-color #fff
	        &:hover
	          .camera-icon
	            opacity 1

.camera-icon
  width 32px
  height 32px
  border 2px solid rgb(173,174,175)
  border-radius 50%
  display flex
  align-items center
  justify-content center
  opacity 0.8
  transition all 0.2s

.camera-body
  width 18px
  height 14px
  background-color rgb(173,174,175)
  border-radius 2px
  position relative
  transition all 0.2s

.camera-lens
  width 8px
  height 8px
  background-color rgb(173,174,175)
  border-radius 50%
  position absolute
  top 50%
  left 50%
  transform translate(-50%, -50%)
  transition all 0.2s
  &::before
    content ''
    position absolute
    width 4px
    height 4px
    background-color #2b2c2f
    border-radius 50%
    top 50%
    left 50%
    transform translate(-50%, -50%)
    transition all 0.2s

.camera-flash
  width 4px
  height 4px
  background-color #2b2c2f
  position absolute
  top 2px
  right 2px
  border-radius 1px

	footer
	    position: absolute
	    bottom: 20px
	    width: 100%
	    text-align: center
	    cursor: pointer
	    .icon
	        font-size: 24px
	        color: rgb(173,174,175)
	        &:hover
	            color: rgb(0,220,65)

.settings-menu
    position: absolute
    bottom: 60px
    left: 70px
    background: #fff
    border-radius: 4px
    box-shadow: 0 2px 12px rgba(0,0,0,0.15)
    z-index: 100
    min-width: 150px
    &::before
        content: ''
        position: absolute
        left: -8px
        bottom: 15px
        width: 0
        height: 0
        border-top: 6px solid transparent
        border-bottom: 6px solid transparent
        border-right: 8px solid #fff

.menu-item
    display: flex
    align-items: center
    padding: 12px 16px
    cursor: pointer
    border-bottom: 1px solid #f0f0f0
    &:last-child
        border-bottom: none
    &:hover
        background: #f5f5f5
    .iconfont
        margin-right: 10px
        font-size: 16px
        color: #666
    span
        font-size: 14px
        color: #333

.menu-overlay
    position: fixed
    top: 0
    left: 0
    right: 0
    bottom: 0
    z-index: 99
</style>

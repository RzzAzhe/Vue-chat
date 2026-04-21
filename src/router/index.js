import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

const router = new Router({
  routes: [
    {
      path: '/chat',
      component: require('@/page/chat/chat.vue')
    },
    {
      path: '/friend',
      component: require('@/page/friend/friend.vue')
    },
    {
      path: '/collection',
      component: require('@/page/collection/collection.vue')
    },
    {
      path: '/moments',
      component: require('@/page/moments/moments.vue')
    }
  ],
  linkActiveClass: 'active'
})
router.push({ path: '/chat' });
export default router
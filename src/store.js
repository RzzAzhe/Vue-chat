import Vue from 'vue'
import Vuex from 'vuex'
import router from './router'
Vue.use(Vuex)

//获取当前时间
const now = new Date();
const state = {
	// 输入的搜索值
	searchText: '',
	// 当前登录用户
    user: {
    	name: 'ratel',
    	img: 'static/images/UserAvatar.jpg'
    },
    // 对话好友列表
    chatlist: [
        {
        	id: 1, 
        	user: {
        		name: '妈咪',
        		img: 'static/images/mother.jpg'
        	},
        	messages: [
                {
                	content: '么么哒，妈咪爱你',  //聊天内容
                	date: now  //时间
                },
                {
                	content: '按回车可以发送信息，还可以给我发送表情哟',
                	date: now
                }
        	],
            index: 1  // 当前在聊天列表中的位置,从1开始

        },
        {
        	id: 2,
        	user: {
        		name: 'father',
        		img: 'static/images/father.jpg'
        	},
        	messages: [
                {
                	content: 'Are you kidding me?',
                	date: now
                }
        	],
            index: 2
        },
        {
            id: 3,
            user: {
                name: '机器人',
                img: 'static/images/vue.jpg'
            },
            messages: [
                {
                    content: '我会跟你聊聊天的哟',
                    date: now
                }
            ],
            index: 3
        }
    ],
    // 好友列表
    friendlist: [
        {
            id: 0,
            wxid: "", //微信号
            initial: '新的朋友', //姓名首字母
            img: 'static/images/newfriend.jpg', //头像
            signature: "", //个性签名
            nickname: "新的朋友",  //昵称
            sex: 0,   //性别 1为男，0为女
            remark: "新的朋友",  //备注
            area: "",  //地区
        },
        {
            id: 1,
            wxid: "AmorAres-", //微信号
            initial: 'A', //姓名首字母
            img: 'static/images/小姨妈.jpg', //头像
            signature: "每天我就萌萌哒", //个性签名
            nickname: "Amor",  //昵称
            sex: 0,   //性别 1为男，0为女
            remark: "Amor",  //备注
            area: "浙江 宁波",  //地区
        },
        {  
            id: 2,
            wxid: "Big-fly",
            initial: 'B',
            img: 'static/images/大飞哥.jpg',
            signature: "你不知道的js", 
            nickname: "fly", 
            sex: 1,
            remark: "大飞哥",  
            area: "奥地利 布尔根兰",
        },
        {
            id: 3,
            wxid: "microzz",
            initial: 'D',
            img: 'static/images/microzz.jpg',
            signature: "学习让我快乐让我成长",
            nickname: "microzz",
            sex: 1,
            remark: "大佬",
            area: "江西 赣州",
        },
        {   
            id: 4,
            wxid: "hwn0366",
            initial: 'F',
            img: 'static/images/father.jpg',
            signature: "学习让我快乐让我成长",
            nickname: "丢",
            sex: 1,
            remark: "father",
            area: "江西 抚州",
        },
        {
            id: 5,
            wxid: "orange66",
            initial: 'J',
            img: 'static/images/orange.jpg',
            signature: "你可以笑的很阳光！",
            nickname: "orange",
            sex: 1,
            remark: "橘子",
            area: "江西 赣州",
        },
        {
            id: 6,
            wxid: "Seto_L",
            img: 'static/images/加菲猫.jpg',
            signature: "自强不息",
            nickname: "21",
            sex: 1,
            remark: "加菲",
            area: "北京 海淀",
        },
        {
            id: 7,
            wxid: "wxid_itjz73t1ajt722",
            initial: 'M',
            img: 'static/images/mother.jpg',
            signature: "开开心心就好",
            nickname: "娄娄",
            sex: 0,
            remark: "妈咪",
            area: "江西 抚州",
        },
        {
            id: 8,
            wxid: "hj960503",
            img: 'static/images/萌萌俊.jpg',
            signature: "原谅我有点蠢。。",
            nickname: "。。。。。",
            sex: 1,
            remark: "萌萌均",
            area: "江西 萍乡",
        }
        
    ],
    //emoji表情
    emojis: [
        { file: '100.gif', code: '/::)', title: '微笑',reg:/\/::\)/g },
        { file: '101.gif', code: '/::~', title: '伤心',reg:/\/::~/g },
        { file: '102.gif', code: '/::B', title: '美女',reg:/\/::B/g },
        { file: '103.gif', code: '/::|', title: '发呆',reg:/\/::\|/g },
        { file: '104.gif', code: '/:8-)', title: '墨镜',reg:/\/:8-\)/g },
        { file: '105.gif', code: '/::<', title: '哭',reg:/\/::</g },
        { file: '106.gif', code: '/::$', title: '羞',reg:/\/::\$/g },
        { file: '107.gif', code: '/::X', title: '哑',reg:/\/::X/g },
        { file: '108.gif', code: '/::Z', title: '睡',reg:/\/::Z/g },
        { file: '109.gif', code: '/::\'(', title: '哭',reg:/\/::'\(/g },
        { file: '110.gif', code: '/::-|', title: '囧',reg:/\/::-\|/g },
        { file: '111.gif', code: '/::@', title: '怒',reg:/\/::@/g },
        { file: '112.gif', code: '/::P', title: '调皮',reg:/\/::P/g },
        { file: '113.gif', code: '/::D', title: '笑',reg:/\/::D/g },
        { file: '114.gif', code: '/::O', title: '惊讶',reg:/\/::O/g },
        { file: '115.gif', code: '/::(', title: '难过',reg:/\/::\(/g },
        { file: '116.gif', code: '/::+', title: '酷',reg:/\/::\+/g },
        { file: '117.gif', code: '/:--b', title: '汗',reg:/\/:--b/g },
        { file: '118.gif', code: '/::Q', title: '抓狂',reg:/\/::Q/g },
        { file: '119.gif', code: '/::T', title: '吐',reg:/\/::T/g },
        { file: '120.gif', code: '/:,@P', title: '笑',reg:/\/:,@P/g },
        { file: '121.gif', code: '/:,@-D', title: '快乐',reg:/\/:,@-D/g },
        { file: '122.gif', code: '/::d', title: '奇',reg:/\/::d/g },
        { file: '123.gif', code: '/:,@o', title: '傲' ,reg:/\/:,@o/g},
        { file: '124.gif', code: '/::g', title: '饿',reg:/\/::g/g },
        { file: '125.gif', code: '/:|-)', title: '累' ,reg:/\/:\|-\)/g},
        { file: '126.gif', code: '/::!', title: '吓',reg:/\/::!/g },
        { file: '127.gif', code: '/::L', title: '汗',reg:/\/::L/g },
        { file: '128.gif', code: '/::>', title: '高兴',reg:/\/::>/g },
        { file: '129.gif', code: '/::,@', title: '闲',reg:/\/::,@/g },
        { file: '130.gif', code: '/:,@f', title: '努力',reg:/\/:,@f/g },
        { file: '131.gif', code: '/::-S', title: '骂',reg:/\/::-S/g },
        { file: '133.gif', code: '/:,@x', title: '秘密',reg:/\/:,@x/g },
        { file: '134.gif', code: '/:,@@', title: '乱',reg:/\/:,@@/g },
        { file: '135.gif', code: '/::8', title: '疯',reg:/\/::8/g },
        { file: '136.gif', code: '/:,@!', title: '哀',reg:/\/:,@!/g },
        { file: '137.gif', code: '/:!!!', title: '鬼',reg:/\/:!!!/g },
        { file: '138.gif', code: '/:xx', title: '打击',reg:/\/:xx/g },
        { file: '139.gif', code: '/:bye', title: 'bye',reg:/\/:bye/g },
        { file: '142.gif', code: '/:handclap', title: '鼓掌',reg:/\/:handclap/g },
        { file: '145.gif', code: '/:<@', title: '什么',reg:/\/:<@/g },
        { file: '147.gif', code: '/::-O', title: '累',reg:/\/::-O/g },
        { file: '153.gif', code: '/:@x', title: '吓',reg:/\/:@x/g },
        { file: '155.gif', code: '/:pd', title: '刀',reg:/\/:pd/g },
        { file: '156.gif', code: '/:<W>', title: '水果',reg:/\/:<W>/g },
        { file: '157.gif', code: '/:beer', title: '酒',reg:/\/:beer/g },
        { file: '158.gif', code: '/:basketb', title: '篮球',reg:/\/:basketb/g },
        { file: '159.gif', code: '/:oo', title: '乒乓',reg:/\/:oo/g },
        { file: '195.gif', code: '/:circle', title: '跳舞',reg:/\/:circle/g },
        { file: '160.gif', code: '/:coffee', title: '咖啡',reg:/\/:coffee/g }
     ],
    // 得知当前选择的是哪个对话
    selectId: 1,
    // 得知当前选择的是哪个好友
    selectFriendId: 0,
    // 朋友圈数据
    moments: [
        {
            id: 1,
            avatar: 'static/images/mother.jpg',
            name: '妈咪',
            content: '今天天气真好，出去晒晒太阳，心情都变好了！生活就是要这样，简简单单才是真。',
            images: [],
            time: new Date(now.getTime() - 1000 * 60 * 30),
            likes: 5,
            isLiked: false,
            comments: [
                { name: 'ratel', content: '说得对！' },
                { name: 'Amor', content: '羡慕你有这么好的心情~' }
            ]
        },
        {
            id: 2,
            avatar: 'static/images/vue.jpg',
            name: '机器人',
            content: '今天学习了Vue.js，框架真的很强大！分享一下今天的成果，继续加油！',
            images: ['static/images/vue.jpg'],
            time: new Date(now.getTime() - 1000 * 60 * 60 * 2),
            likes: 12,
            isLiked: true,
            comments: [
                { name: '大飞哥', content: '加油，一起学习！' },
                { name: '橘子', content: 'Vue确实很好用' }
            ]
        },
        {
            id: 3,
            avatar: 'static/images/小姨妈.jpg',
            name: 'Amor',
            content: '周末去爬山了，风景太美了！分享几张照片，大家有机会也可以去看看~',
            images: ['static/images/Guai.jpg', 'static/images/microzz.jpg', 'static/images/orange.jpg'],
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24),
            likes: 23,
            isLiked: false,
            comments: [
                { name: '妈咪', content: '风景不错！在哪？' },
                { name: 'Amor', content: '在黄山，下次一起去！' }
            ]
        },
        {
            id: 4,
            avatar: 'static/images/大飞哥.jpg',
            name: '大飞哥',
            content: '技术分享：深入理解JavaScript闭包。闭包是JavaScript中非常重要的概念，掌握它对于理解JS的作用域和变量生命周期至关重要。',
            images: [],
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 2),
            likes: 8,
            isLiked: true,
            comments: []
        }
    ],
    // 收藏数据
    collections: [
        {
            id: 1,
            type: 'text',
            title: 'JavaScript经典面试题汇总',
            description: '包含闭包、原型链、异步等核心知识点，面试必备！',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 2),
            source: '大飞哥'
        },
        {
            id: 2,
            type: 'image',
            title: '学习笔记截图',
            description: 'Vue.js生命周期钩子函数总结',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24),
            source: '机器人',
            preview: 'static/images/vue.jpg'
        },
        {
            id: 3,
            type: 'link',
            title: 'Vue.js 官方文档',
            description: '渐进式JavaScript框架，用于构建用户界面',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 3),
            source: '网页'
        },
        {
            id: 4,
            type: 'file',
            title: '项目需求文档.docx',
            description: '2024年度项目规划和需求说明',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 7),
            source: '工作群'
        },
        {
            id: 5,
            type: 'audio',
            title: '英语听力练习.mp3',
            description: 'VOA慢速英语听力材料',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 8),
            source: '学习群'
        },
        {
            id: 6,
            type: 'video',
            title: 'Vue.js入门教程.mp4',
            description: '从零基础到实战项目',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 9),
            source: '大飞哥'
        },
        {
            id: 7,
            type: 'location',
            title: '黄山风景区',
            description: '安徽省黄山市黄山区',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 10),
            source: 'Amor'
        },
        {
            id: 8,
            type: 'text',
            title: 'CSS Flexbox 布局指南',
            description: '全面解析Flex布局的各种属性和用法，包括容器属性和项目属性',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 1),
            source: '橘子'
        },
        {
            id: 9,
            type: 'image',
            title: '架构设计图',
            description: '微服务架构设计示意图',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 5),
            source: '大飞哥',
            preview: 'static/images/microzz.jpg'
        },
        {
            id: 10,
            type: 'link',
            title: 'GitHub 高级搜索技巧',
            description: '如何高效地在GitHub上搜索代码和项目',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 2),
            source: '技术博客'
        },
        {
            id: 11,
            type: 'file',
            title: 'API接口文档.pdf',
            description: 'RESTful API 设计规范和接口说明',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 5),
            source: '产品经理'
        },
        {
            id: 12,
            type: 'audio',
            title: 'podcast_tech_news.mp3',
            description: '最新科技资讯播客节目',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 6),
            source: '订阅频道'
        },
        {
            id: 13,
            type: 'video',
            title: 'React Hooks 详解.mp4',
            description: '深入理解 useState, useEffect 等常用 Hooks',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 11),
            source: '在线课程'
        },
        {
            id: 14,
            type: 'location',
            title: '北京故宫博物院',
            description: '北京市东城区景山前街4号',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 12),
            source: '旅行攻略'
        },
        {
            id: 15,
            type: 'text',
            title: 'Git 常用命令速查表',
            description: '收录了Git最常用的命令和操作场景，包括分支管理、远程仓库、回滚操作等',
            time: new Date(now.getTime() - 1000 * 60 * 30),
            source: '自己'
        },
        {
            id: 16,
            type: 'image',
            title: 'UI设计稿',
            description: '移动端首页设计稿预览',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 3),
            source: '设计师',
            preview: 'static/images/orange.jpg'
        },
        {
            id: 17,
            type: 'link',
            title: 'MDN Web 文档',
            description: 'Web开发技术权威参考文档',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 4),
            source: '书签'
        },
        {
            id: 18,
            type: 'file',
            title: '年终总结.pptx',
            description: '2024年度工作总结和2025年度计划',
            time: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 15),
            source: '自己'
        }
    ],
    // 设置菜单状态
    showSettingsMenu: false
}

const mutations = {
    // 从localStorage 中获取数据
    initData (state) {
            let data = localStorage.getItem('vue-chat');
            if (data) {
                state.chatlist = JSON.parse(data);
            }
    },
    // 获取搜索值
	search (state, value) {
       state.searchText = value
    },
    // 得知用户当前选择的是哪个对话。便于匹配对应的对话框
    selectSession (state, value) {
       state.selectId = value
    },
    // 得知用户当前选择的是哪个好友。
    selectFriend (state, value) {
       state.selectFriendId = value
    },
    // 发送信息
    sendMessage (state, msg){
        let result = state.chatlist.find(session => session.id === state.selectId);
         result.messages.push({
                content: msg.content,
                date: new Date(),
                self: true
        });
         if(result.user.name === '机器人'){
             setTimeout(() => {
                result.messages.push({
                    content: msg.reply,
                    date: new Date(),
                    self: false
                });
             },500)
         }
    },

    // 选择好友后，点击发送信息。判断在聊天列表中是否有该好友，有的话跳到该好友对话。没有的话
    // 添加该好友的对话 并置顶
    send (state) {
        let result = state.friendlist.find(friend => friend.id === state.selectFriendId)
        let msg = state.chatlist.find(msg => msg.user.name === result.remark)
        if( !msg ){
           state.selectId = 1
            for(let i = 0; i < state.chatlist.length; i++ ){
                state.chatlist[i].id++;
                state.chatlist[i].index++;
            }
            state.chatlist.unshift({
                id: 1,
                user: {
                    name: result.remark,
                    img:  result.img
                },
                messages: [
                    {
                        content: '已经置顶聊天，可以给我发信息啦！',
                        date: new Date()
                    }
                ],
                index: 1
            })
        }else {
            state.selectId = msg.index
            router.push({ path: '/chat'})
        }
    },
    // 切换朋友圈点赞状态
    toggleLike (state, index) {
        if (state.moments[index].isLiked) {
            state.moments[index].isLiked = false
            state.moments[index].likes--
        } else {
            state.moments[index].isLiked = true
            state.moments[index].likes++
        }
    },
    // 添加评论
    addComment (state, { momentIndex, comment }) {
        state.moments[momentIndex].comments.push(comment)
    },
    // 切换设置菜单显示状态
    toggleSettingsMenu (state) {
        state.showSettingsMenu = !state.showSettingsMenu
    },
    // 关闭设置菜单
    closeSettingsMenu (state) {
        state.showSettingsMenu = false
    }
}
const getters = {
    // 筛选出含有搜索值的聊天列表
    searchedChatlist (state) {
       let sessions = state.chatlist.filter(sessions => sessions.user.name.includes(state.searchText));
       return sessions
    },
    // 筛选出含有搜索值的好友列表
    searchedFriendlist (state) {
       let friends = state.friendlist.filter(friends => friends.remark.includes(state.searchText));
       return friends
    },
    // 通过当前选择是哪个对话匹配相应的对话
    selectedChat (state) {
       let session = state.chatlist.find(session => session.id === state.selectId);
       return session
    },
    // 通过当前选择是哪个好友匹配相应的好友
    selectedFriend (state) {
       let friend = state.friendlist.find(friend => friend.id === state.selectFriendId);
       return friend
    },
    messages (state) {
        let session = state.chatlist.find(session => session.id === state.selectId);
        return session.messages
    }
}

const actions = {
	search: ({ commit }, value) => {
        setTimeout(() => {
                commit('search', value)
        }, 100)
    },
    selectSession: ({ commit }, value) => commit('selectSession', value),
    selectFriend: ({ commit }, value) => commit('selectFriend', value),
    sendMessage: ({ commit }, msg) => commit('sendMessage', msg),
    send: ({ commit }) => commit('send'),
    initData: ({ commit }) => commit('initData'),
    toggleLike: ({ commit }, index) => commit('toggleLike', index),
    toggleSettingsMenu: ({ commit }) => commit('toggleSettingsMenu'),
    closeSettingsMenu: ({ commit }) => commit('closeSettingsMenu')
}
const store = new Vuex.Store({
  state,
  mutations,
  getters,
  actions
})

// 监听聊天列表的值， 发生变化就保存在localStorage中
store.watch(
    (state) => state.chatlist,
    (val) => {
        localStorage.setItem('vue-chat', JSON.stringify(val));
    },
    {
        deep: true
    }
)
export default store;

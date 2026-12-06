/* =====================================================================
 * 爱⑨之家 · 桌面版 配置中心 (config.js)   —— 英文名 lovebaka desktop
 * ─────────────────────────────────────────────────────────────────────
 * ★★★ 这是你最常改的文件 ★★★（你只需要改这里，别的文件不用动）
 *
 * 想做的事 → 改哪里
 *   · 给桌面加一个应用 / 改名字 / 改链接 → APPS 数组
 *   · 换桌面壁纸、改系统名、开关飘雪/开机动画 → DESKTOP
 *   · 改开始菜单分组 → STARTMENU
 *   · 改桌面右键菜单 → CTX_MENU
 *   · 改工具箱里的工具 → TOOLBOX_APPS
 *   · 加纪念日 → MEMORIAL_DAYS
 *   · 换随机音乐/图片 → MUSIC_LIB / KIRINO_IMG
 *
 * 应用类型 (type)：
 *   'iframe'  = 嵌入一个网页（不用跳转，在窗口里显示）
 *   'widget'  = 内置小组件（weather/calendar/role/music/image/about）
 *   'folder'  = 文件夹（打开后显示一堆工具/应用，可再点开）
 *   'tool'    = 内置小工具（calc/caesar/random/temp/guess/color）
 *
 * icon 填「图片路径」即可（放 images/ 里，如 "images/help.gif"）
 * ===================================================================== */

/* ------------------------------------------------------------------
 * 一、桌面整体设置 (DESKTOP)
 * ------------------------------------------------------------------ */
const DESKTOP = {
    osName:   "爱⑨之家·桌面版",      /* 系统名（开机画面 + 开始菜单顶部） */
    osSub:    "lovebaka desktop · 琪露诺粉丝站", /* 副标题 */
    enName:   "lovebaka desktop",    /* 英文名 */
    buildDate:"2025-07-14",          /* 建站日期（自动算建站天数） */
    author:   "驴德来",
    club:     "泼尼动漫社",
    qqgroup:  "896308557",
    bilibili: "https://space.bilibili.com/488255719",
    link3:    "https://link3.cc/wyppony",
    market:   "https://touhou.market/main/circles/806",
    mail:     "1921224716@qq.com",
    fandom:   "https://lovebaka.fandom.com/f",
    wallpaper:"images/wallpaper.jpg", /* 桌面壁纸（可换成你自己的图） */
    snow:     true,                   /* 桌面飘雪 */
    boot:     true,                   /* 开机引导动画 */
    aboutLogo:"images/logo.png",      /* 关于本站里的 logo */
    aboutImg: "images/baka-hand-puppet.jpg" /* 关于本站里的大图（琪露诺手偶） */
};

/* ------------------------------------------------------------------
 * 二、应用列表 (APPS)
 * 字段：id(唯一英文) / title(窗口标题) / icon(图片路径) /
 *       type(iframe|widget|folder|tool) / url / widget / folder / tool /
 *       width / height / onDesktop(是否放桌面) / single(是否只开一个窗口)
 * ------------------------------------------------------------------ */
const APPS = [

    /* ──────── 桌面图标（15个，按你要求的顺序） ──────── */
    { id:"about",      title:"关于本站",   icon:"images/help.gif",      type:"widget",  widget:"about",     width:480, height:520, onDesktop:true,  single:true },
    { id:"cirno-about",title:"关于琪露诺", icon:"images/help.gif",      type:"iframe",  url:"关于琪露诺.html",                          width:760, height:580, onDesktop:true },
    { id:"jiao",       title:"关于⑨教",   icon:"images/help.gif",      type:"iframe",  url:"9jiao.html",                              width:760, height:580, onDesktop:true },
    { id:"pony",       title:"关于pony社", icon:"images/help.gif",      type:"iframe",  url:"pony-anime-club.html",                    width:760, height:580, onDesktop:true },
    { id:"toolbox",    title:"工具箱",     icon:"images/documents.gif", type:"folder",  folder:"main",      width:560, height:460, onDesktop:true },
    { id:"gallery",    title:"画廊",       icon:"images/image.png",     type:"iframe",  url:"https://wyppony.github.io/touhouphotos/cirno.html", width:860, height:620, onDesktop:true },
    { id:"music2",     title:"音乐",       icon:"images/url.png",       type:"iframe",  url:"https://wyppony.github.io/touhoumusic/",  width:860, height:620, onDesktop:true },
    { id:"video",      title:"二创视频",   icon:"images/image.png",     type:"iframe",  url:"https://wyppony.github.io/touhouvideos/", width:860, height:620, onDesktop:true },
    { id:"rjcs",       title:"入教测试",   icon:"images/logoff.gif",    type:"iframe",  url:"rjcs.html",                              width:700, height:580, onDesktop:true },
    { id:"hcsq",       title:"抽幻存神签", icon:"images/run.gif",       type:"iframe",  url:"https://wyppony.github.io/touhouphotos/hcsq.html", width:760, height:600, onDesktop:true },
    { id:"download",   title:"东方下载器", icon:"images/documents.gif", type:"iframe",  url:"download.html",                          width:780, height:580, onDesktop:true },
    { id:"wiki",       title:"论坛与维基", icon:"images/url.png",       type:"iframe",  url:"https://lovebaka.fandom.com/f",           width:860, height:620, onDesktop:true },
    { id:"chat",       title:"聊天室",     icon:"images/run.gif",       type:"iframe",  url:"https://www3.cbox.ws/box/?boxid=3561656&boxtag=AtJ1aT", width:560, height:600, onDesktop:true, single:true },
    { id:"calc",       title:"琪露诺计算器",icon:"images/settings.gif", type:"iframe",  url:"cirno-calculator.html",                  width:720, height:560, onDesktop:true },
    { id:"fumo",       title:"fumo拆拆乐", icon:"images/run.gif",       type:"iframe",  url:"琪露诺旋转器/fumo小游戏.html",            width:780, height:620, onDesktop:true },

    /* ──────── 右键菜单里的小组件（不放桌面） ──────── */
    { id:"weather",  title:"天气预报",   icon:"images/settings.gif", type:"widget", widget:"weather",  width:440, height:540, onDesktop:false, single:true },
    { id:"calendar", title:"月历",       icon:"images/txt.gif",      type:"widget", widget:"calendar", width:480, height:620, onDesktop:false, single:true },
    { id:"role",     title:"每日东方角色",icon:"images/txt.gif",     type:"widget", widget:"role",     width:460, height:580, onDesktop:false, single:true },
    { id:"music",    title:"随机东方原曲",icon:"images/find.gif",    type:"widget", widget:"music",    width:420, height:380, onDesktop:false, single:true },
    { id:"image",    title:"随机琪露诺美图",icon:"images/image.png", type:"widget", widget:"image",    width:460, height:540, onDesktop:false, single:true },
    { id:"support",  title:"支持作者",   icon:"images/logoff.gif",   type:"iframe",  url:"支持作者.html",                           width:660, height:540, onDesktop:false },
    { id:"update",   title:"查看更新日志",icon:"images/windows-update.png", type:"iframe", url:"更新日志.html",                     width:780, height:620, onDesktop:false },

    /* ──────── 开始菜单页面（不占桌面） ──────── */
    { id:"ponyac",   title:"新pony社官网", icon:"images/url.png",    type:"iframe", url:"https://ponyac.neocities.org/",             width:860, height:620, onDesktop:false },
    { id:"voice",    title:"语音助手",    icon:"images/run.gif",     type:"iframe", url:"琪露诺语音助手/琪露诺语音助手.html",         width:720, height:580, onDesktop:false },
    { id:"studio",   title:"原画室",      icon:"images/image.png",   type:"iframe", url:"寒境少女绘幻想.html",                       width:780, height:600, onDesktop:false },
    { id:"quiz",     title:"东方认知测试", icon:"images/find.gif",   type:"iframe", url:"question.html",                            width:780, height:580, onDesktop:false },
    { id:"game",     title:"游戏室",      icon:"images/run.gif",     type:"iframe", url:"game.html",                                width:820, height:600, onDesktop:false },
    { id:"media",    title:"多媒体留存器", icon:"images/documents.gif", type:"iframe", url:"https://wyppony.github.io/touhouphotos/",width:860, height:620, onDesktop:false },
    { id:"oldtoolbox",title:"原工具箱",   icon:"images/settings.gif",type:"iframe", url:"tool-box.html",                            width:820, height:600, onDesktop:false },
    { id:"random",   title:"随机有趣的网页",icon:"images/shutdown.gif", type:"iframe", url:"随机有趣的网页.html",                    width:720, height:560, onDesktop:false },
    { id:"card",     title:"符卡查询器",  icon:"images/find.gif",    type:"iframe", url:"符卡查询器2.html",                          width:780, height:600, onDesktop:false },
    { id:"guess",    title:"猜东方角色",  icon:"images/find.gif",    type:"iframe", url:"猜东方角色.html",                          width:780, height:600, onDesktop:false },
    { id:"benming",  title:"东方角色本命测试", icon:"images/url.png",type:"iframe", url:"http://readalittle.net/sort/",              width:820, height:600, onDesktop:false },
    { id:"quiztp",   title:"东方原曲测试", icon:"images/find.gif",   type:"iframe", url:"https://quiz.touhou.page/",                 width:780, height:600, onDesktop:false },
    { id:"lily",     title:"莉莉云下载站", icon:"images/documents.gif", type:"iframe", url:"https://cloud.lilywhite.cc/",            width:860, height:620, onDesktop:false },
    { id:"nuomi",    title:"糯米洛洛",    icon:"images/url.png",     type:"iframe", url:"https://www.nuomill.com/",                  width:860, height:620, onDesktop:false },
    { id:"sysm",     title:"网站使用说明", icon:"images/help.gif",   type:"iframe", url:"sysm.html",                                width:740, height:580, onDesktop:false },
    { id:"bili",     title:"作者B站",     icon:"images/url.png",     type:"iframe", url:"https://space.bilibili.com/488255719",      width:880, height:620, onDesktop:false },
    { id:"link3",    title:"作者的Link3", icon:"images/url.png",     type:"iframe", url:"https://link3.cc/wyppony",                  width:780, height:580, onDesktop:false },
    { id:"market",   title:"叮铃铃东方市场", icon:"images/url.png",  type:"iframe", url:"https://touhou.market/main/circles/806",    width:840, height:600, onDesktop:false },

    /* ──────── 隐藏彩蛋（不显示在桌面/菜单，点任务栏时间触发） ──────── */
    { id:"clock",    title:"东方人物时钟", icon:"images/txt.gif",    type:"iframe", url:"东方人物时钟.html",                          width:720, height:560, onDesktop:false, hidden:true },

    /* ──────── 工具箱里的「独立应用」（folder 里打开） ──────── */
    { id:"tool-calc",   title:"简单计算器",     icon:"images/settings.gif", type:"tool", tool:"calc",   width:360, height:480, onDesktop:false },
    { id:"tool-caesar", title:"凯撒密码",       icon:"images/txt.gif",      type:"tool", tool:"caesar", width:420, height:460, onDesktop:false },
    { id:"tool-random", title:"随机数生成",     icon:"images/run.gif",      type:"tool", tool:"random", width:380, height:400, onDesktop:false },
    { id:"tool-temp",   title:"温度单位转换",   icon:"images/settings.gif", type:"tool", tool:"temp",   width:380, height:420, onDesktop:false },
    { id:"tool-guess",  title:"猜数字游戏",     icon:"images/run.gif",      type:"tool", tool:"guess",  width:400, height:440, onDesktop:false },
    { id:"tool-color",  title:"随机颜色代码",   icon:"images/image.png",    type:"tool", tool:"color",  width:380, height:400, onDesktop:false },
    { id:"rubbish", title:"废话文章生成器", icon:"images/txt.gif",    type:"iframe", url:"rubbish-article-maker.html", width:720, height:580, onDesktop:false },
    { id:"tpzwz",   title:"图片转文字2.0",  icon:"images/image.png",  type:"iframe", url:"tpzwz.html",                  width:720, height:580, onDesktop:false },
    { id:"szclq",   title:"数字处理器",     icon:"images/settings.gif",type:"iframe", url:"szclq.html",                 width:720, height:560, onDesktop:false },
    { id:"pixel",   title:"像素画制作器",   icon:"images/image.png",  type:"iframe", url:"像素画制作器.html",           width:840, height:620, onDesktop:false },
    { id:"radar",   title:"雷达图生成器",   icon:"images/find.gif",  type:"iframe", url:"radar-chart.html",           width:780, height:600, onDesktop:false },
    { id:"func",    title:"函数图像生成器", icon:"images/find.gif",  type:"iframe", url:"函数图像生成器.html",         width:840, height:620, onDesktop:false },
    { id:"uti",     title:"实用工具集",     icon:"images/settings.gif",type:"iframe", url:"实用工具集.html",             width:920, height:680, onDesktop:false }
];

/* ------------------------------------------------------------------
 * 三、工具箱文件夹内容 (TOOLBOX_APPS)
 * 打开桌面「工具箱」文件夹后，里面会列出这些应用，点哪个开哪个。
 * ------------------------------------------------------------------ */
const TOOLBOX_APPS = [
    "tool-calc", "tool-caesar", "tool-random", "tool-temp", "tool-guess", "tool-color",
    "rubbish", "tpzwz", "szclq", "pixel", "radar", "func", "uti"
];

/* ------------------------------------------------------------------
 * 四、桌面右键菜单 (CTX_MENU)
 * item: { label, app }   —— app 是 APPS 里的 id
 *        { sep: true }   —— 分隔线
 *        { label, custom:"refresh" } —— 特殊动作（刷新桌面）
 * ------------------------------------------------------------------ */
const CTX_MENU = [
    { label:"随机东方原曲",  app:"music" },
    { label:"随机琪露诺美图",app:"image" },
    { sep:true },
    { label:"天气预报",      app:"weather" },
    { label:"月历",          app:"calendar" },
    { label:"每日东方角色",  app:"role" },
    { sep:true },
    { label:"查看更新日志",  app:"update" },
    { label:"支持作者",      app:"support" },
    { sep:true },
    { label:"刷新桌面",      custom:"refresh" }
];

/* ------------------------------------------------------------------
 * 五、开始菜单分组 (STARTMENU) —— 按原网站导航顺序
 * apps 填 APPS 的 id；也可直接写 { label, icon, url } 自定义项
 * ------------------------------------------------------------------ */
const STARTMENU = [
    {
        title: "关于",
        apps:  ["about", "jiao", "pony", "ponyac", "cirno-about", "sysm"]
    },
    {
        title: "主站功能",
        apps:  ["calc", "fumo", "voice", "studio", "quiz", "game", "media", "oldtoolbox", "random", "card", "guess"]
    },
    {
        title: "测试 · 下载",
        apps:  ["benming", "quiztp", "lily", "nuomi", "download", "hcsq"]
    },
    {
        title: "友情链接 · 作者",
        apps:  ["bili", "link3", "market", "support", "wiki", "chat"]
    }
];

/* ------------------------------------------------------------------
 * 六、站点纪念日 (MEMORIAL_DAYS) —— 月历里标注
 * 结构：{ "月-日": { name:"名称", desc:"说明" } }
 * ------------------------------------------------------------------ */
const MEMORIAL_DAYS = {
    "7-14": { name: "🏠 建站纪念日", desc: "2025年7月14日建立本站" },
    "7-12": { name: "📜 V1.0预览版日", desc: "2025年7月12日制作预览版" },
    "9-9":  { name: "❄️ 琪露诺日", desc: "最强⑨的专属节日" },
    "1-1":  { name: "🎉 元旦", desc: "新年快乐！" },
    "12-9": { name: "🌨️ 冬日开站·冬例大祭", desc: "冬季东方同人祭（约）" }
};

/* ------------------------------------------------------------------
 * 七、随机东方原曲库 (MUSIC_LIB) —— 随机音乐小组件用
 * ------------------------------------------------------------------ */
const MUSIC_LIB = [
    { name: "露米娅-妖魔夜行", url: "https://wyppony.github.io/touhoumusic/%E5%A6%96%E9%AD%94%E5%A4%9C%E8%A1%8C.mp3" },
    { name: "红魔乡-Lunate Elf", url: "https://wyppony.github.io/touhoumusic/Lunate%20Elf.mp3" },
    { name: "琪露诺-活泼的纯情小姑娘", url: "https://wyppony.github.io/touhoumusic/%E6%B4%BB%E6%B3%BC%E7%9A%84%E7%BA%AF%E6%83%85%E5%B0%8F%E5%A7%91%E5%A8%98.mp3" },
    { name: "红魔乡-上海红茶馆", url: "https://wyppony.github.io/touhoumusic/%E4%B8%8A%E6%B5%B7%E7%BA%A2%E8%8C%B6%E9%A6%86.mp3" },
    { name: "蕾米莉亚-献给已逝王女的七重奏", url: "https://wyppony.github.io/touhoumusic/%E7%8C%AE%E7%BB%99%E5%B7%B2%E9%80%9D%E7%8E%8B%E5%A5%B3%E7%9A%84%E4%B8%83%E9%87%8D%E5%A5%8F.mp3" },
    { name: "红魔乡-魔法少女的百年祭", url: "https://wyppony.github.io/touhoumusic/%E9%AD%94%E6%B3%95%E5%B0%91%E5%A5%B3%E7%9A%84%E7%99%BE%E5%B9%B4%E7%A5%AD.mp3" },
    { name: "芙兰朵露-U.N.owen就是她吗", url: "https://wyppony.github.io/touhoumusic/U.N.owen%E5%B0%B1%E6%98%AF%E5%A5%B9%E5%90%97.mp3" },
    { name: "妖妖梦-远野幻想物语", url: "https://wyppony.github.io/touhoumusic/%E8%BF%9C%E9%87%8E%E5%B9%BB%E6%83%B3%E7%89%A9%E8%AF%AD.mp3" },
    { name: "西行寺幽幽子-幽雅地绽放吧，墨染的樱花", url: "https://wyppony.github.io/touhoumusic/%E5%B9%BD%E9%9B%85%E5%9C%B0%E7%BB%BD%E6%94%BE%E5%90%A7%EF%BC%8C%E5%A2%A8%E6%9F%93%E7%9A%84%E6%A8%B1%E8%8A%B1.mp3" },
    { name: "八云蓝-少女幻葬", url: "https://wyppony.github.io/touhoumusic/%E5%B0%91%E5%A5%B3%E5%B9%BB%E8%91%AC.mp3" },
    { name: "永夜抄-令人怀念的东方之血", url: "https://wyppony.github.io/touhoumusic/%E4%BB%A4%E4%BA%BA%E6%80%80%E5%BF%B5%E7%9A%84%E4%B8%9C%E6%96%B9%E4%B9%8B%E8%A1%80.mp3" },
    { name: "博丽灵梦-少女绮想曲", url: "https://wyppony.github.io/touhoumusic/%E5%B0%91%E5%A5%B3%E7%BB%AE%E6%83%B3%E6%9B%B2.mp3" },
    { name: "雾雨魔理沙-恋色Master spark", url: "https://wyppony.github.io/touhoumusic/%E6%81%8B%E8%89%B2Master%20spark.mp3" },
    { name: "铃仙-狂气之瞳", url: "https://wyppony.github.io/touhoumusic/%E7%8B%82%E6%B0%94%E4%B9%8B%E7%9E%B3.mp3" },
    { name: "八意永琳-千年幻想乡", url: "https://wyppony.github.io/touhoumusic/%E5%8D%83%E5%B9%B4%E5%B9%BB%E6%83%B3%E4%B9%A1.mp3" },
    { name: "蓬莱山辉夜-竹取飞翔", url: "https://wyppony.github.io/touhoumusic/%E7%AB%B9%E5%8F%96%E9%A3%9E%E7%BF%94.mp3" },
    { name: "萃梦想-砕月", url: "https://wyppony.github.io/touhoumusic/%E7%A0%95%E6%9C%88.mp3" },
    { name: "十六夜咲夜-花朵盛开之夜", url: "https://wyppony.github.io/touhoumusic/%E8%8A%B1%E6%9C%B5%E7%9B%9B%E5%BC%80%E4%B9%8B%E5%A4%9C.mp3" },
    { name: "风神录-厄神降临之路", url: "https://wyppony.github.io/touhoumusic/%E5%8E%84%E7%A5%9E%E9%99%8D%E4%B8%B4%E4%B9%8B%E8%B7%AF.mp3" },
    { name: "风神录-众神眷恋的幻想乡", url: "https://wyppony.github.io/touhoumusic/%E4%BC%97%E7%A5%9E%E7%9C%B7%E6%81%8B%E7%9A%84%E5%B9%BB%E6%83%B3%E4%B9%A1.mp3" },
    { name: "东风谷早苗-信仰只是为了虚幻之人", url: "https://wyppony.github.io/touhoumusic/%E4%BF%A1%E4%BB%B0%E5%8F%AA%E6%98%AF%E4%B8%BA%E4%BA%86%E8%99%9A%E5%B9%BB%E4%B9%8B%E4%BA%BA.mp3" },
    { name: "八坂神奈子-神圣庄严的古战场", url: "https://wyppony.github.io/touhoumusic/%E7%A5%9E%E5%9C%A3%E5%BA%84%E4%B8%A5%E7%9A%84%E5%8F%A4%E6%88%98%E5%9C%BA.mp3" },
    { name: "洩矢诹访子-土著神的信仰", url: "https://wyppony.github.io/touhoumusic/%E5%9C%9F%E8%91%97%E7%A5%9E%E7%9A%84%E4%BF%A1%E4%BB%B0.mp3" },
    { name: "地灵殿-昏暗的风穴", url: "https://wyppony.github.io/touhoumusic/%E6%98%8F%E6%9A%97%E7%9A%84%E9%A3%8E%E7%A9%B4.mp3" },
    { name: "古明地觉-少女觉~3rd eye", url: "https://wyppony.github.io/touhoumusic/%E5%B0%91%E5%A5%B3%E8%A7%89.mp3" },
    { name: "火焰猫燐-尸体旅行", url: "https://wyppony.github.io/touhoumusic/%E5%B0%B8%E4%BD%93%E6%97%85%E8%A1%8C.mp3" },
    { name: "灵乌路空-灵知的太阳信仰", url: "https://wyppony.github.io/touhoumusic/%E7%81%B5%E7%9F%A5%E7%9A%84%E5%A4%AA%E9%98%B3%E4%BF%A1%E4%BB%B0.mp3" },
    { name: "古明地恋-哈德曼的妖怪少女", url: "https://wyppony.github.io/touhoumusic/%E5%93%88%E5%BE%B7%E6%9B%BC%E7%9A%84%E5%A6%96%E6%80%AA%E5%B0%91%E5%A5%B3.mp3" },
    { name: "绯想天-东方绯想天", url: "https://wyppony.github.io/touhoumusic/%E4%B8%9C%E6%96%B9%E7%BB%AF%E6%83%B3%E5%A4%A9.mp3" },
    { name: "比那名居天子-有顶天变", url: "https://wyppony.github.io/touhoumusic/%E6%9C%89%E9%A1%B6%E5%A4%A9%E5%8F%98.mp3" },
    { name: "星莲船-春之港湾", url: "https://wyppony.github.io/touhoumusic/%E6%98%A5%E4%B9%8B%E6%B8%AF%E6%B9%BE.mp3" },
    { name: "圣白莲-感情的摩天楼", url: "https://wyppony.github.io/touhoumusic/%E6%84%9F%E6%83%85%E7%9A%84%E6%91%A9%E5%A4%A9%E6%A5%BC.mp3" },
    { name: "神灵庙-欲望加速", url: "https://wyppony.github.io/touhoumusic/%E6%AC%B2%E6%9C%9B%E5%8A%A0%E9%80%9F.mp3" },
    { name: "少名针妙丸-辉光之针的小人族", url: "https://wyppony.github.io/touhoumusic/%E8%BE%89%E5%85%89%E4%B9%8B%E9%92%88%E7%9A%84%E5%B0%8F%E4%BA%BA%E6%97%8F.mp3" },
    { name: "绀珠传-宇宙巫女现身", url: "https://wyppony.github.io/touhoumusic/%E5%AE%87%E5%AE%99%E5%B7%AB%E5%A5%B3%E7%8E%B0%E8%BA%AB.mp3" },
    { name: "清兰-兔已着陆", url: "https://wyppony.github.io/touhoumusic/%E5%85%94%E5%B7%B2%E7%9D%80%E9%99%86.mp3" },
    { name: "绀珠传-飞翔于宇宙的不可思议巫女", url: "https://wyppony.github.io/touhoumusic/%E9%A3%9E%E7%BF%94%E4%BA%8E%E5%AE%87%E5%AE%99%E7%9A%84%E4%B8%8D%E5%8F%AF%E6%80%9D%E8%AE%AE%E5%B7%AB%E5%A5%B3.mp3" },
    { name: "克劳恩皮丝-星条旗的小丑", url: "https://wyppony.github.io/touhoumusic/%E6%98%9F%E6%9D%A1%E6%97%97%E7%9A%84%E5%B0%8F%E4%B8%91.mp3" },
    { name: "纯狐-心之所在", url: "https://wyppony.github.io/touhoumusic/%E5%BF%83%E4%B9%8B%E6%89%80%E5%9C%A8.mp3" },
    { name: "爱塔妮缇拉尔瓦-仲夏的妖精梦", url: "https://wyppony.github.io/touhoumusic/%E7%9C%9F%E5%A4%8F%E7%9A%84%E5%A6%96%E7%B2%BE%E6%A2%A6.mp3" },
    { name: "天空璋-秘神摩多罗", url: "https://wyppony.github.io/touhoumusic/%E7%A7%98%E7%A5%9E%E6%91%A9%E5%A4%9A%E7%BD%97.mp3" },
    { name: "埴安神袿姬-寄世界于偶像", url: "https://wyppony.github.io/touhoumusic/%E5%AF%84%E4%B8%96%E7%95%8C%E4%BA%8E%E5%81%B6%E5%83%8F.mp3" },
    { name: "豪德寺三花-大吉猫咪", url: "https://wyppony.github.io/touhoumusic/%E5%A4%A7%E5%90%89%E7%8C%AB%E5%92%AA.mp3" },
    { name: "虹龙洞-日渐荒废的工业遗址", url: "https://wyppony.github.io/touhoumusic/%E6%97%A5%E6%B8%90%E8%8D%92%E5%BA%9F%E7%9A%84%E5%B7%A5%E4%B8%9A%E9%81%97%E5%9D%80.mp3" },
    { name: "天弓千亦-熙攘市场今何在", url: "https://wyppony.github.io/touhoumusic/%E7%86%99%E6%94%98%E5%B8%82%E5%9C%BA%E4%BB%8A%E4%BD%95%E5%9C%A8.mp3" },
    { name: "博丽灵梦-世界万物皆可爱", url: "https://wyppony.github.io/touhoumusic/%E4%B8%96%E7%95%8C%E4%B8%87%E7%89%A9%E7%9A%86%E5%8F%AF%E7%88%B1.mp3" },
    { name: "日白残无-越轨者们的无碍光", url: "https://wyppony.github.io/touhoumusic/%E8%B6%8A%E8%BD%A8%E8%80%85%E4%BB%AC%E7%9A%84%E6%97%A0%E7%A2%8D%E5%85%89.mp3" }
];

/* ------------------------------------------------------------------
 * 八、随机琪露诺图库 (KIRINO_IMG) —— 随机琪露诺图小组件用
 * ------------------------------------------------------------------ */
const KIRINO_IMG = [
    "https://wyppony.github.io/touhouphotos/A.png",
    "https://wyppony.github.io/touhouphotos/B.jpg",
    "https://wyppony.github.io/touhouphotos/E.jpg",
    "https://wyppony.github.io/touhouphotos/N.jpg",
    "https://wyppony.github.io/touhouphotos/O.jpg",
    "https://wyppony.github.io/touhouphotos/P.jpg",
    "https://wyppony.github.io/touhouphotos/R.jpg",
    "https://wyppony.github.io/touhouphotos/S.jpg",
    "https://wyppony.github.io/touhouphotos/U.jpg",
    "https://wyppony.github.io/touhouphotos/X.jpg",
    "https://wyppony.github.io/touhouphotos/Y.jpg",
    "https://wyppony.github.io/touhouphotos/Z.jpg",
    "https://wyppony.github.io/touhouphotos/1.jpg",
    "https://wyppony.github.io/touhouphotos/2.jpg",
    "https://wyppony.github.io/touhouphotos/3.jpg",
    "https://wyppony.github.io/touhouphotos/4.png",
    "https://wyppony.github.io/touhouphotos/6.jpg",
    "https://wyppony.github.io/touhouphotos/7.jpg",
    "https://wyppony.github.io/touhouphotos/8.jpg",
    "https://wyppony.github.io/touhouphotos/9.jpg",
    "https://wyppony.github.io/touhouphotos/10.jpg",
    "https://wyppony.github.io/touhouphotos/13.jpg",
    "https://wyppony.github.io/touhouphotos/14.jpg",
    "https://wyppony.github.io/touhouphotos/16.jpg",
    "https://wyppony.github.io/touhouphotos/18.jpg",
    "https://wyppony.github.io/touhouphotos/19.jpg",
    "https://wyppony.github.io/touhouphotos/20.jpg"
];

/* ------------------------------------------------------------------
 * 九、天气预报 (WEATHER) —— forecastDays 预报天数（连今天）
 * ------------------------------------------------------------------ */
const WEATHER_FORECAST_DAYS = 7;

/* 挂到全局，供各脚本使用 */
window.DESKTOP = DESKTOP;
window.APPS = APPS;
window.TOOLBOX_APPS = TOOLBOX_APPS;
window.CTX_MENU = CTX_MENU;
window.STARTMENU = STARTMENU;
window.MEMORIAL_DAYS = MEMORIAL_DAYS;
window.MUSIC_LIB = MUSIC_LIB;
window.KIRINO_IMG = KIRINO_IMG;
window.WEATHER_FORECAST_DAYS = WEATHER_FORECAST_DAYS;

# Sona Music — Galaxy S26 Ultra 音乐 App UI 概念设计

一套面向 Samsung Galaxy S26 Ultra 的可点击高保真音乐 App 原型。设计参考 Oto Music 的 Material 温度与本地曲库掌控感，同时吸收 Apple Music 的编辑式排版、留白、专辑驱动色彩与沉浸播放体验。

![Sona Music UI 总览](preview/overview.png)

## 目标设备：Samsung Galaxy S26 Ultra

- 设备画布采用 6.9 英寸 19.5:9 比例：外框 `408 × 863px`，屏幕有效区域 `390 × 845px`，贴近 S26 Ultra 的宽屏机身比例。
- 外观改为更利落的平直金属中框、较克制的大圆角、窄边框与居中挖孔前摄，移除 iPhone 灵动岛造型。
- 音量键与电源键统一放在机身右侧，底部使用 112px 宽的 One UI 风格手势条。
- 字体栈优先 `SamsungOne` / `Roboto`，在 Windows 上回退到 Segoe UI Variable；状态栏与页面边距按 390px 逻辑宽度重新适配。

## 立即体验

直接用 Chrome 或 Edge 打开 `index.html` 即可，无需安装依赖、无需启动服务。

```powershell
Start-Process .\index.html
```

原型支持以下直达参数，便于单独预览或评审：

- `index.html?screen=home`：沉浸式首页
- `index.html?screen=player`：Now Playing 播放器
- `index.html?screen=player&track=neon-0`：以 Neon Tide 曲目打开播放器，查看专辑色联动
- `index.html?screen=lyrics`：Live Lyrics 歌词
- `index.html?screen=library`：本地与云端曲库
- `index.html?screen=search`：探索与搜索
- `index.html?screen=album&album=neon`：以 Neon Tide 专辑打开详情页
- `index.html?screen=home&settings=1`：直接打开设置面板
- `index.html?theme=light`：以浅色主题启动

## 六个核心页面

| 编号 | 页面 | 设计重点 |
| --- | --- | --- |
| 01 | Home | 编辑式主视觉、每日推荐货架、最近播放、常驻迷你播放器 |
| 02 | Now Playing | 大封面、专辑动态光晕、Up Next 预告、玻璃质感控件、拇指区主操作 |
| 03 | Live Lyrics | 当前句放大提亮、中文翻译、逐行点击跳转、自动推进、3 秒沉浸隐藏 |
| 04 | Library | 本地与云端摘要、无损角标、专辑/艺人/歌曲/歌单分段切换 |
| 05 | Explore | 即时搜索、心情胶囊、六张彩色流派卡片、趋势榜 |
| 06 | Album Detail | 封面取色首屏、无损与 Dolby Atmos 标识、可播放曲目列表 |

额外包含一个可交互的底部设置面板：深浅主题、音质选择、无缝播放与自动播放开关。

## 可以交互什么

- 点击总览页任意手机或左侧导航，进入实时预览。
- 在实时预览中点击底部 Tab 切换 Home / Explore / Library / Settings。
- 点击迷你播放器进入播放器；播放/暂停、上一首、下一首、进度跳转、收藏、随机与循环均可操作。
- 播放时进度条与迷你播放器进度每秒同步推进；歌词页高亮句自动跟随，点击任意歌词可直接跳到对应时间。播放中 3 秒无操作后，歌词页底栏会收起并把空间让给歌词，显示更多上下文；轻触歌词区域恢复显示，暂停时保持常驻。
- 搜索框输入即筛选；点击心情胶囊或流派卡片会切换结果；点击歌曲、专辑结果可直接播放或进入详情。
- 曲库的 Albums / Artists / Songs / Playlists 分段可切换；点击专辑进入详情，曲目点击即播。
- 设置面板可切换深浅主题、音质、无缝播放与自动播放；右上角与左下角都可切换全局主题。
- 总览页中静态缩略屏与实时屏共享同一套模板和主题变量，切换主题后全部同步换肤。

## 预览图

- `preview/overview.png`：完整设计总览与设计语言
- `preview/focus-home-light.png`：浅色主题 Home 实时预览
- `preview/focus-player.png`：Now Playing
- `preview/focus-lyrics.png`：Live Lyrics
- `preview/focus-library.png`：Library
- `preview/focus-search.png`：Explore
- `preview/focus-album.png`：Velvet Hours 专辑详情
- `preview/focus-album-neon.png`：Neon Tide 专辑详情，展示封面驱动换色
- `preview/focus-settings.png`：播放与外观设置面板

## 文件结构

```text
.
├── index.html               # 展示页骨架、图标 sprite
├── src/
│   ├── styles.css           # 展示页、设备框、六个页面、双主题
│   └── app.js               # 数据、页面模板、播放状态与交互
├── assets/                  # 八张原创矢量专辑封面
├── preview/                 # 导出的验收截图
├── DESIGN.md                # 详细设计说明与设计令牌
└── README.md
```

## 设计关键词

`Galaxy S26 Ultra` · `Album-first color` · `Material warmth` · `Editorial restraint` · `Thumb-zone controls` · `Local but limitless`

本项目为原创概念设计。Oto Music 与 Apple Music 仅作为产品方向参考，Samsung Galaxy S26 Ultra 仅作为目标设备画布，未使用其商标、界面素材或受版权保护的专辑封面。

const RAW_ALBUMS = [
  {
    id: 'velvet', title: 'Velvet Hours', artist: 'Elara Vale', year: 2026, genre: 'Alt R&B', cover: 'assets/velvet-hours.svg', accent: '#ff6557',
    colors: ['#ff9a62', '#f0505e', '#631d65'],
    tracks: [
      ['Velvet Hours', 228, 'Elara Vale'], ['Slow Motion', 201, 'Elara Vale'], ['Honey on the Wire', 242, 'Elara Vale & June Park'],
      ['Midnight Bloom', 216, 'Elara Vale'], ['Hold the Light', 238, 'Elara Vale'], ['Afterglow', 256, 'Elara Vale']
    ]
  },
  {
    id: 'neon', title: 'Neon Tide', artist: 'North Arcadia', year: 2026, genre: 'Electronic', cover: 'assets/neon-tide.svg', accent: '#4edcff',
    colors: ['#39d9e7', '#3468ff', '#251366'],
    tracks: [
      ['Neon Tide', 232, 'North Arcadia'], ['Afterimage', 205, 'North Arcadia'], ['Ultra Violet', 218, 'North Arcadia'],
      ['Parallel Lines', 247, 'North Arcadia'], ['Low Orbit', 229, 'North Arcadia']
    ]
  },
  {
    id: 'slow', title: 'Slow Bloom', artist: 'Mila June', year: 2025, genre: 'Indie Pop', cover: 'assets/slow-bloom.svg', accent: '#e45b46',
    colors: ['#ffbd75', '#ed7555', '#9b4c48'],
    tracks: [
      ['Slow Bloom', 209, 'Mila June'], ['Peach Soda', 192, 'Mila June'], ['Sunday Polaroid', 226, 'Mila June'],
      ['Green Light', 214, 'Mila June'], ['Petal Theory', 238, 'Mila June']
    ]
  },
  {
    id: 'rain', title: 'After Rain', artist: 'Kaito Grey', year: 2026, genre: 'Ambient', cover: 'assets/after-rain.svg', accent: '#9d91ff',
    colors: ['#8792ff', '#5d47c7', '#19142d'],
    tracks: [
      ['After Rain', 251, 'Kaito Grey'], ['Glass Street', 236, 'Kaito Grey'], ['Petrichor', 274, 'Kaito Grey'],
      ['Blue Window', 222, 'Kaito Grey'], ['Quiet Thunder', 258, 'Kaito Grey']
    ]
  },
  {
    id: 'paper', title: 'Paper Moons', artist: 'The Still Hours', year: 2025, genre: 'Indie Rock', cover: 'assets/paper-moons.svg', accent: '#e8b35c',
    colors: ['#f0c472', '#b76e3d', '#2a211b'],
    tracks: [
      ['Paper Moons', 224, 'The Still Hours'], ['Motel Radio', 198, 'The Still Hours'], ['Analog Heart', 241, 'The Still Hours'],
      ['Static Valentine', 216, 'The Still Hours'], ['Last Bus Home', 253, 'The Still Hours']
    ]
  },
  {
    id: 'blue', title: 'Blue Static', artist: 'Vela', year: 2026, genre: 'Alt Pop', cover: 'assets/blue-static.svg', accent: '#5f96ff',
    colors: ['#5e9aff', '#2348e0', '#0d155b'],
    tracks: [
      ['Blue Static', 237, 'Vela'], ['Electric Fever', 212, 'Vela'], ['2AM Receiver', 229, 'Vela'],
      ['Hologram Love', 244, 'Vela'], ['Out of Range', 208, 'Vela']
    ]
  },
  {
    id: 'golden', title: 'Golden Hour', artist: 'Sora & Kin', year: 2025, genre: 'Jazzhop', cover: 'assets/golden-hour.svg', accent: '#ffc65c',
    colors: ['#ffd46a', '#e88845', '#26311d'],
    tracks: [
      ['Golden Hour', 213, 'Sora & Kin'], ['Palm Lines', 196, 'Sora & Kin'], ['Honey Tea', 222, 'Sora & Kin'],
      ['Slow Sunday', 231, 'Sora & Kin'], ['Sunroof', 205, 'Sora & Kin']
    ]
  },
  {
    id: 'soft', title: 'Soft Focus', artist: 'Aiko Lane', year: 2026, genre: 'Dream Pop', cover: 'assets/soft-focus.svg', accent: '#6fe0bf',
    colors: ['#87ebc8', '#2b8a8f', '#103035'],
    tracks: [
      ['Soft Focus', 245, 'Aiko Lane'], ['Cloud Letter', 219, 'Aiko Lane'], ['Pastel Weather', 233, 'Aiko Lane'],
      ['Close to Me', 207, 'Aiko Lane'], ['Half Awake', 252, 'Aiko Lane']
    ]
  }
];

const ALBUMS = RAW_ALBUMS.map(album => {
  const tracks = album.tracks.map((item, index) => ({
    id: album.id + '-' + index, title: item[0], duration: item[1], credit: item[2], artist: album.artist,
    album: album.title, albumId: album.id, cover: album.cover, accent: album.accent, colors: album.colors
  }));
  return { ...album, tracks, total: tracks.reduce((sum, track) => sum + track.duration, 0) };
});
const ALL_TRACKS = ALBUMS.flatMap(album => album.tracks);

const LYRICS = [
  { t: 0, en: 'Streetlights hum in amber tones', cn: '街灯在琥珀色里低吟' },
  { t: 8, en: 'Windows soften into gold', cn: '窗沿柔和成金色' },
  { t: 16, en: 'Your shadow dances on the stone', cn: '你的影子在石板上起舞' },
  { t: 25, en: 'We trade our worries for a song', cn: '我们把心事换成一首歌' },
  { t: 33, en: 'We let the evening take its time', cn: '我们任夜色慢慢流淌' },
  { t: 41, en: 'The city fades behind the blinds', cn: '城市在百叶窗后褪色' },
  { t: 49, en: 'Two glasses touched with lemon rind', cn: '两只酒杯轻碰，带着柠檬香' },
  { t: 57, en: 'A little spark we left behind', cn: '我们遗落的一点微光' },
  { t: 66, en: 'Stay with me in the velvet hours', cn: '在丝绒般的夜色里，与我停留' },
  { t: 75, en: 'Let the world go quiet now', cn: '让世界此刻安静下来' },
  { t: 84, en: 'Where every heartbeat slows', cn: '让每一次心跳都慢下来' },
  { t: 92, en: 'No need to speak, no need to move', cn: '不必开口，也不必移动' },
  { t: 101, en: 'We are painting gold on empty walls', cn: '我们在空白的墙上描摹金色' },
  { t: 110, en: 'With every breath the colors bloom', cn: '每一次呼吸都让色彩盛开' },
  { t: 119, en: 'And letting all the quiet glow', cn: '让所有寂静都发出微光' },
  { t: 129, en: 'Hold this moment, don\'t let go', cn: '留住此刻，别放开' },
  { t: 140, en: 'Morning waits beyond the door', cn: '清晨在门外静静等候' },
  { t: 150, en: 'But the night is still ours to keep', cn: '但夜色仍属于我们' },
  { t: 160, en: 'But we have never felt so sure', cn: '而我们从未如此笃定' },
  { t: 171, en: 'Every shadow turns to lace', cn: '每一道影子都化作蕾丝' },
  { t: 183, en: 'Stay with me in the velvet hours', cn: '在丝绒般的夜色里，与我停留' },
  { t: 194, en: 'Let the silence sing our name', cn: '让寂静唱出我们的名字' },
  { t: 205, en: 'Let the quiet glow', cn: '让寂静发出微光' },
  { t: 216, en: 'Until the last light fades away', cn: '直到最后一缕光隐去' }
];

const GENRES = [
  { name: 'R&B / Soul', sub: 'Smooth & slow', c1: '#ff8b5f', c2: '#bd3569', text: '#ffffff', query: 'Velvet', tilt: '24deg' },
  { name: 'Electronic', sub: 'Neon after dark', c1: '#36d7e5', c2: '#3558eb', text: '#ffffff', query: 'Neon', tilt: '-18deg' },
  { name: 'Indie Pop', sub: 'Sunlit melodies', c1: '#f7e7cf', c2: '#e9ac83', text: '#2c241f', query: 'Bloom', tilt: '18deg' },
  { name: 'Jazzhop', sub: 'Golden & mellow', c1: '#f1bc4e', c2: '#d46638', text: '#281b12', query: 'Golden', tilt: '-24deg' },
  { name: 'Ambient', sub: 'Space to breathe', c1: '#7066e8', c2: '#201b5a', text: '#ffffff', query: 'Rain', tilt: '28deg' },
  { name: 'Focus', sub: 'Soft & weightless', c1: '#67d5b1', c2: '#1b6c69', text: '#071f1c', query: 'Soft', tilt: '-12deg' }
];

const MOODS = [
  { label: 'For you', query: '' }, { label: 'Late night', query: 'Velvet' }, { label: 'Energetic', query: 'Neon' },
  { label: 'Mellow', query: 'Golden' }, { label: 'Focus', query: 'Soft' }, { label: 'Rainy', query: 'Rain' }
];

const META = {
  home: {
    index: '01', title: 'Home', h1: 'Home', h1em: 'for you.', cn: '沉浸式首页', glow: 'rgba(255, 101, 87, .2)',
    desc: '用一张强情绪编辑封面开启每次聆听，下方以轻量货架承接每日推荐与最近播放；内容像杂志目录一样好扫读。',
    tags: ['Editorial Hero', 'For You Shelf', 'Mini Player'], features: ['主视觉直接使用专辑色，建立“每张专辑都有自己的空气感”。', '货架卡片保持 150px 宽与 20px 圆角，第三张露出边缘暗示可滑动。', '迷你播放器与底部导航组合成悬浮 Dock，任何页面都能一键回到播放。'],
    palette: ['#0C0D13', '#171922', '#FF6557', '#FFB36A', '#8D7DFF'], paletteName: 'Ember on Ink', paletteCode: '4F2A / AA',
    rows: [['Hero ratio', '1.38 : 1'], ['Feed margin', '18 px'], ['Card radius', '20–28 px'], ['Dock height', '133 px']],
    meter: ['Visual hierarchy', 92, 'Strong'], tryTitle: 'Scroll the feed and tap the hero.', tryText: '在实时预览里向下滚动查看 Jump back in；点击主视觉封面会立即进入 Now Playing。'
  },
  player: {
    index: '02', title: 'Now Playing', h1: 'Now', h1em: 'Playing.', cn: '沉浸式播放器', glow: 'rgba(255, 101, 87, .22)',
    desc: '封面占据视觉中心，其余一切退到半透明玻璃之后。进度、喜欢、歌词与队列均落在拇指热区。',
    tags: ['Album-reactive Glow', 'Glass Controls', 'Up Next Preview', 'One-tap Lyrics'], features: ['同一张封面被放大并模糊成整屏环境光，光晕与控件强调色随专辑动态切换。', '播放键使用 67px 实体白圆与专辑色光环，和周围半透明控件形成明确主次。', '默认展示无损标识；曲目下方增加 Up next 预览，底部保留歌词、投放与队列入口。'],
    palette: ['#0B0910', '#32182F', '#FF6B5C', '#FFFFFF', '#8D7DFF'], paletteName: 'Velvet Dusk', paletteCode: 'NP-01',
    rows: [['Artwork', '344 × 344 px'], ['Primary action', '67 px circle'], ['Up next row', '46 px glass'], ['Progress height', '4 px']],
    meter: ['Thumb-zone comfort', 95, 'Excellent'], tryTitle: 'Press play, skip tracks, drag the timeline.', tryText: '点击播放键切换状态，点进度条任意位置跳转，点右上角爱心收藏，或切歌观察封面与背景联动。'
  },
  lyrics: {
    index: '03', title: 'Live Lyrics', h1: 'Live', h1em: 'Lyrics.', cn: '沉浸歌词', glow: 'rgba(141, 125, 255, .2)',
    desc: '歌词不是独立工具，而是播放器的第二种情绪视图。当前句放大提亮并附中文翻译，其余句子退成环境。',
    tags: ['Focus Typography', 'Bilingual Lines', 'Tap to Seek', 'Idle Immersion'], features: ['当前句使用 27px 粗体与暖色光晕，前后句逐级衰减并轻微虚化。', '只有当前句显示中文翻译，避免双语信息同时挤占注意力。', '每一行歌词都是可点击的时间点；播放中 3 秒无操作后底栏收起、歌词视口展开显示更多上下文，轻触歌词区恢复，暂停时保持常驻。'],
    palette: ['#0A0810', '#2B1638', '#FF7C69', '#FFFFFF', '#B5A8FF'], paletteName: 'After-hours Glow', paletteCode: 'LY-02',
    rows: [['Active line', '27 / 31 px'], ['Translation', '11.5 / 17 px'], ['Line rhythm', '15 px gap'], ['Edge fade', '28 px']],
    meter: ['Reading focus', 90, 'Calm'], tryTitle: 'Tap any lyric line to jump there.', tryText: '点击任意一句歌词即可跳转到对应时间；播放时等待 3 秒，底栏会自动收起并露出更多歌词，轻触歌词区可重新唤出，暂停时保持显示。'
  },
  library: {
    index: '04', title: 'Library', h1: 'Your', h1em: 'Library.', cn: '本地与云端曲库', glow: 'rgba(95, 224, 188, .17)',
    desc: '保留 Oto Music 对本地文件、无损与存储空间的掌控感，同时用更克制的编辑式网格组织专辑、艺人与歌曲。',
    tags: ['Local First', 'Lossless Tags', 'Smart Filters'], features: ['顶部摘要把专辑、歌曲与设备存储压缩到一张卡片，信息密度高但不喧闹。', '专辑网格采用 2 列 20px 圆角封面，无损标识只作为安静的角标出现。', 'Albums / Artists / Songs / Playlists 分段切换，不离开当前上下文。'],
    palette: ['#0C0D13', '#171922', '#5FE0BC', '#78B8FF', '#FF6557'], paletteName: 'Mint Archive', paletteCode: 'LB-03',
    rows: [['Grid', '2 columns'], ['Grid gutter', '12 / 16 px'], ['Artwork radius', '20 px'], ['Summary card', '21 px radius']],
    meter: ['Information density', 86, 'Balanced'], tryTitle: 'Switch tabs and open an album.', tryText: '在实时预览里切换 Albums / Artists / Songs / Playlists；点击任意专辑封面会进入 Album Detail。'
  },
  search: {
    index: '05', title: 'Explore', h1: 'Explore', h1em: 'the unknown.', cn: '探索与搜索', glow: 'rgba(141, 125, 255, .22)',
    desc: '空状态不是空白页，而是一组可以“逛”的情绪入口。搜索框、心情筛选、彩色流派卡片和趋势榜逐层展开。',
    tags: ['Mood Shortcuts', 'Genre Tiles', 'Live Filtering'], features: ['搜索框固定在首屏，输入即筛选歌曲、专辑与流派。', '六张流派卡片使用 74px 等高模块，颜色负责情绪、文字负责分类。', '趋势榜复用轻量行组件，点击即播，不打断探索节奏。'],
    palette: ['#0C0D13', '#171922', '#8D7DFF', '#FF6557', '#5FE0BC'], paletteName: 'Iris Playground', paletteCode: 'EX-05',
    rows: [['Search bar', '46 px height'], ['Tile grid', '2 × 3'], ['Tile height', '74 px'], ['Tile radius', '17 px']],
    meter: ['Discovery speed', 89, 'Fast'], tryTitle: 'Search, pick a mood, or open a genre.', tryText: '在搜索框输入 velvet、rain 或 golden 试试实时结果；点击心情胶囊或彩色流派卡片会直接切换结果。'
  },
  album: {
    index: '06', title: 'Album Detail', h1: 'Album', h1em: 'story.', cn: '专辑详情', glow: 'rgba(255, 101, 87, .2)',
    desc: '从封面取色铺满首屏，再自然过渡到内容区。封面、标题、无损/Dolby Atmos 标识与曲目列表构成清晰的故事线。',
    tags: ['Cover-driven Color', 'Lossless & Atmos', 'Inline Queue'], features: ['首屏 306px 使用模糊封面与大尺寸实体封面叠层，进入页面即有专辑身份。', '播放与随机播放固定为主次操作，下载和更多收纳为 44px 图标按钮。', '曲目行点击即播；当前曲目以整行浅色高亮与强调色编号标记。'],
    palette: ['#0C0D13', '#171922', '#FF6557', '#FFAE72', '#8D7DFF'], paletteName: 'Cover Extraction', paletteCode: 'AL-06',
    rows: [['Hero height', '306 px'], ['Cover', '202 × 202 px'], ['Action height', '44 px'], ['Track row', '52 px']],
    meter: ['Editorial impact', 94, 'Signature'], tryTitle: 'Play a track and change the album.', tryText: '点击任意曲目立即播放并进入播放器；回到 Library 打开另一张专辑，首屏颜色与封面会整体切换。'
  }
};

const SCREEN_ORDER = ['home', 'player', 'lyrics', 'library', 'search', 'album'];

const state = {
  theme: 'dark', view: 'showcase', screen: 'home', albumId: 'velvet', returnScreen: 'home', albumReturn: 'library',
  queue: ALBUMS[0].tracks.map(track => track.id), currentTrackId: ALBUMS[0].tracks[0].id, progress: 72,
  isPlaying: true, liked: { 'velvet-0': true }, shuffle: false, repeat: false,
  libraryTab: 'albums', query: '', mood: 'For you', settingsOpen: false, quality: 'Lossless', gapless: true, autoplay: true,
  lyricsControlsHidden: false
};

const LYRICS_IDLE_DELAY = 3000;
let lyricsIdleTimer = null;
let lyricsResizeObserver = null;

const byId = id => document.getElementById(id);
const esc = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;');
const ic = (name, cls = '') => `<svg class='icon ${cls}' aria-hidden='true'><use href='#i-${name}'></use></svg>`;
const formatTime = seconds => {
  const safe = Math.max(0, Math.floor(seconds || 0));
  return Math.floor(safe / 60) + ':' + String(safe % 60).padStart(2, '0');
};
const getTrack = id => ALL_TRACKS.find(track => track.id === id) || ALL_TRACKS[0];
const getAlbum = id => ALBUMS.find(album => album.id === id) || ALBUMS[0];
const currentTrack = () => getTrack(state.currentTrackId);
const currentAlbum = () => getAlbum(state.albumId);
const totalMinutes = album => Math.round(album.total / 60);

function statusBar() {
  const signal = `<svg viewBox='0 0 18 12' width='17' height='11' fill='currentColor'><rect x='0' y='8' width='3' height='4' rx='1'/><rect x='5' y='5.5' width='3' height='6.5' rx='1'/><rect x='10' y='3' width='3' height='9' rx='1'/><rect x='15' y='0' width='3' height='12' rx='1'/></svg>`;
  const wifi = `<svg viewBox='0 0 16 12' width='15' height='11' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round'><path d='M1.5 4.2a9.4 9.4 0 0 1 13 0'/><path d='M4.3 7a5.3 5.3 0 0 1 7.4 0'/><circle cx='8' cy='10' r='1.2' fill='currentColor' stroke='none'/></svg>`;
  const battery = `<svg viewBox='0 0 25 12' width='24' height='11'><rect x='.8' y='.8' width='20.4' height='10.4' rx='3' fill='none' stroke='currentColor' stroke-opacity='.5'/><rect x='2.8' y='2.8' width='15' height='6.4' rx='1.5' fill='currentColor'/><path d='M23 4v4' stroke='currentColor' stroke-width='1.5' stroke-linecap='round' opacity='.6'/></svg>`;
  return `<div class='status-bar'><span class='status-time'>9:41</span><div class='status-icons'>${signal}${wifi}${battery}</div></div>`;
}
const homeIndicator = () => `<div class='home-indicator'></div>`;
const frontCamera = () => `<div class='punch-hole' aria-hidden='true'></div>`;

function tabbar(active) {
  const tabs = [
    ['home', 'home', 'Home'], ['search', 'search', 'Explore'], ['library', 'library', 'Library'], ['settings', 'settings', 'Settings']
  ];
  return `<div class='tabbar'>${tabs.map(tab => `<button class='tab-item ${active === tab[0] ? 'is-active' : ''}' type='button' data-action='tab' data-tab='${tab[0]}'>${ic(tab[1])}<span>${tab[2]}</span></button>`).join('')}</div>`;
}

function miniProgressStyle(track) {
  const pct = Math.max(0, Math.min(100, state.progress / track.duration * 100));
  return `width:calc(${pct}% - ${(pct * .24).toFixed(2)}px);background:${track.accent}`;
}

function dock(active) {
  const track = currentTrack();
  return `<div class='dock'>
    <div class='mini-player' data-action='open-player'>
      <img class='mini-cover' src='${track.cover}' alt=''>
      <div class='mini-copy'><b>${track.title}</b><span>${track.artist} · ${track.album}</span></div>
      <div class='eq-bars ${state.isPlaying ? '' : 'is-paused'}'><i></i><i></i><i></i><i></i></div>
      <button class='mini-toggle' type='button' data-action='toggle-play' data-play-toggle aria-label='Play or pause'>${ic(state.isPlaying ? 'pause' : 'play')}</button>
      <span class='mini-progress' data-mini-progress style='${miniProgressStyle(track)}'></span>
    </div>
    ${tabbar(active)}
  </div>`;
}

function homeTemplate() {
  const hero = getTrack('velvet-0');
  const shelf = [
    ['velvet-0', 'Daily mix 01'], ['golden-0', 'Golden hour picks'], ['soft-0', 'Soft focus radio'], ['neon-0', 'Late night drive']
  ];
  const quick = ['neon-0', 'slow-0', 'rain-0', 'paper-0'];
  return `<div class='screen home-screen' data-screen='home'>
    ${statusBar()}${frontCamera()}
    <div class='screen-scroll home-scroll'>
      <div class='home-header'>
        <div class='profile'><div class='avatar'>Y</div><div><small>Good evening</small><b>Yuki</b></div></div>
        <div class='home-tools'><button class='icon-btn' type='button' data-action='toast' data-message='No new notifications' aria-label='Notifications'>${ic('bell')}</button><button class='icon-btn' type='button' data-action='tab' data-tab='search' aria-label='Search'>${ic('search')}</button></div>
      </div>
      <div class='home-title'><h1>Find your <em>frequency.</em></h1><span class='home-title-tag'>${ic('sparkles')}Picked daily</span></div>
      <div class='hero-card'>
        <div class='hero-card-copy'>
          <span class='hero-kicker'><i></i>Sona Sessions · 01</span>
          <h2>Velvet Hours</h2>
          <p>Warm soul for the quiet part of the night.</p>
        </div>
        <div class='hero-art-wrap'><img src='${hero.cover}' alt='Velvet Hours album cover'></div>
        <div class='hero-foot'><span class='hero-artist'><i></i>Elara Vale · 23 min</span><button class='play-orb' type='button' data-action='play-track' data-track='velvet-0' data-open='player' data-source='home' aria-label='Play Velvet Hours'>${ic('play')}</button></div>
      </div>
      <section class='content-section'>
        <div class='section-row'><h3>Made for you</h3><button type='button' data-action='tab' data-tab='library'>See all</button></div>
        <div class='shelf'>${shelf.map(item => {
          const track = getTrack(item[0]);
          return `<article class='shelf-card'>
            <div class='shelf-cover'><img src='${track.cover}' alt='${track.title} cover'><button class='shelf-play' type='button' data-action='play-track' data-track='${track.id}' data-open='player' data-source='home' aria-label='Play ${track.title}'>${ic('play')}</button></div>
            <b>${track.title}</b><span>${item[1]} · ${Math.round(track.duration / 60) + 2} songs</span>
          </article>`;
        }).join('')}</div>
      </section>
      <section class='content-section'>
        <div class='section-row'><h3>Jump back in</h3><button type='button' data-action='tab' data-tab='library'>Library</button></div>
        <div class='quick-grid'>${quick.map(id => {
          const track = getTrack(id);
          return `<button class='quick-tile' type='button' data-action='play-track' data-track='${track.id}' data-open='player' data-source='home'><img src='${track.cover}' alt=''><div><b>${track.title}</b><span>${track.artist}</span></div></button>`;
        }).join('')}</div>
      </section>
    </div>
    ${dock('home')}${homeIndicator()}
  </div>`;
}

function libraryContent() {
  if (state.libraryTab === 'artists') {
    return `<div class='trending-list'>${ALBUMS.slice(0, 6).map(album => `<button class='result-card' type='button' data-action='open-album' data-album='${album.id}'><img src='${album.cover}' alt='' style='border-radius:50%'><div class='result-copy'><b>${album.artist}</b><span>${album.genre} · ${album.tracks.length + 12} songs</span></div><span class='result-type'>Artist</span></button>`).join('')}</div>`;
  }
  if (state.libraryTab === 'songs') {
    return `<div class='trending-list'>${ALL_TRACKS.slice(0, 10).map(track => `<button class='result-card' type='button' data-action='play-track' data-track='${track.id}' data-open='player' data-queue-album='${track.albumId}'><img src='${track.cover}' alt=''><div class='result-copy'><b>${track.title}</b><span>${track.artist} · ${track.album}</span></div><span class='result-duration'>${formatTime(track.duration)}</span></button>`).join('')}</div>`;
  }
  if (state.libraryTab === 'playlists') {
    const mixes = [['Late Night R&B', 'velvet-0', '24 songs'], ['Electric Daydreams', 'neon-0', '18 songs'], ['Soft Morning', 'soft-0', '32 songs'], ['Windows Down', 'golden-0', '21 songs']];
    return `<div class='trending-list'>${mixes.map(mix => {
      const track = getTrack(mix[1]);
      return `<button class='result-card' type='button' data-action='play-track' data-track='${track.id}' data-open='player' data-source='library'><img src='${track.cover}' alt=''><div class='result-copy'><b>${mix[0]}</b><span>${mix[2]} · Made by Sona</span></div><span class='result-type'>Mix</span></button>`;
    }).join('')}</div>`;
  }
  return `<div class='album-grid'>${ALBUMS.slice(0, 6).map(album => `<button class='album-card' type='button' data-action='open-album' data-album='${album.id}'>
    <div class='album-art'><img src='${album.cover}' alt='${album.title} cover'><span class='album-art-note'>${ic('headphones')}${album.id === 'velvet' || album.id === 'neon' || album.id === 'blue' ? 'DOLBY ATMOS' : 'LOSSLESS'}</span></div>
    <div class='album-meta'><div><h4>${album.title}</h4><p>${album.artist} · ${album.year}</p></div><span class='lossless-tag'>${album.id === 'velvet' ? 'Hi-Res' : 'FLAC'}</span></div>
  </button>`).join('')}</div>`;
}

function libraryTemplate() {
  const tabs = [['albums', 'Albums'], ['artists', 'Artists'], ['songs', 'Songs'], ['playlists', 'Playlists']];
  return `<div class='screen library-screen' data-screen='library'>
    ${statusBar()}${frontCamera()}
    <div class='screen-scroll library-scroll'>
      <div class='screen-topline'><div><small>Your collection</small><h1>Your <em>Library.</em></h1></div><div class='topline-actions'><button class='icon-btn' type='button' data-action='tab' data-tab='search' aria-label='Search library'>${ic('search')}</button><button class='icon-btn' type='button' data-action='toast' data-message='Sorted by recently added' aria-label='Sort library'>${ic('sort')}</button></div></div>
      <div class='library-summary'>
        <div class='summary-head'><span>${ic('headphones')}On this device + cloud</span><span class='local-pill'>Synced</span></div>
        <div class='summary-stats'><div><b>128</b><span>Albums</span></div><div><b>1,842</b><span>Songs</span></div><div><b>46</b><span>Playlists</span></div></div>
        <div class='storage-row'><div class='storage-track'><i></i></div><span>46.2 GB of 256 GB</span></div>
      </div>
      <div class='segmented'>${tabs.map(tab => `<button class='${state.libraryTab === tab[0] ? 'is-active' : ''}' type='button' data-action='library-tab' data-tab='${tab[0]}'>${tab[1]}</button>`).join('')}</div>
      <div class='filter-row'><button class='filter-chip is-active' type='button' data-action='toast' data-message='Showing recently added' data-chip>${ic('clock')}Recently added</button><button class='filter-chip' type='button' data-action='toast' data-message='Lossless filter enabled' data-chip>${ic('wave')}Lossless</button><button class='filter-chip' type='button' data-action='toast' data-message='Downloaded music only' data-chip>${ic('download')}Downloaded</button></div>
      <div id='library-content'>${libraryContent()}</div>
    </div>
    ${dock('library')}${homeIndicator()}
  </div>`;
}

function getSearchResults(query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const results = [];
  ALL_TRACKS.forEach(track => {
    if ((track.title + ' ' + track.artist + ' ' + track.album + ' ' + track.credit).toLowerCase().includes(needle)) results.push({ type: 'Song', track });
  });
  ALBUMS.forEach(album => {
    if ((album.title + ' ' + album.artist + ' ' + album.genre).toLowerCase().includes(needle)) results.push({ type: 'Album', album });
  });
  GENRES.forEach(genre => {
    if ((genre.name + ' ' + genre.sub).toLowerCase().includes(needle)) results.push({ type: 'Mood', genre });
  });
  return results.slice(0, 7);
}

function searchDynamic() {
  const query = state.query.trim();
  if (!query) {
    const trending = ['blue-0', 'velvet-1', 'golden-0'];
    return `<div class='browse-head'><h3>Browse all</h3><span>Pick a feeling</span></div>
      <div class='browse-grid'>${GENRES.map(genre => `<button class='genre-tile' type='button' data-action='genre' data-query='${genre.query}' style='--c1:${genre.c1};--c2:${genre.c2};--tile-text:${genre.text};--tilt:${genre.tilt}'>${ic('arrow-up-right')}<b>${genre.name}</b><span>${genre.sub}</span></button>`).join('')}</div>
      <div class='browse-head'><h3>Trending now</h3><span>Updated today</span></div>
      <div class='trending-list'>${trending.map((id, index) => {
        const track = getTrack(id);
        return `<button class='trending-row' type='button' data-action='play-track' data-track='${track.id}' data-open='player' data-queue-album='${track.albumId}' data-source='search'><span class='trending-rank'>0${index + 1}</span><img src='${track.cover}' alt=''><div class='trending-copy'><b>${track.title}</b><span>${track.artist} · ${track.album}</span></div><span class='trending-play'>${ic('play')}</span></button>`;
      }).join('')}</div>`;
  }
  const results = getSearchResults(query);
  if (!results.length) {
    return `<div class='empty-results'>${ic('search')}<b>No matches yet</b><p>Try velvet, neon, golden, rain or an artist name.</p></div>`;
  }
  return `<div class='browse-head'><h3>Results</h3><span>${results.length} found</span></div>
    <div class='trending-list'>${results.map(result => {
      if (result.type === 'Song') {
        const track = result.track;
        return `<button class='result-card' type='button' data-action='play-track' data-track='${track.id}' data-open='player' data-queue-album='${track.albumId}' data-source='search'><img src='${track.cover}' alt=''><div class='result-copy'><b>${track.title}</b><span>${track.artist} · ${track.album}</span></div><span class='result-duration'>${formatTime(track.duration)}</span></button>`;
      }
      if (result.type === 'Album') {
        const album = result.album;
        return `<button class='result-card' type='button' data-action='open-album' data-album='${album.id}' data-album-from='search'><img src='${album.cover}' alt=''><div class='result-copy'><b>${album.title}</b><span>${album.artist} · ${album.year}</span></div><span class='result-type'>Album</span></button>`;
      }
      return `<button class='result-card' type='button' data-action='genre' data-query='${result.genre.query}'><span class='result-type'>Mood</span><div class='result-copy'><b>${result.genre.name}</b><span>${result.genre.sub}</span></div>${ic('arrow-up-right')}</button>`;
    }).join('')}</div>`;
}

function searchTemplate() {
  return `<div class='screen search-screen' data-screen='search'>
    ${statusBar()}${frontCamera()}
    <div class='screen-scroll search-scroll'>
      <div class='search-top'><div><small>Explore</small><h1>Find something <em>new.</em></h1></div><div class='search-avatar'>Y</div></div>
      <div class='search-bar'>${ic('search')}<input id='search-input' type='search' autocomplete='off' placeholder='Artists, songs, moods...' value='${esc(state.query)}' aria-label='Search music'>${state.query ? `<button class='search-clear' type='button' data-action='clear-search' aria-label='Clear search'>${ic('x')}</button>` : ''}</div>
      <div class='mood-row'>${MOODS.map(mood => `<button class='mood-chip ${state.mood === mood.label ? 'is-active' : ''}' type='button' data-action='mood' data-query='${mood.query}' data-mood='${mood.label}'>${mood.label}</button>`).join('')}</div>
      <div id='search-dynamic'>${searchDynamic()}</div>
    </div>
    ${dock('search')}${homeIndicator()}
  </div>`;
}

function playerTemplate() {
  const track = currentTrack();
  const pct = Math.max(0, Math.min(100, state.progress / track.duration * 100));
  const queueIndex = Math.max(0, state.queue.indexOf(track.id));
  const nextTrack = getTrack(state.queue[(queueIndex + 1) % Math.max(1, state.queue.length)] || track.id);
  const accent = track.accent || '#ff6557';
  return `<div class='screen np-screen is-dark-chrome' data-screen='player' style='--accent:${accent}'>
    ${statusBar()}${frontCamera()}
    <div class='np-atmosphere'><img class='np-bg' src='${track.cover}' alt=''><div class='np-shade'></div></div>
    <div class='np-content'>
      <div class='np-top'>
        <button class='np-glass' type='button' data-action='player-back' aria-label='Close player'>${ic('chevron-down')}</button>
        <div class='np-kicker'><small>Playing from album</small><b>${track.album}</b></div>
        <button class='np-glass' type='button' data-action='toast' data-message='Track options' aria-label='More options'>${ic('more')}</button>
      </div>
      <div class='np-art-shell' style='--cover:url(${track.cover})'><div class='np-art'><img src='${track.cover}' alt='${track.title} cover'><span class='np-art-note'>${ic('headphones')}LOSSLESS · 24-BIT</span></div></div>
      <div class='np-info'>
        <div><h1>${track.title}</h1><p>${track.artist} · ${track.album}</p></div>
        <button class='np-heart ${state.liked[track.id] ? 'is-liked' : ''}' type='button' data-action='like' aria-label='Like track'>${ic('heart')}</button>
      </div>
      <div class='np-progress'>
        <div class='progress-track' data-action='seek' data-duration='${track.duration}' role='slider' aria-label='Playback position' aria-valuemin='0' aria-valuemax='${track.duration}' aria-valuenow='${Math.floor(state.progress)}'>
          <div class='progress-fill' data-progress-fill style='width:${pct}%'></div><div class='progress-thumb' data-progress-thumb style='left:${pct}%'></div>
        </div>
        <div class='progress-times'><span data-time-current>${formatTime(state.progress)}</span><span data-time-remaining>-${formatTime(track.duration - state.progress)}</span></div>
      </div>
      <div class='np-controls'>
        <button class='np-ctrl ${state.shuffle ? 'is-on' : ''}' type='button' data-action='toggle-shuffle' aria-label='Shuffle'>${ic('shuffle')}</button>
        <button class='np-ctrl np-skip' type='button' data-action='prev' aria-label='Previous track'>${ic('prev')}</button>
        <button class='np-play' type='button' data-action='toggle-play' data-play-toggle aria-label='Play or pause'>${ic(state.isPlaying ? 'pause' : 'play', state.isPlaying ? 'use-pause' : 'use-play')}</button>
        <button class='np-ctrl np-skip' type='button' data-action='next' aria-label='Next track'>${ic('next')}</button>
        <button class='np-ctrl ${state.repeat ? 'is-on' : ''}' type='button' data-action='toggle-repeat' aria-label='Repeat'>${ic('repeat')}</button>
      </div>
      <button class='np-upnext' type='button' data-action='next' aria-label='Play next track'>
        <span class='np-upnext-label'>Up next</span>
        <img src='${nextTrack.cover}' alt=''>
        <span class='np-upnext-copy'><b>${nextTrack.title}</b><span>${nextTrack.artist}</span></span>
        <span class='np-upnext-icon'>${ic('queue')}</span>
      </button>
      <div class='np-bottom'>
        <button class='np-pill' type='button' data-action='open-lyrics'>${ic('lyrics')}Lyrics</button>
        <button class='np-glass' type='button' data-action='toast' data-message='Output: Living Room speaker' aria-label='Output devices'>${ic('cast')}</button>
        <button class='np-glass' type='button' data-action='toast' data-message='Up next: ${nextTrack.title} · ${nextTrack.artist}' aria-label='Play queue'>${ic('queue')}</button>
        <button class='np-glass' type='button' data-action='toast' data-message='Share link copied' aria-label='More options'>${ic('more')}</button>
      </div>
    </div>
    ${homeIndicator()}
  </div>`;
}

function lyricIndexFor(progress) {
  let index = 0;
  LYRICS.forEach((line, lineIndex) => { if (progress >= line.t) index = lineIndex; });
  return index;
}

function lyricsTemplate(staticMode = false) {
  const track = currentTrack();
  const pct = Math.max(0, Math.min(100, state.progress / track.duration * 100));
  const active = lyricIndexFor(state.progress);
  const hideControls = !staticMode && state.view === 'focus' && state.screen === 'lyrics' && state.lyricsControlsHidden;
  const hiddenAttrs = hideControls ? ' aria-hidden=\'true\' inert' : '';
  return `<div class='screen lyrics-screen is-dark-chrome' data-screen='lyrics' style='--accent:${track.accent}'>
    ${statusBar()}${frontCamera()}
    <div class='np-atmosphere'><img class='np-bg' src='${track.cover}' alt=''><div class='np-shade'></div></div>
    <div class='lyrics-content'>
      <div class='lyrics-top'>
        <button class='np-glass' type='button' data-action='lyrics-back' aria-label='Back to player'>${ic('chevron-down')}</button>
        <div class='lyrics-mini'><img src='${track.cover}' alt=''><div><b>${track.title}</b><span>${track.artist} · ${track.album}</span></div></div>
        <span class='lyrics-badge'><i></i>Live</span>
      </div>
      <div class='lyrics-stage'>
        <div class='lyrics-list'>${LYRICS.map((line, index) => `<button class='lyric-line ${index < active ? 'is-past' : ''} ${index === active ? 'is-active' : ''} ${index === active + 1 ? 'is-next' : ''}' type='button' data-action='seek-lyric' data-time='${line.t}' data-line='${index}' data-cn='${line.cn}'><span>${line.en}</span></button>`).join('')}</div>
      </div>
      <div class='lyrics-bottom${hideControls ? ' is-idle-hidden' : ''}'${hiddenAttrs}>
        <div class='lyrics-bottom-inner'>
          <div class='lyrics-bottom-content'>
            <div class='lyrics-progress'><i data-progress-fill style='width:${pct}%'></i></div>
            <div class='lyrics-controls-row'>
              <button class='lyrics-mini-btn' type='button' data-action='prev' aria-label='Previous track'>${ic('prev')}</button>
              <button class='lyrics-play' type='button' data-action='toggle-play' data-play-toggle aria-label='Play or pause'>${ic(state.isPlaying ? 'pause' : 'play', state.isPlaying ? 'use-pause' : 'use-play')}</button>
              <button class='lyrics-mini-btn' type='button' data-action='next' aria-label='Next track'>${ic('next')}</button>
            </div>
            <div class='lyrics-times'><span data-time-current>${formatTime(state.progress)}</span><span data-time-remaining>-${formatTime(track.duration - state.progress)}</span></div>
            <div class='lyrics-source'>Synced lyrics · Sona Lyric Engine</div>
          </div>
        </div>
      </div>
    </div>
    ${homeIndicator()}
  </div>`;
}

function albumTemplate() {
  const album = currentAlbum();
  const activeAlbum = currentTrack().albumId === album.id;
  return `<div class='screen album-screen' data-screen='album' style='--accent:${album.accent}'>
    ${statusBar()}${frontCamera()}
    <div class='screen-scroll album-scroll'>
      <div class='album-hero' style='background:linear-gradient(155deg,${album.colors[0]},${album.colors[1]} 48%,${album.colors[2]})'>
        <img class='album-hero-bg' src='${album.cover}' alt=''>
        <div class='album-nav'><button class='album-glass' type='button' data-action='album-back' aria-label='Back'>${ic('chevron-left')}</button><button class='album-glass' type='button' data-action='toast' data-message='Album options' aria-label='More options'>${ic('more')}</button></div>
        <div class='album-cover'><img src='${album.cover}' alt='${album.title} cover'></div>
      </div>
      <div class='album-info'>
        <div class='album-title-row'><div><h1>${album.title}</h1><p class='album-artist'>${album.artist}</p></div><button class='icon-btn album-more' type='button' data-action='toast' data-message='Added to your library' aria-label='More'>${ic('more')}</button></div>
        <div class='album-meta-line'><span>${album.genre}</span><i></i><span>${album.year}</span><i></i><span>${album.tracks.length} songs</span><i></i><span>${totalMinutes(album)} min</span></div>
        <div class='album-badges'><span>${ic('wave')}Lossless</span><span>${ic('headphones')}Dolby Atmos</span><span>${album.id === 'velvet' ? 'Hi-Res 24/96' : 'CD Quality'}</span></div>
        <div class='album-actions'><button class='btn-play' type='button' data-action='play-album' data-album='${album.id}' data-index='0'>${ic('play')}Play</button><button class='btn-ghost' type='button' data-action='shuffle-album' data-album='${album.id}' aria-label='Shuffle album'>${ic('shuffle')}</button><button class='btn-ghost' type='button' data-action='toast' data-message='Album saved for offline listening' aria-label='Download album'>${ic('download')}</button><button class='btn-ghost' type='button' data-action='toast' data-message='Share link copied' aria-label='Share album'>${ic('more')}</button></div>
      </div>
      <div class='tracklist'>${album.tracks.map((track, index) => {
        const active = activeAlbum && state.currentTrackId === track.id;
        return `<button class='track-row ${active ? 'is-current' : ''}' type='button' data-action='play-track' data-track='${track.id}' data-open='player' data-queue-album='${album.id}' data-source='album'>
          <span class='track-num'>${active ? '▶' : String(index + 1).padStart(2, '0')}</span>
          <div class='track-copy'><b>${track.title}</b><span>${track.credit} · ${album.genre}</span></div>
          <span class='track-duration'>${formatTime(track.duration)}</span><span class='track-more'>${ic('more')}</span>
        </button>`;
      }).join('')}</div>
    </div>
    <div class='album-dock'><div class='mini-player' data-action='open-player'><img class='mini-cover' src='${currentTrack().cover}' alt=''><div class='mini-copy'><b>${currentTrack().title}</b><span>${currentTrack().artist} · ${currentTrack().album}</span></div><div class='eq-bars ${state.isPlaying ? '' : 'is-paused'}'><i></i><i></i><i></i><i></i></div><button class='mini-toggle' type='button' data-action='toggle-play' data-play-toggle aria-label='Play or pause'>${ic(state.isPlaying ? 'pause' : 'play')}</button><span class='mini-progress' data-mini-progress style='${miniProgressStyle(currentTrack())}'></span></div></div>
    ${homeIndicator()}
  </div>`;
}

function syncLyricsPosition(root = document) {
  if (!root) return;
  root.querySelectorAll('.lyrics-stage').forEach(stage => {
    const list = stage.querySelector('.lyrics-list');
    const active = list ? list.querySelector('.lyric-line.is-active') : null;
    if (!list || !active) return;
    const activeCenter = active.offsetTop + active.offsetHeight / 2;
    const targetCenter = stage.clientHeight * 0.42;
    const minShift = Math.min(0, stage.clientHeight - list.offsetHeight);
    const shift = Math.max(minShift, Math.min(0, targetCenter - activeCenter));
    list.style.setProperty('--lyrics-shift', shift.toFixed(1) + 'px');
  });
}

function settingsSheetTemplate() {
  return `<div class='settings-backdrop' data-action='close-settings'></div>
    <div class='settings-sheet' role='dialog' aria-label='Playback settings'>
      <div class='sheet-handle'></div>
      <div class='sheet-head'><div><small>Personalize</small><h3>Playback &amp; appearance</h3></div><button class='sheet-close' type='button' data-action='close-settings' aria-label='Close settings'>${ic('x')}</button></div>
      <span class='sheet-label'>Appearance</span>
      <div class='theme-cards'>
        <button class='theme-choice ${state.theme === 'dark' ? 'is-selected' : ''}' type='button' data-action='set-theme' data-theme='dark'><div class='theme-preview dark'><i></i></div><b>Dark studio</b><small>Album glow on deep ink</small></button>
        <button class='theme-choice ${state.theme === 'light' ? 'is-selected' : ''}' type='button' data-action='set-theme' data-theme='light'><div class='theme-preview light'><i></i></div><b>Soft daylight</b><small>Warm paper and crisp type</small></button>
      </div>
      <span class='sheet-label'>Wi-Fi &amp; downloaded audio</span>
      <div class='quality-row'>${['Standard', 'High', 'Lossless'].map(level => `<button class='${state.quality === level ? 'is-active' : ''}' type='button' data-action='set-quality' data-quality='${level}'>${level}</button>`).join('')}</div>
      <div class='setting-row'><div><b>Gapless playback</b><small>Keep live albums and mixes seamless</small></div><button class='switch ${state.gapless ? 'is-on' : ''}' type='button' data-action='toggle-gapless' aria-label='Toggle gapless playback'><i></i></button></div>
      <div class='setting-row'><div><b>Autoplay similar music</b><small>Keep the queue going when an album ends</small></div><button class='switch ${state.autoplay ? 'is-on' : ''}' type='button' data-action='toggle-autoplay' aria-label='Toggle autoplay'><i></i></button></div>
    </div>`;
}

function renderPhone(screen, staticMode = false) {
  let html;
  if (screen === 'home') html = homeTemplate();
  else if (screen === 'player') html = playerTemplate();
  else if (screen === 'lyrics') html = lyricsTemplate(staticMode);
  else if (screen === 'library') html = libraryTemplate();
  else if (screen === 'search') html = searchTemplate();
  else html = albumTemplate();
  if (!staticMode && state.settingsOpen) {
    const closeAt = html.lastIndexOf('</div>');
    html = html.slice(0, closeAt) + settingsSheetTemplate() + '</div>';
  }
  return html;
}

function phoneCardTemplate(screen) {
  const meta = META[screen];
  const sentence = meta.desc.split('。')[0] + '。';
  return `<article class='phone-card' data-screen='${screen}' style='--card-glow:${meta.glow}' tabindex='0' role='button' aria-label='Open ${meta.title} prototype'>
    <div class='phone-card-head'><span class='phone-card-index'>${meta.index}</span><div class='phone-card-title'><h3>${meta.title}</h3><p>${meta.cn}</p></div><span class='preview-button' aria-hidden='true'>${ic('arrow-up-right')}</span></div>
    <div class='phone-shell'>${renderPhone(screen, true)}</div>
    <div class='phone-card-caption'><p>${sentence}</p><span>${meta.index} / 06</span></div>
  </article>`;
}

function renderShowcase() {
  const grid = byId('phone-grid');
  grid.innerHTML = SCREEN_ORDER.map(phoneCardTemplate).join('');
  syncLyricsPosition(grid);
}

function focusNotesTemplate(meta) {
  return `<div class='focus-index'><span>${meta.index}</span><i></i><span>Screen</span></div>
    <h1>${meta.h1}<em>${meta.h1em}</em></h1>
    <p class='focus-cn'>${meta.cn}</p>
    <p class='focus-desc'>${meta.desc}</p>
    <div class='tag-list'>${meta.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
    <p class='focus-section-label'>Key decisions</p>
    <ul class='feature-list'>${meta.features.map(feature => `<li>${feature}</li>`).join('')}</ul>`;
}

function focusSpecsTemplate(meta) {
  return `<div class='spec-card'><small>Palette</small><h3>${meta.paletteName}</h3><div class='spec-colors'>${meta.palette.map(color => `<span style='background:${color}'></span>`).join('')}<code>${meta.paletteCode}</code></div></div>
    <div class='spec-card'><small>Layout tokens</small><h3>Measurements that keep the rhythm</h3><div class='spec-rows'>${meta.rows.map(row => `<div class='spec-row'><span>${row[0]}</span><b>${row[1]}</b></div>`).join('')}</div></div>
    <div class='spec-card'><small>Quality check</small><h3>${meta.meter[0]} · ${meta.meter[2]}</h3><div class='spec-meter'><i style='width:${meta.meter[1]}%'></i></div><div class='spec-rows'><div class='spec-row'><span>Touch target</span><b>≥ 44 px</b></div><div class='spec-row'><span>Text contrast</span><b>AA or better</b></div><div class='spec-row'><span>Reduced motion</span><b>Supported</b></div></div></div>
    <div class='spec-card'><small>Try it</small><h3>${meta.tryTitle}</h3><p>${meta.tryText}</p></div>`;
}

let toastTimer = null;

function showToast(message) {
  const node = byId('toast');
  if (!node || !message) return;
  node.textContent = message;
  node.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('is-visible'), 1900);
}

function applyTheme(theme) {
  state.theme = theme;
  document.body.dataset.theme = theme;
  const label = byId('theme-label');
  if (label) label.textContent = theme === 'dark' ? 'Dark studio' : 'Soft daylight';
  const iconName = theme === 'dark' ? 'sun' : 'moon';
  ['theme-toggle', 'top-theme-button'].forEach(id => {
    const use = byId(id) ? byId(id).querySelector('use') : null;
    if (use) use.setAttribute('href', '#i-' + iconName);
  });
  if (state.view === 'focus' && state.settingsOpen) renderFocusPhone();
}

function toggleTheme() {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  document.body.classList.add('theme-transition');
  setTimeout(() => document.body.classList.remove('theme-transition'), 450);
  applyTheme(next);
  showToast(next === 'dark' ? 'Dark studio applied' : 'Soft daylight applied');
}

function syncNav() {
  const route = state.view === 'showcase' ? 'showcase' : state.screen;
  document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('is-active', item.dataset.route === route));
  const breadcrumb = byId('breadcrumb-current');
  if (breadcrumb) breadcrumb.textContent = state.view === 'showcase' ? 'Showcase' : META[state.screen].title;
}

function setView(view) {
  state.view = view;
  if (view !== 'focus') leaveLyricsIdleMode();
  document.body.dataset.view = view;
  byId('showcase-view').hidden = view !== 'showcase';
  byId('focus-view').hidden = view !== 'focus';
  syncNav();
}

function isLyricsIdleContext() {
  return state.view === 'focus' && state.screen === 'lyrics';
}

function clearLyricsIdleTimer() {
  clearTimeout(lyricsIdleTimer);
  lyricsIdleTimer = null;
}

function leaveLyricsIdleMode() {
  clearLyricsIdleTimer();
  state.lyricsControlsHidden = false;
  disconnectLyricsObserver();
}

function disconnectLyricsObserver() {
  if (!lyricsResizeObserver) return;
  lyricsResizeObserver.disconnect();
  lyricsResizeObserver = null;
}

function observeLyricsStage() {
  disconnectLyricsObserver();
  if (!isLyricsIdleContext() || !window.ResizeObserver) return;
  const stage = document.querySelector('#focus-phone .lyrics-stage');
  if (!stage) return;
  lyricsResizeObserver = new ResizeObserver(() => syncLyricsPosition(byId('focus-phone')));
  lyricsResizeObserver.observe(stage);
}

function syncLyricsControlsVisibility() {
  const panel = document.querySelector('#focus-phone .lyrics-bottom');
  if (!panel) return;
  const hidden = isLyricsIdleContext() && state.lyricsControlsHidden;
  panel.classList.toggle('is-idle-hidden', hidden);
  if (hidden) {
    panel.setAttribute('aria-hidden', 'true');
    panel.setAttribute('inert', '');
    if (panel.contains(document.activeElement)) document.activeElement.blur();
  } else {
    panel.removeAttribute('aria-hidden');
    panel.removeAttribute('inert');
  }
}

function scheduleLyricsControlsIdle() {
  clearLyricsIdleTimer();
  if (!isLyricsIdleContext() || !state.isPlaying) return;
  lyricsIdleTimer = setTimeout(() => {
    lyricsIdleTimer = null;
    if (!isLyricsIdleContext() || !state.isPlaying) return;
    state.lyricsControlsHidden = true;
    syncLyricsControlsVisibility();
  }, LYRICS_IDLE_DELAY);
}

function showLyricsControls(schedule = true) {
  state.lyricsControlsHidden = false;
  clearLyricsIdleTimer();
  syncLyricsControlsVisibility();
  if (schedule) scheduleLyricsControlsIdle();
}

function renderFocusPhone() {
  const shell = byId('focus-phone');
  if (shell) shell.innerHTML = renderPhone(state.screen, false);
  if (!isLyricsIdleContext()) {
    disconnectLyricsObserver();
    return;
  }
  syncLyricsControlsVisibility();
  syncLyricsPosition(shell);
  observeLyricsStage();
}

function renderFocus() {
  const meta = META[state.screen];
  byId('focus-notes').innerHTML = focusNotesTemplate(meta);
  byId('focus-specs').innerHTML = focusSpecsTemplate(meta);
  byId('focus-title-small').textContent = meta.title;
  clearLyricsIdleTimer();
  state.lyricsControlsHidden = false;
  renderFocusPhone();
  syncNav();
  if (state.screen === 'lyrics') scheduleLyricsControlsIdle();
}

function openShowcase() {
  state.settingsOpen = false;
  setView('showcase');
  window.scrollTo(0, 0);
}

function openScreen(screen, options = {}) {
  if (!META[screen]) return;
  const previous = state.screen;
  if (screen === 'player' && previous !== 'player' && previous !== 'lyrics' && state.view === 'focus') {
    state.returnScreen = previous;
  }
  if (screen === 'album' && previous !== 'album' && state.view === 'focus') {
    state.albumReturn = previous === 'search' ? 'search' : previous === 'library' ? 'library' : state.albumReturn;
  }
  state.settingsOpen = false;
  state.screen = screen;
  setView('focus');
  renderFocus();
  window.scrollTo(0, 0);
}

function openAlbum(albumId, from) {
  state.albumId = getAlbum(albumId).id;
  state.albumReturn = from || (state.screen === 'search' ? 'search' : 'library');
  openScreen('album');
}

function updatePlayIcons() {
  const shell = byId('focus-phone');
  if (!shell) return;
  shell.querySelectorAll('[data-play-toggle]').forEach(button => {
    const big = button.classList.contains('np-play') || button.classList.contains('lyrics-play');
    button.innerHTML = ic(state.isPlaying ? 'pause' : 'play', big ? (state.isPlaying ? 'use-pause' : 'use-play') : '');
  });
  shell.querySelectorAll('.eq-bars').forEach(bars => bars.classList.toggle('is-paused', !state.isPlaying));
}

function togglePlay() {
  state.isPlaying = !state.isPlaying;
  updatePlayIcons();
  if (!isLyricsIdleContext()) return;
  showLyricsControls(state.isPlaying);
}

function syncProgressUI() {
  const track = currentTrack();
  const pct = Math.max(0, Math.min(100, state.progress / track.duration * 100));
  document.querySelectorAll('#focus-phone [data-progress-fill]').forEach(fill => { fill.style.width = pct + '%'; });
  document.querySelectorAll('#focus-phone [data-progress-thumb]').forEach(thumb => { thumb.style.left = pct + '%'; });
  document.querySelectorAll('#focus-phone [data-mini-progress]').forEach(bar => { bar.style.width = `calc(${pct}% - ${(pct * .24).toFixed(2)}px)`; });
  document.querySelectorAll('#focus-phone [data-time-current]').forEach(node => { node.textContent = formatTime(state.progress); });
  document.querySelectorAll('#focus-phone [data-time-remaining]').forEach(node => { node.textContent = '-' + formatTime(track.duration - state.progress); });
  const slider = document.querySelector('#focus-phone .progress-track');
  if (slider) slider.setAttribute('aria-valuenow', String(Math.floor(state.progress)));
}

function setProgress(value, forceRender = false) {
  const track = currentTrack();
  const oldLine = state.screen === 'lyrics' ? lyricIndexFor(state.progress) : -1;
  state.progress = Math.max(0, Math.min(track.duration - .1, value));
  const newLine = state.screen === 'lyrics' ? lyricIndexFor(state.progress) : -1;
  if (state.view === 'focus' && (forceRender || (state.screen === 'lyrics' && oldLine !== newLine))) renderFocusPhone();
  else syncProgressUI();
}

function changeTrack(direction) {
  const queue = state.queue.length ? state.queue : [state.currentTrackId];
  let index = queue.indexOf(state.currentTrackId);
  if (index < 0) index = 0;
  if (state.shuffle && direction > 0 && queue.length > 1) {
    let random = index;
    while (random === index) random = Math.floor(Math.random() * queue.length);
    index = random;
  } else {
    index = (index + direction + queue.length) % queue.length;
  }
  state.currentTrackId = queue[index];
  state.progress = 0;
  state.isPlaying = true;
  if (state.view === 'focus') renderFocusPhone();
}

function playTrackFromElement(element) {
  const track = getTrack(element.dataset.track);
  const queueAlbum = element.dataset.queueAlbum || track.albumId;
  if (element.dataset.queueAlbum || !state.queue.includes(track.id)) {
    state.queue = getAlbum(queueAlbum).tracks.map(item => item.id);
  }
  state.currentTrackId = track.id;
  state.progress = 0;
  state.isPlaying = true;
  const previous = state.screen;
  if (element.dataset.open === 'player') {
    if (previous !== 'player' && previous !== 'lyrics') state.returnScreen = previous;
    state.screen = 'player';
    state.settingsOpen = false;
    setView('focus');
    renderFocus();
    window.scrollTo(0, 0);
  } else {
    renderFocusPhone();
  }
}

function playAlbumFromElement(element, shuffle) {
  const album = getAlbum(element.dataset.album);
  let index = Number(element.dataset.index || 0);
  if (shuffle) index = Math.floor(Math.random() * album.tracks.length);
  state.queue = album.tracks.map(track => track.id);
  state.currentTrackId = album.tracks[index].id;
  state.progress = 0;
  state.isPlaying = true;
  state.returnScreen = state.screen === 'album' ? 'album' : 'library';
  state.screen = 'player';
  state.settingsOpen = false;
  setView('focus');
  renderFocus();
  window.scrollTo(0, 0);
}

function updateSearchDynamic() {
  const dynamic = document.querySelector('#focus-phone #search-dynamic');
  if (dynamic) dynamic.innerHTML = searchDynamic();
  const bar = document.querySelector('#focus-phone .search-bar');
  if (bar) {
    const clear = bar.querySelector('.search-clear');
    if (state.query && !clear) bar.insertAdjacentHTML('beforeend', `<button class='search-clear' type='button' data-action='clear-search' aria-label='Clear search'>${ic('x')}</button>`);
    if (!state.query && clear) clear.remove();
  }
  document.querySelectorAll('#focus-phone .mood-chip').forEach(chip => chip.classList.toggle('is-active', chip.dataset.mood === state.mood));
}

function handleAction(element, event) {
  const action = element.dataset.action;
  switch (action) {
    case 'toast': showToast(element.dataset.message); break;
    case 'toggle-play': togglePlay(); break;
    case 'open-player': openScreen('player'); break;
    case 'play-track': playTrackFromElement(element); break;
    case 'play-album': playAlbumFromElement(element, false); break;
    case 'shuffle-album': playAlbumFromElement(element, true); break;
    case 'prev': changeTrack(-1); break;
    case 'next': changeTrack(1); break;
    case 'toggle-shuffle':
      state.shuffle = !state.shuffle;
      renderFocusPhone();
      showToast(state.shuffle ? 'Shuffle on' : 'Shuffle off');
      break;
    case 'toggle-repeat':
      state.repeat = !state.repeat;
      renderFocusPhone();
      showToast(state.repeat ? 'Repeat on' : 'Repeat off');
      break;
    case 'like': {
      const id = state.currentTrackId;
      state.liked[id] = !state.liked[id];
      renderFocusPhone();
      showToast(state.liked[id] ? 'Added to Liked Songs' : 'Removed from Liked Songs');
      break;
    }
    case 'seek': {
      const rect = element.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      setProgress(pct * Number(element.dataset.duration || currentTrack().duration));
      break;
    }
    case 'seek-lyric':
      state.isPlaying = true;
      setProgress(Number(element.dataset.time || 0), true);
      break;
    case 'player-back': openScreen(state.returnScreen || 'home'); break;
    case 'lyrics-back': openScreen('player'); break;
    case 'open-lyrics':
      state.screen = 'lyrics';
      state.settingsOpen = false;
      setView('focus');
      renderFocus();
      window.scrollTo(0, 0);
      break;
    case 'album-back': openScreen(state.albumReturn || 'library'); break;
    case 'open-album': openAlbum(element.dataset.album, element.dataset.albumFrom); break;
    case 'tab':
      if (element.dataset.tab === 'settings') {
        state.settingsOpen = true;
        renderFocusPhone();
      } else {
        openScreen(element.dataset.tab);
      }
      break;
    case 'library-tab':
      state.libraryTab = element.dataset.tab;
      renderFocusPhone();
      break;
    case 'genre':
      state.query = element.dataset.query || '';
      state.mood = '';
      renderFocusPhone();
      break;
    case 'mood':
      state.query = element.dataset.query || '';
      state.mood = element.dataset.mood || 'For you';
      renderFocusPhone();
      break;
    case 'clear-search':
      state.query = '';
      state.mood = 'For you';
      renderFocusPhone();
      break;
    case 'close-settings':
      state.settingsOpen = false;
      renderFocusPhone();
      break;
    case 'set-theme': applyTheme(element.dataset.theme); break;
    case 'set-quality':
      state.quality = element.dataset.quality;
      renderFocusPhone();
      showToast(state.quality + ' audio selected');
      break;
    case 'toggle-gapless':
      state.gapless = !state.gapless;
      renderFocusPhone();
      break;
    case 'toggle-autoplay':
      state.autoplay = !state.autoplay;
      renderFocusPhone();
      break;
    default: break;
  }
  if (isLyricsIdleContext()) {
    if (state.lyricsControlsHidden) showLyricsControls();
    else scheduleLyricsControlsIdle();
  }
}

function handleClick(event) {
  if (isLyricsIdleContext() && event.target.closest('.lyrics-screen')) {
    if (state.lyricsControlsHidden) {
      const topAction = event.target.closest('.lyrics-top [data-action]');
      if (!topAction) {
        showLyricsControls();
        return;
      }
    } else {
      scheduleLyricsControlsIdle();
    }
  }
  const routeElement = event.target.closest('[data-route]');
  if (routeElement) {
    if (routeElement.dataset.route === 'showcase') openShowcase();
    else openScreen(routeElement.dataset.route);
    return;
  }
  const actionElement = event.target.closest('[data-action]');
  if (actionElement) {
    handleAction(actionElement, event);
    return;
  }
  const card = event.target.closest('.phone-card');
  if (card) openScreen(card.dataset.screen);
}

function handleInput(event) {
  if (event.target.id !== 'search-input') return;
  state.query = event.target.value;
  state.mood = state.query.trim() ? '' : 'For you';
  updateSearchDynamic();
}

function handleKeydown(event) {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('phone-card')) {
    event.preventDefault();
    openScreen(event.target.dataset.screen);
  }
}

function tick() {
  if (!state.isPlaying || state.view !== 'focus') return;
  const track = currentTrack();
  const nextProgress = state.progress + 1;
  if (nextProgress >= track.duration) {
    if (state.repeat && state.queue.length <= 1) {
      state.progress = 0;
      renderFocusPhone();
    } else {
      changeTrack(1);
    }
    return;
  }
  const oldLine = state.screen === 'lyrics' ? lyricIndexFor(state.progress) : -1;
  state.progress = nextProgress;
  const newLine = state.screen === 'lyrics' ? lyricIndexFor(state.progress) : -1;
  if (state.screen === 'lyrics' && oldLine !== newLine) renderFocusPhone();
  else syncProgressUI();
}

function init() {
  document.body.classList.add('is-booting');
  const params = new URLSearchParams(window.location.search);
  if (params.get('theme') === 'light' || params.get('theme') === 'dark') state.theme = params.get('theme');
  if (params.get('album') && ALBUMS.some(album => album.id === params.get('album'))) state.albumId = params.get('album');
  const requestedTrack = params.get('track');
  if (requestedTrack && ALL_TRACKS.some(track => track.id === requestedTrack)) {
    const track = getTrack(requestedTrack);
    state.currentTrackId = track.id;
    state.queue = getAlbum(track.albumId).tracks.map(item => item.id);
    state.albumId = track.albumId;
  }
  if (params.get('settings') === '1') state.settingsOpen = true;
  applyTheme(state.theme);
  renderShowcase();
  const initialScreen = params.get('screen');
  if (initialScreen && META[initialScreen]) {
    state.screen = initialScreen;
    setView('focus');
    renderFocus();
  } else {
    setView('showcase');
  }
  byId('theme-toggle').addEventListener('click', toggleTheme);
  byId('top-theme-button').addEventListener('click', toggleTheme);
  byId('back-to-overview').addEventListener('click', openShowcase);
  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('keydown', handleKeydown);
  setInterval(tick, 1000);
  setTimeout(() => document.body.classList.remove('is-booting'), 90);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

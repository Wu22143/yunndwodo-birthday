/* =========================================================
 *  🎂 生日網站設定檔：只需要改這個檔案就好
 *  改完存檔後重新整理網頁即可看到變化
 * ========================================================= */
window.BIRTHDAY_CONFIG = {
  // ---- 基本資料 ----
  name: "芸朵朵",
  nickname: "朵朵",

  // 生日（格式 YYYY-MM-DD）⚠️ 請改成真正的日期
  birthday: "2026-12-19",

  // true = 生日前打開連結只會看到倒數，當天才解鎖
  // （網址後面加 ?preview 可以跳過鎖定預覽，例如 .../index.html?preview）
  lockUntilBirthday: true,

  // 誰幫她慶生（顯示在頁尾與信件署名）
  fromName: "Wu22143",

  // 頁尾文字
  footerText: "Made with Wu22143",

  // 蛋糕上的蠟燭數量
  candles: 5,

  // 背景音樂（把 mp3 放進 assets/ 後填路徑，例如 "assets/music.mp3"；留空 = 沒有音樂）
  music: "",
  // 沒有放音樂檔時，用程式演奏音樂盒版〈生日快樂歌〉（false = 關閉）
  musicBox: true,

  // ---- 開場 ----
  heroTitle: "Happy Birthday",
  heroSubtitle: "今天整片天空的雲，都是為妳飄來的 ☁️💗",
  // 首頁立繪（留空 = 不顯示）與繪師標註
  heroImage: "assets/duoduo.webp",
  heroImageCredit: "Illust @SuzukiUsana ・ Live2D @manjuuuuuu_",

  // ---- 時間軸：和朵朵的這幾年（可自由增減） ----
  timeline: [
    { date: "2025.06.21", title: "首次開台（初配信）", text: "神族降落人間！咪子們和朵朵的故事從這一天開始 ☁️" },
    { date: "2025.11.12", title: "1000 追隨達成", text: "第一個一千位咪子，謝謝每一個按下追隨的你 💗" },
    { date: "2026.05.31", title: "2000 追隨達成", text: "陪伴的人越來越多，雲朵也越飄越高了！" },
    { date: "2026.10.31", title: "2.0 新衣裝初披露", text: "全新的朵朵登場，正式邁向 2.0 的新篇章 ✨" },
    { date: "2026.11.16", title: "紫勾勾大作戰", text: "揪團、掛台、轉盤…大家一起為朵朵的紫勾勾努力！" },
    { date: "2026.12.06", title: "第一階段達成", text: "謝謝每一位主播和咪子，一起往下一個目標前進 💜" },
    { date: "2026.12.08", title: "3000 追隨達成", text: "三千位咪子集合！在生日前收到最棒的禮物 🎉" },
    { date: "2026.12.19", title: "朵朵生日快樂！", text: "最喜歡冬天的妳，今天也要被滿滿的愛包圍 ❄️" },
  ],

  // ---- 帶著奶凍捲獻上祝福 ----
  blessing: {
    title: "🐾 我帶上奶凍捲獻上祝福",
    photo: "assets/cat.webp",
    photoCaption: "朵朵的寶貝女兒・奶凍捲",
    // 照片旁的對話泡泡（留空 = 不顯示）
    message: "喵～媽咪生日快樂！\n女兒奶凍捲今天也來祝福妳，\n新的一歲也要天天開心、被好多好多愛包圍喔 💗\n（今天的罐罐可以多一個嗎？）",
  },

  // ---- 相簿（想多放圖片再用，留空就不會顯示） ----
  // 範例：{ src: "assets/fanart1.jpg", caption: "生日賀圖", author: "@someone" }
  galleryTitle: "📸 小相簿",
  gallery: [],

  // ---- 最後的信 ----
  letterTitle: "給朵朵的一封信",
  letter: [
    "To 美麗的朵主播：",
    "祝妳生日快樂！🎂\n新的一歲，祝美麗的朵朵主播直播持續成長、人氣越來越旺，也順利把紫勾拿到手 💜",
    "謝謝妳常開台陪大家聊天、唱歌、打遊戲，帶給大家好多歡笑。也謝謝妳一直這麼努力，妳的認真大家都看得到。",
    "忙著直播的同時，也要好好照顧自己，記得吃飽睡飽。冬天到了別著涼，火鍋多吃幾頓 🍲，珍珠奶茶多喝一點 🧋!",
    "最後也祝奶凍捲健健康康，陪著媽咪過每一個生日 🐱",
    "生日快樂，朵朵，禮物還在路上，再等等！☁️💗",
  ],

  // ---- 連結 ----
  links: [
    { label: "Twitch", url: "https://twitch.tv/yunndwodo" },
    { label: "X", url: "https://x.com/yunndwodo" },
    { label: "lit.link", url: "https://lit.link/zh-tw/yunndwodo" },
  ],
};

const SEED_DATA = [
  {
    "id": "seed-1",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "良性競爭",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-2",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "經濟優先",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-3",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "全力以赴",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-4",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "告別貧窮迎向陽光",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-5",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "抹黑造謠",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-6",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "不欠民進黨",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-7",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "又老又窮",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-8",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "丐幫",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-9",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "魯肉飯",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-10",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "敢衝 敢講 敢面對問題",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-11",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "「市政經營模式」",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-12",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "雙語城市",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-13",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "母語回家學",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-14",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "南南合作",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-15",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "農漁產外銷",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-16",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "愛情之河",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-17",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "愛情摩天輪",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-18",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "醫療觀光",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-19",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "負債近三千億",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-20",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "民進黨對不起高雄人",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-21",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "面對問題 不用面具遮掩",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-22",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "政治歸零",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-23",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "全力拚經濟",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-24",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "北漂青年",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-25",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "負債全國第一",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-26",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "年輕人都走了",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-27",
    "stage": 1,
    "person": "韓國瑜",
    "keyword": "東西賣得出去 人進得來",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-28",
    "stage": 1,
    "person": "韓國瑜",
    "keyword": "高雄發大財",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-29",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "鳳山當兵",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-30",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "拒絕貧窮",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-31",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "偉大的高雄市人民睡太久了",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-32",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "聰明的政府找方法 無能的政府找藉口",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-33",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "農漁民掉眼淚",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-34",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "賣菜郎",
    "sentiment": "unclassified",
    "note": "一手-傳統-5｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-35",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "民心思變",
    "sentiment": "unclassified",
    "note": "一手-傳統-5｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-36",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "涉貪放棄假釋關到死",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-37",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "坐二望一",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-38",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "贏的人好好執政 輸的人好好監督",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-39",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "九二共識一中各表",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-40",
    "stage": 1,
    "person": "韓國瑜",
    "keyword": "貨賣得出去人進得來",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-41",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "又清廉又親民",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-42",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "兩年前還在賣菜",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-43",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "不同黨派族群性別",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-44",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "同心協力讓高雄再起",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-45",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "經濟巨人站起來",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-46",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "只有謊言沒有辦法",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-47",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "意志力",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-48",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "以小對大 以窮對富",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-49",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "苦民所苦",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-50",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "困住台灣農民和漁民的兩把刀:外銷出不去",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-51",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "內銷價格崩盤",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-52",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "拚翻轉",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-53",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "一場乾淨的選舉由人民來作主",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-54",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "找回財富 找回光榮",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-55",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "高雄人覺醒",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-56",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "親眼所見民進黨執政的墮落v.s.國民黨的不好是口耳相傳",
    "sentiment": "unclassified",
    "note": "一手-傳統-9｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-57",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "韓流",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-58",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "政治人物不應該高估自己",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-59",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "心中根本沒有圍牆 都是道路",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-60",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "熱愛中華民國",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-61",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "博弈特區（旗津）❌全區免稅",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-62",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "觀光特區",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-63",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "離島建設條例",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-64",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "愛情產業鏈",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-65",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "活水論",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-66",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "抹黑報導系統",
    "sentiment": "unclassified",
    "note": "一手-傳統-10｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-67",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "快樂鞋匠",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-68",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "煩惱員外",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-69",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "洗手江湖",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-70",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "放牛班",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-71",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "聰明絕頂",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-72",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "三區合一（社區、管區、校區）",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-73",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "改變現狀",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-74",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "生命中不要留白",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-75",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "鳳凰飛過來",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-76",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "內心不可以有圍牆 通通是道路",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-77",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "加入幫派立刻退出選舉",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-78",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "縣市長比總統重要",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-79",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "鞭刑",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-80",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "不設競選總部",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-81",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "人是英雄錢是膽",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-82",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "幾流的人民選出幾流的民意代表",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-83",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "擦亮眼睛",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-84",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "做一半溜之大吉",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-85",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "老狗爬牆後繼無力",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-86",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "沒有頭髮的秃頭對有頭髮的",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-87",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "聽到缺點一定要改",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-88",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "政治人物不能脫離基層",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-89",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "嚴格監工",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-90",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "嚴格驗收",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-91",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "東南亞",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-92",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "中國大陸全部都通",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-93",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "對選民的承諾",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-94",
    "stage": 1,
    "person": "韓國瑜",
    "keyword": "秃子跟著月亮走",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-95",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "投下一個陽光",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-96",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "燦爛",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-97",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "希望的市長",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-98",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "青年創業基金",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-99",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "市府編列三十億",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-100",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "民間募七十億",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-101",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "臉上不容易看到燦爛的笑容",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-102",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "賺錢越來越困難",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-103",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "對高雄年輕人非常不公平",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-104",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "離開自己的家鄉",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-105",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "取得資金困難",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-106",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "產業鏈不成熟",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-107",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "市政府佔股份",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-108",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "雙贏",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-109",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "三十歲以前不要怕",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-110",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "六十歲以後不要悔",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-111",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "高雄沒有活力",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-112",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "沒有動能",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-113",
    "stage": 1,
    "person": "韓國瑜",
    "keyword": "打造高雄全台首富",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-114",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "給1號韓國瑜一個機會",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-115",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "給高雄市一個機會",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-116",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "給自己的孩子一個機會",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-117",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "Believe",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-118",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "Begin",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-119",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "Become",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-120",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "理性掛帥",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-121",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "高雄價值就是277萬的高雄市民過好的生活，物質上得到滿足，快樂",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-122",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "離開高雄會懷念高雄",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-123",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "高雄人思想跳脫出來",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-124",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "對得起自己，對得起民眾",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-125",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "經濟輾壓了一切",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-126",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "高雄人真的很辛苦",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-127",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "希望賺錢",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-128",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "希望過好日子",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-129",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "希望有更好的教育",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-130",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "小心奧步，堤防奧步",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-131",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "沒有奧步就不會選",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-132",
    "stage": 1,
    "person": "韓國瑜",
    "keyword": "瑜你隔空傳情",
    "sentiment": "unclassified",
    "note": "一手-新媒體-8｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-133",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "替遊子轉達父親節祝福",
    "sentiment": "unclassified",
    "note": "一手-新媒體-8｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-134",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "做牛做馬",
    "sentiment": "unclassified",
    "note": "一手-新媒體-9｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-135",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "掌聲都是空的",
    "sentiment": "unclassified",
    "note": "一手-新媒體-9｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-136",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "庶民經濟",
    "sentiment": "unclassified",
    "note": "一手-新媒體-9｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-137",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "人民所得沒提升",
    "sentiment": "unclassified",
    "note": "一手-新媒體-9｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-138",
    "stage": 1,
    "person": "韓國瑜",
    "keyword": "投韓國瑜 給高雄改變的瞬間",
    "sentiment": "unclassified",
    "note": "一手-新媒體-10｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-139",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "青年創業",
    "sentiment": "unclassified",
    "note": "一手-新媒體-10｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-140",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "服務型政府",
    "sentiment": "unclassified",
    "note": "一手-新媒體-10｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-141",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "綜合式拼盤:閩南文化，客家文化，外省文化，原住民文化",
    "sentiment": "unclassified",
    "note": "一手-新媒體-10｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-142",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "從港都捲起的政治海嘯",
    "sentiment": "unclassified",
    "note": "二手-新媒體-1｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-143",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "棲身台北農產運銷公司",
    "sentiment": "unclassified",
    "note": "二手-新媒體-1｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-144",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "賣菜的過氣政治人物",
    "sentiment": "unclassified",
    "note": "二手-新媒體-1｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-145",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "不套招",
    "sentiment": "unclassified",
    "note": "二手-新媒體-1｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-146",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "想問什麼就問什麼",
    "sentiment": "unclassified",
    "note": "二手-新媒體-1｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-147",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "一碗滷肉飯一瓶礦泉水",
    "sentiment": "unclassified",
    "note": "二手-新媒體-1｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-148",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "北農總經理",
    "sentiment": "unclassified",
    "note": "二手-新媒體-2｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-149",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "網紅合作模式類似",
    "sentiment": "unclassified",
    "note": "二手-新媒體-2｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-150",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "槓桿網紅的流量和信任感",
    "sentiment": "unclassified",
    "note": "二手-新媒體-2｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-151",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "把高雄當公司經營",
    "sentiment": "unclassified",
    "note": "二手-新媒體-2｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-152",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "牽動父母和長輩的敏感神經",
    "sentiment": "unclassified",
    "note": "二手-新媒體-2｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-153",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "超越藍綠",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-154",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "不談統獨",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-155",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "庶民語言",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-156",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "愛與包容",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-157",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "蛋白區經濟",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-158",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "八不政策",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-159",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "韓流移動夜市",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-160",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "韓流效應",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-161",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "語不驚人死不休",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-162",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "反同反空汙",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-163",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "LINE社群轉載",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-164",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "反民進黨勢力整合國民黨派系",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-165",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "韓式語言",
    "sentiment": "unclassified",
    "note": "二手-新媒體-5｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-166",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "200 美金包治乳癌，120美金包治鼻咽癌",
    "sentiment": "unclassified",
    "note": "二手-新媒體-5｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-167",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "男人以天下為家，女人以家為天下",
    "sentiment": "unclassified",
    "note": "二手-新媒體-5｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-168",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "民進黨可以一頭去撞死",
    "sentiment": "unclassified",
    "note": "二手-新媒體-5｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-169",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "民進黨兩年多來，把軍",
    "sentiment": "unclassified",
    "note": "二手-新媒體-6｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-170",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "公",
    "sentiment": "unclassified",
    "note": "二手-新媒體-6｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-171",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "教",
    "sentiment": "unclassified",
    "note": "二手-新媒體-6｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-172",
    "stage": 5,
    "person": "韓國瑜",
    "keyword": "勞工各種職業全得罪了！五千個坑洞",
    "sentiment": "unclassified",
    "note": "二手-新媒體-6｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-173",
    "stage": 2,
    "person": "韓國瑜",
    "keyword": "高雄熱",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-174",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "和深圳維持長期",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-175",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "穩定的合作關係",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-176",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "九二共識",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-177",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "降低政治提高經濟",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-178",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "台灣製造 高雄製_造",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-179",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "償還債務",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-180",
    "stage": 3,
    "person": "韓國瑜",
    "keyword": "見賽馬場擬納運彩",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-181",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "不要懷疑共產黨解放台灣的決心，不要懷疑台灣人民追求民主自由的決心",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-182",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "情感你儂我儂",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-183",
    "stage": 4,
    "person": "韓國瑜",
    "keyword": "傾聽民意",
    "sentiment": "unclassified",
    "note": "二手-新媒體-7｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-184",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "開關",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-185",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "不按照傳統套路",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-186",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "政策很重要，只是沒有被用有趣的方式說",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-187",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "參與感",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-188",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "陽光正向",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-189",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "國防、國安是底線",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-190",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "市長的角色是要解決大家的大小事",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-191",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "政策島",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-192",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "肥皂箱",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-193",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "社工回流",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-194",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "兒虐高風險回報資料",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-195",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "幼師減壓",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-196",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "1999分流",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-197",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "蟑螂老鼠",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-198",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "象徵符號",
    "sentiment": "unclassified",
    "note": "一手-傳統-1｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-199",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "注重市民的聲音",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-200",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "選戰可以進入一個清新且歡樂的氣氛",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-201",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "人才培養",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-202",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "無限都更",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-203",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "AI教練、輔助",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-204",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "台北研究院",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-205",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "縫合",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-206",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "彈性工時",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-207",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "健身小巴",
    "sentiment": "unclassified",
    "note": "一手-傳統-2｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-208",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "行動服務，挨家挨戶去問",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-209",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "丟政見不夠，我要傾聽人民好的idea不會因為政黨不同而不繼續",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-210",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "民防很重要",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-211",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "運動驛站",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-212",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "毒駕校園重點排查",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-213",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "行政減壓",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-214",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "我認為目前執行是不到位的",
    "sentiment": "unclassified",
    "note": "一手-傳統-3｜原始 PDF 第 1 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-215",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "最短的捷徑是繞遠路",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-216",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "蔣萬安的口才是好的，只是準備不夠充分",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-217",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "是洋流造就了我現在的聲勢，不是我引領洋流",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-218",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "先政策在破圈",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-219",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "正面看待",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-220",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "參與感",
    "sentiment": "unclassified",
    "note": "一手-傳統-4｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-221",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "選舉是一個很好的照妖鏡",
    "sentiment": "unclassified",
    "note": "一手-傳統-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-222",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "質詢對我而言是一件很輕鬆的事情",
    "sentiment": "unclassified",
    "note": "一手-傳統-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-223",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "辯論用自己的風格去說，不背稿",
    "sentiment": "unclassified",
    "note": "一手-傳統-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-224",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "我本身就是一個喜歡回答問題的人",
    "sentiment": "unclassified",
    "note": "一手-傳統-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-225",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "執行力和政治意志",
    "sentiment": "unclassified",
    "note": "一手-傳統-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-226",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "願景",
    "sentiment": "unclassified",
    "note": "一手-傳統-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-227",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "國民黨的抹黑",
    "sentiment": "unclassified",
    "note": "一手-傳統-5｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-228",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "讓大家覺得台北是一個有希望的城市",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-229",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "到家看政策",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-230",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "保護家裡安危是我的優先",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-231",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "守著我們的主權與安全來做交流，才是有意義的交流",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-232",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "即便是蔣萬安的票，我也想爭取",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-233",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "市政沒有那麼大的政黨之別",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-234",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "洋流是一群關心政治的公民，只是現在選舉是這個名稱",
    "sentiment": "unclassified",
    "note": "一手-傳統-6｜原始 PDF 第 2 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-235",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "我覺得台北需要做夢，需要一個願景",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-236",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "一個城市不是最害怕傷口，而是出現傷口卻只知道用ok繃",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-237",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "要先確保大家有時間做夢",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-238",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "大家生活變輕鬆就會想做夢",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-239",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "最重要的是家人支不支持",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-240",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "身為知識份子，有能力就要去做",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-241",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "著重的點是讓台北市民的生活更有餘裕",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-242",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "歷史意義的地標",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-243",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "社子島補貼",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-244",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "鼠類偵防師 轉嫁責任",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-245",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "大龍市場沒有聆聽這些人的需求",
    "sentiment": "unclassified",
    "note": "一手-傳統-7｜原始 PDF 第 3 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-246",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "公開、透明、標準一致",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-247",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "無線都更",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-248",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "都市縫合",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-249",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "陪伴，陪著你走完這件事",
    "sentiment": "unclassified",
    "note": "一手-新媒體-1｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-250",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "解決孤獨(政策主軸)",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-251",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "對自己的能力有自信",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-252",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "做好坐滿四年的台北市長",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-253",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "不能講錯話",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-254",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "正向選戰",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-255",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "依法行政",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-256",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "台灣民主實驗室",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-257",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "認知作戰及民防",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-258",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "防詐騙、理財、如何取得資源？",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-259",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "怎麼樣讓老師願意留在台北",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-260",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "社工、兒虐",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-261",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "老宅延壽",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-262",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "危老",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-263",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "都更",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-264",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "臨托",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-265",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "親子同行卡",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-266",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "青年宅",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-267",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "婚育宅",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-268",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "競選團隊內部文件流出",
    "sentiment": "unclassified",
    "note": "一手-新媒體-2｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-269",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "讓大家怎樣可以過得順一點",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-270",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "政治包袱其實比較少",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-271",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "以執行力好著稱",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-272",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "對於我改觀，就是給我一個機會",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-273",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "願景",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-274",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "公務人員減壓",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-275",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "想辦法把大腦外包",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-276",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "能源儲備",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-277",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "尊重專業",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-278",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "大量開座談會，大量搜集大家的意見跟反饋",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-279",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "現在的市政府，做出的改變很少",
    "sentiment": "unclassified",
    "note": "一手-新媒體-3｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-280",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "台北像剉冰",
    "sentiment": "unclassified",
    "note": "一手-新媒體-4｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-281",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "多元族群的歷史、人權與產業相關的",
    "sentiment": "unclassified",
    "note": "一手-新媒體-4｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-282",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "四大文化徑、三大登山中心",
    "sentiment": "unclassified",
    "note": "一手-新媒體-4｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-283",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "心裡的照顧台北應該要是一個不會讓人感到孤單的城市，提出來的政策應該要能「陪伴」大家",
    "sentiment": "unclassified",
    "note": "一手-新媒體-4｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-284",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "台北失落的五十年中間的歷史是斷裂的",
    "sentiment": "unclassified",
    "note": "一手-新媒體-4｜原始 PDF 第 4 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-285",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "有理念的話，做比不做還好",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-286",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "讓人感到安心",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-287",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "覺得自己有能力來選台北市長",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-288",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "管理者應該要承擔錯誤",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-289",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "運動",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-290",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "健身小巴",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-291",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "韌性城市",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-292",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "不能再犯錯（因為我背負著眾人的希望）",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-293",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "台北是一個沒有更新的城市",
    "sentiment": "unclassified",
    "note": "一手-新媒體-5｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-294",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "政策散佈的方式可以很多元",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-295",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "更多連結（讓大家有更多的互動）",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-296",
    "stage": 3,
    "person": "沈伯洋",
    "keyword": "LinkWorker",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-297",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "市政府有一個責任是應該把台北介紹給大家",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-298",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "台灣創作出來的IP（如：漫畫、動漫），市府應該要當第一個客戶",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-299",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "應該要告訴別人什麼叫作「台北人」",
    "sentiment": "unclassified",
    "note": "一手-新媒體-6｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-300",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "選舉選的是一個對城市治理的盼望",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-301",
    "stage": 1,
    "person": "沈伯洋",
    "keyword": "投票才是最直接表達自己的盼望",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-302",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "沒有再分誰投給誰，大家都是我想要說服的對象",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-303",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "不管這次的選舉結果如何，我希望大家以後都能不斷地討論政見",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-304",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "我認為跟中國交流是要有風險控管的",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-305",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "給台北市民做選擇，最後的贏家是台北市民",
    "sentiment": "unclassified",
    "note": "一手-新媒體-7｜原始 PDF 第 5 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-311",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "沈伯洋走的是一個中間偏正向的態度",
    "sentiment": "unclassified",
    "note": "二手-媒體-2三立｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-312",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "沈伯洋的變化超出大家想像",
    "sentiment": "unclassified",
    "note": "二手-媒體-2三立｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-313",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "沈伯洋走到現在選輸也是贏，知識藍為之折服",
    "sentiment": "unclassified",
    "note": "二手-媒體-2三立｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-314",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "不是沒有準備空口白話",
    "sentiment": "unclassified",
    "note": "二手-媒體-2三立｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-315",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "國民黨防衛心起來了",
    "sentiment": "unclassified",
    "note": "二手-媒體-2三立｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-316",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "蔣萬安的選舉出現了緊張感",
    "sentiment": "unclassified",
    "note": "二手-媒體-2三立｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-317",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "沈伯洋有料",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3台灣向前行｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-318",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "沈的口碑蠻好的啦",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3台灣向前行｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-319",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "沈伯洋很有心",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3台灣向前行｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-320",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "他上課是很有水準，非常好的啦",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3台灣向前行｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-321",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "中國網軍亂留言",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3台灣向前行｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-322",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "境外勢力刷假帳號",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3台灣向前行｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-323",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "過去大家覺得蔣萬安很穩，里長們敢怒不敢言",
    "sentiment": "unclassified",
    "note": "二手-新媒體-3台灣向前行｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-324",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "他所有的表現過程當中會讓你感受到他是一個有溫度的人",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4新台派上線｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-325",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "他的笑容讓你覺得他是鄰家大哥哥",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4新台派上線｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-326",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "越來越多人主動搜尋沈伯洋",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4新台派上線｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-327",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "沈伯洋很成功的讓很多人認識他",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4新台派上線｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-328",
    "stage": 2,
    "person": "沈伯洋",
    "keyword": "溫暖、貼心、沒心機、有什麼說什麼",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4新台派上線｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-329",
    "stage": 4,
    "person": "沈伯洋",
    "keyword": "洋流是人民主動去的，不是假的",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4新台派上線｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-330",
    "stage": 5,
    "person": "沈伯洋",
    "keyword": "中間選民對蔣萬安的好感度下滑",
    "sentiment": "unclassified",
    "note": "二手-新媒體-4新台派上線｜原始 PDF 第 7 頁（跨頁資料可能延續至下一頁）"
  }
];
const MEDIA_DATA = [
  {
    "id": "seed-306",
    "stage": 6,
    "person": "沈伯洋",
    "keyword": "洋流被同溫層操作起來，同溫層內刮起崇拜（負面）",
    "sentiment": "unclassified",
    "note": "二手-媒體-1中天｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-307",
    "stage": 6,
    "person": "沈伯洋",
    "keyword": "四成選民自嗨（負面）",
    "sentiment": "unclassified",
    "note": "二手-媒體-1中天｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-308",
    "stage": 6,
    "person": "沈伯洋",
    "keyword": "台北市民不會有人看台北市長上節目（負面）",
    "sentiment": "unclassified",
    "note": "二手-媒體-1中天｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-309",
    "stage": 6,
    "person": "沈伯洋",
    "keyword": "沈伯洋這麼神怎麼不派他選總統？（負面）",
    "sentiment": "unclassified",
    "note": "二手-媒體-1中天｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  },
  {
    "id": "seed-310",
    "stage": 6,
    "person": "沈伯洋",
    "keyword": "民調是操作的（負面）",
    "sentiment": "unclassified",
    "note": "二手-媒體-1中天｜原始 PDF 第 6 頁（跨頁資料可能延續至下一頁）"
  }
];
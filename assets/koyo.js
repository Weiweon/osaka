/* 紅葉現況快照：不會自動更新，出發前請點各站連結看最新狀況與現場照片。
   現場照片來源（main）：JR 東海「そうだ 京都、行こう。」京都紅葉情報。工作人員到現場拍照並逐處註記，
     souda.id 可組成直接開啟該景點最新照片的連結；照片版權屬 JR 東海，手冊只放連結、不轉載。
   輔助來源（official）：京都市官方「京都観光Navi 紅葉だより」。依各寺社回報，每週二、五更新；
     history 對應 dates 的每一次更新，用來看這幾週的變化，也用於主要來源沒有收錄的景點。
     等級 1 青葉、2 色づき始め、3 三分〜五分、4 見ごろ、5 見頃すぎ。
   report 是 12/03 下午逐點查證的狀況；分開標示來源觀測日、照片拍攝日與投稿日。 */
window.TRIP_KOYO = {
  checked: '2026/12/03 16:31',
  main: {name: 'そうだ 京都、行こう。京都紅葉情報', url: 'https://souda-kyoto.jp/guide/season/koyo/', updated: '12/02'},
  official: {name: '京都觀光 Navi「紅葉だより」', url: 'https://ja.kyoto.travel/flower/momiji/', updated: '12/01（二）', next: ['12/04（五）', '12/08（二）', '12/11（五）']},
  // 主要來源的用語 → 中文與色階（level 對應下方 levels 的顏色；落葉階段一律用灰色）。
  conditions: {
    '一部見頃': {label: '部分見頃', level: 3},
    '見頃': {label: '見頃（最佳觀賞期）', level: 4},
    '散りはじめ': {label: '開始落葉', level: 5},
    '終了近し': {label: '接近尾聲', level: 5}
  },
  levels: {
    1: {mark: '綠', label: '還是綠葉', ja: '青葉'},
    2: {mark: '始', label: '開始變色', ja: '色づき始め'},
    3: {mark: '半', label: '三～五分紅', ja: '三分〜五分'},
    4: {mark: '盛', label: '見頃（最佳觀賞期）', ja: '見ごろ'},
    5: {mark: '過', label: '見頃已過', ja: '見頃すぎ'}
  },
  dates: ['10/30', '11/06', '11/13', '11/17', '11/20', '11/24', '11/27', '12/01'],
  // 鍵值對應行程地點代號（itinerary.js）或彈性景點 id（optional-places.js）。
  spots: {
    viewland: {
      name: '天橋立飛龍觀',
      report: {
        level: 0,
        label: "展望台近景只剩少量紅褐色葉片",
        ja: "全域の判定なし",
        when: "12/3 16:22 園方即時影像",
        url: "https://www.viewland.jp/camera",
        linkText: "看飛龍觀即時影像",
        notes: "園方鏡頭中，展望台前方枝頭只剩零星紅褐色葉片。鏡頭主要朝向海灣，無法據此判定整座山的楓況；點開可看出發當下的畫面。"
      }
    },
    inari: {
      name: '伏見稻荷大社',
      report: {
        level: 3,
        label: "境內局部楓紅，仍可看到綠葉",
        ja: "一部で色づき",
        when: "12/2 參拜者投稿",
        url: "https://x.com/rami_urayaha/status/2127947326602064119",
        linkText: "看參拜者的伏見稻荷照片",
        notes: "12/2 投稿照片裡，社殿旁有黃、橙、紅相間的楓樹。11/30 的另一則現場回報也提到仍有綠葉；目前沒有整座稻荷山一致的分級。",
        statusUrl: "https://weathernews.jp/koyo/report/16105/report_detail.html?repoid=124569291",
        statusLabel: "看 11/30 現場回報"
      }
    },
    yasaka: {
      name: '八坂神社旁・圓山公園',
      report: {
        level: 4,
        label: "圓山公園葫蘆池畔的楓葉已紅",
        ja: "見ごろ",
        when: "12/3 早晨實拍・12/1 京都市分級",
        url: "https://kyotorunning.com/maruyama-koen-chionin-koyo-running/",
        linkText: "看八坂神社和葫蘆池當日照片",
        notes: "12/3 早晨實拍可見八坂神社旁、圓山公園葫蘆池周圍的紅葉。京都市 12/1 的「見頃」分級指圓山公園，不涵蓋整座八坂神社。",
        statusUrl: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1196",
        statusLabel: "京都市圓山公園紀錄"
      },
      navi: {url:'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1196',history:[1,2,2,3,3,4,4,4]}
    },
    eikando: {
      name: '永觀堂（禪林寺）',
      report: {
        level: 4,
        label: "御影堂、放生池仍在最佳觀賞期",
        ja: "紅葉見頃",
        when: "12/3 JR 西日本楓況・12/2 寺方投稿",
        url: "https://weathernews.jp/koyo/report/26120/report_detail.html?repoid=szy_26120_1202",
        linkText: "看永觀堂寺方提供的照片",
        notes: "12/3 JR 西日本回報涵蓋御影堂至多寶塔及放生池，整體仍在觀賞期。寺方 12/2 投稿表示顏色加深；12/3 遊客另回報少數樹已落葉。",
        statusUrl: "https://kisetsu.jr-odekake.net/result/MMJ/A1005"
      },
      souda: {id: '0000152', condition: '見頃', shot: '11/30', usual: '11 月中旬～12 月上旬', notes: 'JR 東海在多寶塔、放生池與阿彌陀堂前參道都拍到已進入見頃的紅葉。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1192', history: [1, 2, 2, 3, 3, 4, 4, 4]},
      note: '2026 秋季寺寶展與夜間點燈至 12/6；12/7 起為日間一般參拜。'
    },
    kitano: {
      name: '北野天滿宮',
      report: {
        level: 4,
        label: "御土居紅葉苑仍在最佳觀賞期",
        ja: "紅葉見頃",
        when: "12/3 JR 西日本楓況・12/2 晚拍攝",
        url: "https://weathernews.jp/koyo/report/26132/report_detail.html?repoid=124688970",
        linkText: "看 12/2 紅葉苑夜間實拍",
        notes: "JR 西日本 12/3 將整個御土居紅葉苑列為見頃。連結是參觀者 12/2 約 19:00 拍的夜間點燈，12/3 發布。",
        statusUrl: "https://kisetsu.jr-odekake.net/result/MMJ/A1005"
      },
      souda: {id: '0000255', condition: '見頃', shot: '11/30', usual: '11 月中旬～12 月上旬', notes: '展望所望向本殿、苑內整體都是見頃；鶯橋一帶漸入見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1212', history: [1, 2, 2, 3, 3, 4, 4, 4]},
      note: 'もみじ苑公開到 12/6（日）為止，點燈 11/13–12/6。'
    },
    ryoanji: {
      name: '龍安寺',
      report: {
        level: 4,
        label: "境內楓樹仍在最佳觀賞期",
        ja: "紅葉見頃",
        when: "12/3 JR 西日本楓況・12/2 庭園投稿",
        url: "https://weathernews.jp/koyo/report/26131/report_detail.html?repoid=124674260",
        linkText: "看龍安寺庭園實拍",
        notes: "JR 西日本 12/3 的境內整體回報為見頃。12/2 的投稿可看迴遊式庭園；JR 東海 12/1 的照片則可看石庭、鏡容池與池邊落葉。",
        statusUrl: "https://kisetsu.jr-odekake.net/result/MMJ/A1005"
      },
      souda: {id: '0000274', condition: '見頃', shot: '12/01', usual: '11 月下旬～12 月上旬', notes: '石庭、鏡容池周邊都是見頃，池畔也看得到落葉鋪地的「散紅葉」；庫裡前的參道剛進入見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1218', history: [1, 1, 2, 3, 3, 4, 4, 4]}
    },
    obaiin: {
      name: '大德寺 黃梅院',
      report: {
        level: 4,
        label: "庭園仍有鮮紅楓色",
        ja: "見ごろ",
        when: "12/3 特別公開主辦方投稿・12/1 京都市分級",
        url: "https://x.com/kyotoshunju/status/2128327104194560166",
        linkText: "看黃梅院主辦方庭園照片",
        notes: "主辦方「京都春秋」12/3 中午發布紅葉照片，寺院屋頂旁的楓樹已轉紅；貼文未另註拍攝日期。京都市最近一次全院分級為 12/1 見頃。",
        statusUrl: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1181",
        statusLabel: "京都市黃梅院紀錄"
      },
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1181', history: [1, 2, 2, 4, 4, 4, 4, 4]},
      note: '秋季特別公開 10/9–12/6。'
    },
    kiyomizu: {
      name: '清水寺',
      report: {
        level: 4,
        label: "本堂周邊仍可賞楓",
        ja: "今見頃",
        when: "12/3 現場投稿・12/1 景點分級",
        url: "https://weathernews.jp/koyo/report/26112/report_detail.html?repoid=124711424",
        linkText: "看清水寺 12/3 投稿照片",
        notes: "12/3 有新的旅客照片，未註明拍攝日。JR 西日本最近一次清水寺全境分級為 12/1 見頃，JR 東海同日實拍本堂、放生池及子安塔。",
        statusUrl: "https://kisetsu.jr-odekake.net/result/MMJ/A1005"
      },
      souda: {id: '0000064', condition: '見頃', shot: '12/01', usual: '11 月下旬～12 月上旬', notes: '本堂、本堂下方、放生池周邊、子安塔一帶都是見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1198', history: [1, 2, 3, 3, 4, 4, 4, 4]}
    },
    kifune: {
      name: '貴船神社',
      report: {
        level: 5,
        label: "神社參道與龍船閣賞楓近尾聲",
        ja: "見頃すぎ",
        when: "12/1 京都市楓況・11/30 神社實拍",
        url: "https://souda-kyoto.jp/guide/season/koyo/?id=0000422",
        linkText: "看貴船神社境內實拍",
        notes: "京都市 12/1 回報神社已過見頃；JR 東海 11/30 在表參道和龍船閣拍到落葉，本殿後方才剛開始落葉。12/3 貴船口站周邊的褪色通報屬車站，未當作神社的新觀測。",
        statusUrl: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1175"
      },
      souda: {id: '0000422', condition: '終了近し', shot: '11/30', usual: '11 月上旬～下旬', notes: '本殿後方開始落葉；龍船閣、表參道落葉增加，接近尾聲。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1175', history: [2, 2, 3, 4, 4, 5, 5, 5]}
    },
    kurama: {
      name: '鞍馬寺',
      report: {
        level: 5,
        label: "已過最佳期，局部仍有紅葉",
        ja: "見頃すぎ",
        when: "12/1 京都市分級・12/2 現場拍攝",
        url: "https://x.com/ivy81_130_48/status/2128015951618867500",
        linkText: "看鞍馬 12/2 實拍",
        notes: "京都市 12/1 已將鞍馬寺列為過了最佳觀賞期。12/2 的參訪照片仍有一片橙紅樹冠與地上落葉；個別位置仍可賞楓。",
        statusUrl: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1174",
        statusLabel: "京都市鞍馬寺紀錄"
      },
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1174', history: [2, 2, 3, 4, 4, 4, 4, 5]}
    },
    shimogamo: {
      name: '下鴨神社（糺之森）',
      report: {
        level: 3,
        label: "糺之森參道有楓紅，綠葉與落葉並存",
        ja: "一部色づき",
        when: "12/3 早晨實拍・12/1 京都市分級",
        url: "https://x.com/yohzohojisan/status/2128354171724370109",
        linkText: "看糺之森參道實拍",
        notes: "12/3 早晨跑者拍到參道旁的楓紅，也有不少樹仍綠；同日上午的側道已有落葉。京都市 12/1 將糺之森整體列為三至五分紅。",
        statusUrl: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1210",
        statusLabel: "京都市糺之森紀錄",
        photoUrl: "https://x.com/yohzohojisan/status/2128375636578488523",
        photoLabel: "看同日上午側道"
      },
      navi: {url:'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1210',history:[1,1,1,2,3,3,3,3]}
    },
    shorinji: {
      name: '勝林寺',
      report: {
        level: 4,
        label: "寺方確認仍是最佳觀賞期",
        ja: "見頃",
        when: "12/3 寺方公告・12/2 清晨實拍",
        url: "https://x.com/shourin_ji/status/2127899355768308084",
        linkText: "看勝林寺庭園實拍",
        notes: "勝林寺 12/3 早晨公告境內紅葉正值見頃；寺方標示 12/2 清晨拍攝的照片可看庭園紅楓和石燈籠。秋季特別參拜至 12/6。",
        statusUrl: "https://x.com/shourin_ji/status/2128256566998761889",
        statusLabel: "看 12/3 寺方公告"
      }
    },
    katsuoji: {
      name: '勝尾寺',
      report: {
        level: 5,
        label: "開始褪色，仍有局部紅葉",
        ja: "色あせ始め",
        when: "12/3 10:10 分級・同日雨中投稿",
        url: "https://x.com/mokyu2_Channel/status/2128387021676937404",
        linkText: "看勝尾寺雨中現場投稿",
        notes: "12/3 10:10 勝尾寺已列為開始褪色。下午有遊客到訪，表示雨中仍能賞楓，貼文附山門現場照片。",
        statusUrl: "https://koyo.walkerplus.com/detail/ar0727e13092/",
        statusLabel: "看勝尾寺 12/3 楓況分級"
      },
      note: '特別夜間點燈至 11/29，本次行程可在白天賞楓。'
    },
    shinnyodo: {
      name: '真如堂（真正極樂寺）',
      report: {
        level: 5,
        label: "最佳觀賞期已過，三重塔旁仍有紅葉",
        ja: "見頃すぎ",
        when: "12/1 京都市楓況・12/2 三重塔投稿",
        url: "https://weathernews.jp/koyo/report/26151/report_detail.html?repoid=124663824",
        linkText: "看真如堂三重塔實拍",
        notes: "京都市 12/1 已把真如堂列為過了見頃；12/2 上傳的三重塔照片仍見局部紅葉。較早的 JR 東海 11/30 現場回報是見頃。",
        statusUrl: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1187"
      },
      souda: {id: '0000150', condition: '見頃', shot: '11/30', usual: '11 月中旬～12 月上旬', notes: '三重塔、參道、本堂旁都是見頃；本堂後方漸入見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1187', history: [2, 2, 2, 3, 4, 4, 4, 5]}
    }
  }
};

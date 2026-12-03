/* 紅葉現況快照：不會自動更新，出發前請點各站連結看最新狀況與現場照片。
   主要來源（main）：JR 東海「そうだ 京都、行こう。」京都紅葉情報。工作人員到現場拍照並逐處註記，
     souda.id 可組成直接開啟該景點最新照片的連結；照片版權屬 JR 東海，手冊只放連結、不轉載。
   輔助來源（official）：京都市官方「京都観光Navi 紅葉だより」。依各寺社回報，每週二、五更新；
     history 對應 dates 的每一次更新，用來看這幾週的變化，也用於主要來源沒有收錄的景點。
     等級 1 青葉、2 色づき始め、3 三分〜五分、4 見ごろ、5 見頃すぎ。
   report 收錄有拍攝日期的寺方、鐵路業者或旅客現場回報。12/03 查核。 */
window.TRIP_KOYO = {
  checked: '2026/12/03',
  main: {name: 'そうだ 京都、行こう。京都紅葉情報', url: 'https://souda-kyoto.jp/guide/season/koyo/', updated: '12/01'},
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
      report: {level:3,label:'山上樹木轉色中',ja:'色づいてきました',when:'12/3 查核園方近況',url:'https://www.viewland.jp/camera',linkText:'看飛龍觀即時影像',notes:'園方近日拍到山上樹木轉色。從展望台的即時攝影機可看當下山景與能見度。',statusUrl:'https://www.instagram.com/p/DgbT7CHmam3/'}
    },
    inari: {
      name: '伏見稻荷大社',
      report: {level:3,label:'紅綠相間',ja:'色づき・青葉混じり',when:'11/30 現場投稿',url:'https://weathernews.jp/koyo/report/16105/report_list.html',linkText:'看伏見稻荷現場照片',notes:'11/30 的參拜者回報已有不少轉色的樹，仍混有綠葉。照片列表分別列出稻荷山、車站周邊及境內的拍攝地點。'}
    },
    yasaka: {
      name: '八坂神社旁・圓山公園',
      report: {level:4,label:'旁邊圓山公園見頃',ja:'見ごろ',when:'12/1 京都市・圓山公園',url:'https://www.instagram.com/p/DgY3jaUElTN/',linkText:'看八坂神社與圓山公園實拍',notes:'京都市的紅葉色階取自八坂神社東側相連的圓山公園。照片是 11 月在神社與公園拍攝。'},
      navi: {url:'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1196',history:[1,2,2,3,3,4,4,4]}
    },
    eikando: {
      name: '永觀堂（禪林寺）',
      souda: {id: '0000152', condition: '見頃', shot: '11/30', usual: '11 月中旬～12 月上旬', notes: 'JR 東海在多寶塔、放生池與阿彌陀堂前參道都拍到已進入見頃的紅葉。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1192', history: [1, 2, 2, 3, 3, 4, 4, 4]},
      note: '2026 秋季寺寶展與夜間點燈至 12/6；12/7 起為日間一般參拜。'
    },
    kitano: {
      name: '北野天滿宮',
      souda: {id: '0000255', condition: '見頃', shot: '11/30', usual: '11 月中旬～12 月上旬', notes: '展望所望向本殿、苑內整體都是見頃；鶯橋一帶漸入見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1212', history: [1, 2, 2, 3, 3, 4, 4, 4]},
      note: 'もみじ苑公開到 12/6（日）為止，點燈 11/13–12/6。'
    },
    ryoanji: {
      name: '龍安寺',
      souda: {id: '0000274', condition: '見頃', shot: '12/01', usual: '11 月下旬～12 月上旬', notes: '石庭、鏡容池周邊都是見頃，池畔也看得到落葉鋪地的「散紅葉」；庫裡前的參道剛進入見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1218', history: [1, 1, 2, 3, 3, 4, 4, 4]}
    },
    obaiin: {
      name: '大德寺 黃梅院',
      report: {level:4, label:'方丈庭園見頃', ja:'見ごろ', when:'11/25 庭園現場回報', url:'https://www.instagram.com/p/DgJavZ-o6Dy/', linkText:'看庭園現場照片', notes:'11/25 的照片拍到方丈庭園已值觀賞期，表門庭園與直中庭也在轉紅。12/1 京都市的回報仍為見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1181', history: [1, 2, 2, 4, 4, 4, 4, 4]},
      note: '秋季特別公開 10/9–12/6。'
    },
    kiyomizu: {
      name: '清水寺',
      souda: {id: '0000064', condition: '見頃', shot: '12/01', usual: '11 月下旬～12 月上旬', notes: '本堂、本堂下方、放生池周邊、子安塔一帶都是見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1198', history: [1, 2, 3, 3, 4, 4, 4, 4]}
    },
    kifune: {
      name: '貴船神社',
      souda: {id: '0000422', condition: '終了近し', shot: '11/30', usual: '11 月上旬～下旬', notes: '本殿後方開始落葉；龍船閣、表參道落葉增加，接近尾聲。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1175', history: [2, 2, 3, 4, 4, 5, 5, 5]}
    },
    kurama: {
      name: '鞍馬寺',
      report: {level:5, label:'落葉中', ja:'落葉中', when:'11/30 楓況・12/1 現場投稿', url:'https://weathernews.jp/koyo/spot/26158/', linkText:'看鞍馬現場照片', notes:'11/30 Weathernews 回報鞍馬寺仍約有五至六成葉子。照片清單註明拍攝位置，包括鞍馬站、沿線與奧之院。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1174', history: [2, 2, 3, 4, 4, 4, 4, 5]}
    },
    shimogamo: {
      name: '下鴨神社（糺之森）',
      report: {level:3, label:'鳥居周邊見頃，森林仍有綠葉', ja:'色づき途中・一部見頃', when:'11/29 京阪電鐵現場拍攝', url:'https://www.facebook.com/okeihan.net/posts/1611125127720480/', linkText:'看糺之森現場照片', notes:'京阪電鐵拍到鳥居旁的楓葉已轉朱紅，糺之森內仍有綠、黃、紅等不同色澤。12/1 京都市回報為三至五分紅。'},
      navi: {url:'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1210',history:[1,1,1,2,3,3,3,3]}
    },
    shorinji: {
      name: '勝林寺',
      report: {level:4, label:'境內見頃，吉祥紅葉開始變色', ja:'見頃', when:'11/30 寺方早晨拍攝', url:'https://www.instagram.com/p/DgWEMKvkxj6/', linkText:'看寺方現場照片', notes:'寺方晨間實拍顯示境內見頃，吉祥紅葉才開始轉色。秋季特別公開至 12/6，從東門進入。'}
    },
    katsuoji: {
      name: '勝尾寺',
      report: {level:5,label:'開始褪色',ja:'色あせ始め',when:'12/2 16:10 JR 系統更新',url:'https://weathernews.jp/koyo/spot/26222/',linkText:'看勝尾寺現場照片',notes:'Weathernews 有註明日期的勝尾寺現場照片。較新的 Walkerplus／JR 系統在 12/2 下午回報開始褪色。',statusUrl:'https://koyo.walkerplus.com/detail/ar0727e13092/'},
      note: '特別夜間點燈至 11/29，本次行程可在白天賞楓。'
    },
    shinnyodo: {
      name: '真如堂（真正極樂寺）',
      souda: {id: '0000150', condition: '見頃', shot: '11/30', usual: '11 月中旬～12 月上旬', notes: '三重塔、參道、本堂旁都是見頃；本堂後方漸入見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1187', history: [2, 2, 2, 3, 4, 4, 4, 5]}
    }
  }
};

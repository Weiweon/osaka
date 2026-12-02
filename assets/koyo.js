/* 紅葉現況快照：不會自動更新，出發前請點各站連結看最新狀況與現場照片。
   主要來源（main）：JR 東海「そうだ 京都、行こう。」京都紅葉情報。工作人員到現場拍照並逐處註記，
     souda.id 可組成直接開啟該景點最新照片的連結；照片版權屬 JR 東海，手冊只放連結、不轉載。
   輔助來源（official）：京都市官方「京都観光Navi 紅葉だより」。依各寺社回報，每週二、五更新；
     history 對應 dates 的每一次更新，用來看這幾週的變化，也用於主要來源沒有收錄的景點。
     等級 1 青葉、2 色づき始め、3 三分〜五分、4 見ごろ、5 見頃すぎ。
   2026/12/02 查核；兩個來源結論不同時，畫面會同時列出。 */
window.TRIP_KOYO = {
  checked: '2026/12/02',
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
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1174', history: [2, 2, 3, 4, 4, 4, 4, 5]}
    },
    shinnyodo: {
      name: '真如堂（真正極樂寺）',
      souda: {id: '0000150', condition: '見頃', shot: '11/30', usual: '11 月中旬～12 月上旬', notes: '三重塔、參道、本堂旁都是見頃；本堂後方漸入見頃。'},
      navi: {url: 'https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1187', history: [2, 2, 2, 3, 4, 4, 4, 5]}
    }
  }
};

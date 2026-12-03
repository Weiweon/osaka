// Google 地圖單程查詢（11/30、12/3）。起點對應行程站點，未含停車及額外遊覽時間。
// coord 供手冊地圖標記使用；標 approx 的座標取自 OpenStreetMap 地標，導航仍以 query 為準。
// hoursLabel 是畫面上以紅色粗體顯示的營業時間；hours 則是篩選用的日本當地分鐘。
(() => {
  'use strict';
  const catalog = [{
    id: 'pokemonKyoto',
    name: '寶可夢中心京都店',
    query: '35.0034167,135.7583839',
    coord: [35.0034167, 135.7583839],
    website: 'https://shop.pokemon.co.jp/ja/shop/pokemoncenter-kyoto/',
    photo: 'assets/places/pokemon-kyoto.webp',
    photoSource: 'https://shop.pokemon.co.jp/ja/shop/pokemoncenter-kyoto/',
    photoCredit: '寶可夢中心官方網站',
    alt: '寶可夢中心京都店，鳳王與皮卡丘展示',
    hours: [10 * 60, 20 * 60],
    hoursLabel: '10:00–20:00',
    parking: 'pokemonKyoto',
    routes: {
      nishiki:     {mode:'walking', minutes:11},
      yasaka:      {mode:'walking', minutes:26},
      ikko:        {mode:'walking', minutes:40},
      kiyomizu:    {mode:'walking', minutes:44},
      shorinji:    {mode:'transit', minutes:31},
      kyotoStation:{mode:'transit', minutes:8},
      kitano:      {mode:'transit', minutes:29},
      inari:       {mode:'transit', minutes:41},
      delta:       {mode:'transit', minutes:27}
    }
  }, {
    id: 'nintendoOsaka',
    name: 'Nintendo OSAKA 大阪任天堂商店',
    query: '34.701789,135.4965763',
    coord: [34.701789, 135.4965763],
    website: 'https://www.nintendo.com/jp/officialstore/#osaka',
    hoursSource: 'https://www.nintendo.com/jp/officialstore/#osaka',
    entryGuide: {url:'https://www.lucua.jp/south-entry/',label:'LUCUA SOUTH・12/8 整理券與集合地點'},
    photo: 'assets/places/nintendo-osaka.jpg',
    photoSource: 'https://www.nintendo.com/jp/topics/article/fc5a4a4b-6a02-4389-9dce-e71bac75d97c',
    photoCredit: '任天堂官方開幕商品資料照',
    alt: 'Nintendo OSAKA 開幕時的任天堂角色商品',
    hours: [10 * 60, 20 * 60],
    hoursLabel: '10:00–20:00（含 12/8 週二）',
    details: 'LUCUA SOUTH 13 樓，與寶可夢中心大阪店在同一層樓。',
    note: '12/8 館方公告 10–13 樓發網路整理券，當天日本時間 08:00 開放領取。若已進樓層，建議和同層的寶可夢中心一次逛完，原則上不可重複入場。若人潮減少，館方可能改為自由入場。',
    parking: 'nintendoOsaka',
    routes: {
      glico:       {mode:'transit', minutes:18},
      juso:        {mode:'transit', minutes:19},
      pokemonOsaka:{mode:'walking', minutes:2, label:'與寶可夢中心大阪店同在 13 樓，步行約 2 分鐘（估計）'}
    }
  }, {
    id: 'nintendoKyoto',
    name: 'Nintendo KYOTO 京都任天堂商店',
    query: '35.0035271,135.768255',
    coord: [35.0035271, 135.768255],
    website: 'https://www.nintendo.com/jp/officialstore/#kyoto',
    photo: 'assets/places/nintendo-kyoto.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Nintendo_Kyoto_(PXL_20231226_063719920).jpg',
    photoCredit: 'IagoQnsi，CC BY 4.0',
    alt: 'Nintendo KYOTO 店內的任天堂角色商品',
    hours: [10 * 60 + 30, 20 * 60],
    hoursLabel: '10:30–20:00',
    details: '京都高島屋 S.C.［T8］7 樓。',
    note: '週末、假日等人潮較多時可能發放整理券，開店後在 7 樓店前領取。逛錦市場時可順路前往。',
    parking: 'nintendoKyoto',
    routes: {
      nishiki: {mode:'walking', minutes:6},
      yasaka:  {mode:'walking', minutes:14},
      kiyomizu:{mode:'walking', minutes:32},
      shorinji:{mode:'transit', minutes:25}
    }
  }, {
    id: 'eikando',
    name: '永觀堂（禪林寺）',
    query: '永観堂 禅林寺 京都市左京区永観堂町48',
    coord: [35.0148543, 135.7941588],
    website: 'https://www.eikando.or.jp/haikan.html',
    photo: 'assets/places/eikando.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Eikando,_Kyoto_-_Eikando7353.jpg',
    photoCredit: 'lumoplank，CC0；紅葉資料照',
    alt: '永觀堂寺院建築與紅葉',
    hours: [9 * 60, 16 * 60],
    windowsByDate: {'12/06': [[9 * 60, 16 * 60], [17 * 60 + 30, 20 * 60 + 30]]},
    hoursLabel: '日間 09:00–17:00（16:00 截止）；12/6 夜間 17:30–21:00（20:30 截止）',
    details: '2026 秋季寺寶展與夜間點燈都到 12/6。日間成人 ¥1,500；夜間中學生以上 ¥1,000。日夜分場，分別購票。12/7 起日間一般參拜成人 ¥1,000。',
    note: '12/6 清水寺會合後一起賞夜楓，從總門進場，請預留排隊時間。',
    parking: 'eikando',
    routes: {
      yasaka: {mode:'transit', minutes:22},
      nishiki: {mode:'transit', minutes:26},
      kiyomizu: {mode:'transit', minutes:42},
      shorinji: {mode:'transit', minutes:37}
    }
  }, {
    id: 'shinnyodo',
    name: '真如堂（真正極樂寺）',
    query: '真如堂 京都市左京区浄土寺真如町82',
    coord: [35.0212408, 135.7893337],
    website: 'https://shin-nyo-do.jp/info/',
    photo: 'assets/places/shinnyodo.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Shinnyodo,_Kyoto_-_Shinnyodo7781.jpg',
    photoCredit: 'lumoplank，CC0；楓葉資料照',
    alt: '真如堂參道的紅葉資料照',
    hours: [9 * 60, 15 * 60 + 45],
    hoursLabel: '09:00–16:00（15:45 截止受理）',
    details: '秋季收費期間，成人入山 ¥500，參觀本堂與庭園另 ¥500。',
    note: '紅葉期間寺方不開放境內停車。可搭公共交通，或從下鴨神社步行。若要賞楓 1 小時，請把往返時間一起算入。',
    parking: 'shinnyodo',
    routes: {
      nishiki:{mode:'transit', minutes:29},
      kiyomizu:{mode:'transit', minutes:38},
      shorinji:{mode:'transit', minutes:47},
      eikando:{mode:'walking', minutes:17},
      shimogamo:{mode:'walking', minutes:50}
    }
  }, {
    id: 'obaiin',
    name: '大德寺 黃梅院',
    query: '大徳寺 黄梅院 京都市北区紫野大徳寺町83-1',
    coord: [35.0417344, 135.7464814],
    approx: true,
    website: 'https://ja.kyoto.travel/event/single.php?event_id=8426',
    photo: 'assets/places/obaiin.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Obaiin_Daitokuji_(Kita-Ku_Kyoto)_SubTemple_hdsr_S5_14.jpg',
    photoCredit: 'Hyppolyte de Saint-Rambert，CC BY 4.0；庭院資料照',
    alt: '黃梅院庭院入口的資料照片，拍攝季節與楓況可能不同',
    availableDates: ['12/04','12/05','12/06'],
    hours: [10 * 60, 15 * 60 + 45],
    hoursLabel: '只到 12/6（日）：10:00 開始，15:45 截止受理',
    details: '秋季特別公開至 12/6（日）止。成人 ¥1,000，只收現金。',
    note: '12/5 龍安寺後前往大德寺境內參拜，請預留從停車場步行到黃梅院的時間。',
    parking: 'obaiin',
    routes: {kitano:{mode:'driving', minutes:7}}
  }, {
    id: 'ryoanji',
    name: '龍安寺',
    query: '龍安寺 京都市右京区龍安寺御陵下町13',
    coord: [35.033463, 135.7180884],
    website: 'https://www.kyoto-kankou.or.jp/info_search/3455',
    photo: 'assets/places/ryoanji.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:%E9%BE%8D%E5%AE%89%E5%AF%BA%E3%81%AE%E7%B4%85%E8%91%8901.jpg',
    photoCredit: 'くろふね，CC BY-SA 4.0；楓葉資料照',
    alt: '龍安寺楓葉與寺門的資料照片',
    hours: [8 * 60 + 30, 16 * 60 + 30],
    hoursLabel: '12 月 08:30–16:30',
    details: '成人 ¥600。鏡容池周邊可賞楓，也可參觀石庭。',
    note: '12/5 早上從大阪自駕前往，當日 08:30 開門。參觀石庭者停車免費 1 小時。',
    parking: 'ryoanji',
    routes: {
      kitano: {mode:'driving', minutes:6},
      nishiki:{mode:'driving', minutes:27},
      shorinji:{mode:'transit', minutes:56}
    }
  }, {
    id: 'katsuoji',
    name: '勝尾寺',
    query: '勝尾寺 大阪府箕面市粟生間谷2914-1',
    coord: [34.865138, 135.491614],
    website: 'https://osaka-info.jp/spot/katsuoji/',
    photo: 'assets/places/katsuoji.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Katsuo-ji_daruma.jpg',
    photoCredit: 'Chris Gladis，CC BY 2.0',
    alt: '大阪箕面勝尾寺的紅色勝運達摩奉納架',
    hours: [8 * 60, 16 * 60 + 30],
    windowsByDate: {'12/05': [[8 * 60, 17 * 60 + 30]]},
    hoursLabel: '08:00–17:00（16:30 最後入山），12/5 週六延至 18:00（17:30 最後入山）',
    details: '成人入山 ¥500，可參觀勝運達摩奉納架和弁天池。2026 年寺內夜楓已於 11/29 結束，本趟只安排白天前往。',
    note: '12/5、12/6 自駕必須先預約寺院車位，09:00–18:00 箕面山區部分道路單向通行。箕面萱野站至勝尾寺的阪急直達巴士約 20–25 分鐘，成人單程 ¥800，上車請用交通 IC 卡或專用乘車券。',
    parking: 'katsuoji',
    routes: {
      bakuro:{mode:'driving', minutes:53},
      hanshin:{mode:'driving', minutes:50},
      juso:{mode:'driving', minutes:39}
    }
  }, {
    id: 'shorinji',
    name: '勝林寺（東福寺塔頭）',
    query: '勝林寺 京都市東山区本町15丁目795',
    coord: [34.9800511,135.7737036],
    website: 'https://shourin-ji.org/schedule1/',
    photo: 'assets/places/shorinji.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:%E6%AF%98%E6%B2%99%E9%96%80%E5%A0%82_%E5%8B%9D%E6%9E%97%E5%AF%BA.jpeg',
    photoCredit: 'Skate-song，CC0',
    alt: '京都勝林寺的花手水，2022 年資料照片',
    hours: [10 * 60, 16 * 60],
    windowsByDate: Object.fromEntries(['12/07','12/08','12/09'].map(date => [date, [[10 * 60 + 30, 14 * 60]]])),
    hoursLabel: '至 12/6 秋季特別參拜 10:00–16:00 受理。12/7–9 寫經 10:30–14:00、坐禪 12:30',
    details: '賞楓與花手水預留 30 分鐘。秋季特別參拜成人 ¥800，從東門入場。12/7 起特別公開已結束，寺方僅公布體驗時段，散客當日可入庭的時間請先向寺方確認。',
    note: '一耕の宿步行約 24 分鐘，JR／京阪東福寺站步行約 8 分鐘。特別參拜期間寺內不供停車，其餘期間車位有限。',
    parking: 'shorinji',
    routes: {
      ikko:{mode:'walking', minutes:24},
      inari:{mode:'walking', minutes:31}
    }
  }, {
    id: 'kurama',
    name: '鞍馬寺',
    query: '鞍馬寺 仁王門 京都市左京区鞍馬本町',
    coord: [35.1143059,135.7729585],
    website: 'https://www.kuramadera.or.jp/',
    photo: 'assets/places/kurama.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Kurama-dera_sanmon.jpg',
    photoCredit: 'KENPEI，CC BY-SA 3.0',
    alt: '京都鞍馬寺仁王門',
    hours: [9 * 60, 16 * 60 + 15],
    hoursLabel: '本殿 09:00–16:15。纜車上行首班 08:40、下行末班 16:25',
    details: '愛山費 ¥500，纜車成人單程奉納金 ¥200。導航至山下仁王門，至本殿徒步上坡約 30 分鐘，回程亦須另計。',
    note: '貴船本宮到仁王門開車約 9 分鐘。請在關門前留足登山及回程時間，安排整段至少 90 分鐘，且須挪動當天後續行程。',
    parking: 'kurama',
    routes: {
      kifune:{mode:'driving', minutes:9},
      shimogamo:{mode:'driving', minutes:23},
      kitano:{mode:'driving', minutes:29},
      ikko:{mode:'driving', minutes:40}
    }
  }];
  const mainIds = new Set(['ryoanji','obaiin','eikando','pokemonKyoto','nintendoKyoto']);
  const destinations = catalog.filter(place => !mainIds.has(place.id));
  window.TRIP_PROMOTED = Object.fromEntries(catalog.filter(place => mainIds.has(place.id)).map(place => [place.id, place]));
  window.TRIP_OPTIONALS = destinations;

  function nearby(stops, timings, candidates = destinations, date = null) {
    const matches = [];
    for (const destination of candidates) {
      if (destination.availableDates && !destination.availableDates.includes(date)) continue;
      const windows = destination.windowsByDate?.[date] || [destination.hours || [0, 24 * 60]];
      const options = [];
      stops.forEach(({place}, index) => {
        const route = destination.routes[place];
        if (!route || !Number.isFinite(route.minutes) || route.minutes < 0 || route.minutes > 60) return;
        const timing = timings[index];
        if (!windows.some(([opens, closes]) =>
          timing.arrival + route.minutes < closes && timing.departure + route.minutes >= opens)) return;
        options.push({from:place, route, transfer:timing.role === 'transfer'});
      });
      // 優先從實際遊覽點出發；若只在此地轉車，也可列為備選起點。
      options.sort((a,b) => Number(a.transfer) - Number(b.transfer) || a.route.minutes - b.route.minutes);
      if (options.length) matches.push({destination, ...options[0]});
    }
    return matches;
  }

  // 全部彈性景點的建議參訪日：逐日（12/6 分兩組）套用 nearby 的規則，
  // 取「從實際遊覽點出發、單程最短」的那一天；同分時取較早的日期。
  // 依建議日、當日出發站順序、車程排序後編號為 彈1、彈2…；沒有順路日的排在最後。
  function plan(days, schedule, candidates = destinations) {
    const items = candidates.map(destination => {
      const options = [];
      for (const day of days) {
        const variants = [['friends', day]];
        if (day.alternate) variants.push(['jiawei', day.alternate]);
        if (day.backup) variants.push(['backup', day.backup]);
        for (const [group, route] of variants) {
          const stops = route.stops;
          const match = nearby(stops, schedule.calculate(day, group), [destination], day.date)[0];
          if (!match) continue;
          options.push({day:day.index, date:day.date, weekday:day.weekday, group, from:match.from, route:match.route,
            transfer:match.transfer, order:stops.findIndex(stop => stop.place === match.from)});
        }
      }
      const suggested = options.filter(option => option.group !== 'backup').sort((a,b) => Number(a.transfer) - Number(b.transfer) || a.route.minutes - b.route.minutes
        || a.day - b.day || Number(a.group === 'jiawei') - Number(b.group === 'jiawei'))[0] || null;
      return {destination, options, suggested};
    });
    const rank = item => item.suggested ? [item.suggested.day, item.suggested.order, item.suggested.route.minutes] : [99, 0, 0];
    items.sort((a,b) => { const x = rank(a), y = rank(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; });
    items.forEach((item, index) => { item.code = `彈${index + 1}`; });
    return items;
  }

  window.TRIP_OPTIONAL_PLACES = {nearby, plan, destinations};
})();

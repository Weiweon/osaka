// 2026/11/30 Google 地圖單程查詢。起點對應行程座標，終點使用店家公布的圖釘。
// coord 供手冊地圖標記使用；標 approx 的座標取自 OpenStreetMap 地標，導航仍以 query 為準。
// hoursLabel 是畫面上以紅色粗體顯示的營業時間；hours 則是篩選用的日本當地分鐘。
(() => {
  'use strict';
  const destinations = [{
    id: 'pokemonKyoto',
    name: '寶可夢中心京都店',
    query: '35.0034167,135.7583839',
    coord: [35.0034167, 135.7583839],
    website: 'https://shop.pokemon.co.jp/ja/shop/pokemoncenter-kyoto/',
    photo: 'assets/places/pokemon-kyoto.webp',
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
    photo: 'assets/places/nintendo-osaka.jpg',
    photoSource: 'https://www.nintendo.com/jp/topics/article/fc5a4a4b-6a02-4389-9dce-e71bac75d97c',
    photoCredit: '任天堂官方開幕商品資料照',
    alt: 'Nintendo OSAKA 開幕時的任天堂角色商品',
    hours: [10 * 60, 20 * 60],
    hoursLabel: '10:00–20:00',
    details: 'LUCUA SOUTH 13 樓，與寶可夢中心大阪店在同一層樓。',
    note: '週末、假日等人潮較多時可能發放整理券。12/8 逛寶可夢中心時可順路前往，請自行預留逛店及排隊時間。',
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
    details: '12/6–7 為寺方預定紅葉期，成人入山 ¥500；參觀本堂與庭園另 ¥500。',
    note: '紅葉期間寺方不開放境內停車，請搭公共交通。從錦市場來回需回原停車場取車；安排 1 小時賞楓時，須重新調整當日其他景點。12/8 前往會延後梅田和還車。',
    parking: 'shinnyodo',
    routes: {
      nishiki:{mode:'transit', minutes:29},
      kiyomizu:{mode:'transit', minutes:38},
      shorinji:{mode:'transit', minutes:47}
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
    availableDates: ['12/06'],
    hours: [10 * 60, 15 * 60 + 45],
    hoursLabel: '只到 12/6（日）：10:00 開始，15:45 截止受理',
    details: '秋季特別公開至 12/6（日）止。成人 ¥1,000，只收現金。',
    note: '適合西瓜、柏祥在北野天滿宮後前往。停留 1 小時與停車步行會壓縮後段清水寺參拜及 16:20 會合，須先調整；家偉白天在名古屋。',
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
    note: '12/6 北野天滿宮後自駕約 6 分；停留 1 小時需調整清水寺會合前的時間。12/7 前往會壓縮貴船與鞍馬；12/8 從勝林寺搭車前往會延後梅田及還車。',
    parking: 'ryoanji',
    routes: {
      kitano: {mode:'driving', minutes:6},
      nishiki:{mode:'driving', minutes:27},
      shorinji:{mode:'transit', minutes:56}
    }
  }];

  function nearby(stops, timings, candidates = destinations, date = null) {
    const matches = [];
    for (const destination of candidates) {
      if (destination.availableDates && !destination.availableDates.includes(date)) continue;
      const [opens, closes] = destination.hours || [0, 24 * 60];
      const options = [];
      stops.forEach(({place}, index) => {
        const route = destination.routes[place];
        if (!route || !Number.isFinite(route.minutes) || route.minutes < 0 || route.minutes > 60) return;
        const timing = timings[index];
        if (timing.arrival + route.minutes >= closes || timing.departure + route.minutes < opens) return;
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
        for (const group of day.alternate ? ['friends', 'jiawei'] : ['friends']) {
          const stops = group === 'jiawei' ? day.alternate.stops : day.stops;
          const match = nearby(stops, schedule.calculate(day, group), [destination], day.date)[0];
          if (!match) continue;
          options.push({day:day.index, date:day.date, weekday:day.weekday, group, from:match.from, route:match.route,
            transfer:match.transfer, order:stops.findIndex(stop => stop.place === match.from)});
        }
      }
      const suggested = [...options].sort((a,b) => Number(a.transfer) - Number(b.transfer) || a.route.minutes - b.route.minutes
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

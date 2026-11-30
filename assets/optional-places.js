// 2026/11/30 Google 地圖單程查詢。起點對應行程座標，終點使用店家公布的圖釘。
(() => {
  'use strict';
  const destinations = [{
    name: '寶可夢中心京都店',
    query: '35.0034167,135.7583839',
    website: 'https://shop.pokemon.co.jp/ja/shop/pokemoncenter-kyoto/',
    photo: 'assets/places/pokemon-kyoto.webp',
    alt: '寶可夢中心京都店，鳳王與皮卡丘展示',
    hours: [10 * 60, 20 * 60],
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
    name: '瑠璃光院',
    query: '瑠璃光院 京都市左京区上高野東山55',
    website: 'https://rurikoin.komyoji.com/',
    photo: 'assets/places/rurikoin.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:%E7%91%A0%E7%92%83%E5%85%89%E9%99%A2%E3%81%AE2%E9%9A%8E%E6%9B%B8%E9%99%A2%E3%81%AE%E7%B4%85%E8%91%89.jpg',
    photoCredit: '山本海行，CC BY-SA 4.0',
    alt: '瑠璃光院二樓書院與秋季楓葉',
    availableDates: ['12/07'],
    hours: [10 * 60, 16 * 60 + 30],
    details: '12/7 開放 10:00–17:00，16:30 截止入場。成人 ¥2,000，當天免預約，現場購票。',
    note: '錦市場 12:00 結束後直開約 28 分，另計取車、找車位、步行及排隊；如果參觀 1 小時，會壓縮貴船與接近 16:15 結束參拜的鞍馬寺，請視當天狀況調整。',
    alternative: {from:'nishiki', mode:'transit', minutes:47, note:'從錦市場搭大眾運輸約 47 分；需再回錦市場附近取車。'},
    parking: 'rurikoin',
    routes: {
      nishiki:{mode:'driving', minutes:28}
    }
  }, {
    name: 'Nintendo OSAKA 大阪任天堂商店',
    query: '34.701789,135.4965763',
    website: 'https://www.nintendo.com/jp/officialstore/#osaka',
    photo: 'assets/places/nintendo-osaka.jpg',
    photoSource: 'https://www.nintendo.com/jp/topics/article/fc5a4a4b-6a02-4389-9dce-e71bac75d97c',
    photoCredit: '任天堂官方開幕商品資料照',
    alt: 'Nintendo OSAKA 開幕時的任天堂角色商品',
    hours: [10 * 60, 20 * 60],
    details: 'LUCUA SOUTH 13 樓，營業時間 10:00–20:00；與寶可夢中心大阪店在同一層樓。',
    note: '週末、假日等人潮較多時可能發放整理券。12/8 逛寶可夢中心時可順路前往，請自行預留逛店及排隊時間。',
    routes: {
      glico:       {mode:'transit', minutes:18},
      juso:        {mode:'transit', minutes:19},
      pokemonOsaka:{mode:'walking', minutes:2, label:'與寶可夢中心大阪店同在 13 樓，步行約 2 分鐘（估計）'}
    }
  }, {
    name: 'Nintendo KYOTO 京都任天堂商店',
    query: '35.0035271,135.768255',
    website: 'https://www.nintendo.com/jp/officialstore/#kyoto',
    photo: 'assets/places/nintendo-kyoto.jpg',
    photoSource: 'https://commons.wikimedia.org/wiki/File:Nintendo_Kyoto_(PXL_20231226_063719920).jpg',
    photoCredit: 'IagoQnsi，CC BY 4.0',
    alt: 'Nintendo KYOTO 店內的任天堂角色商品',
    hours: [10 * 60 + 30, 20 * 60],
    details: '京都高島屋 S.C.［T8］7 樓，營業時間 10:30–20:00。',
    note: '週末、假日等人潮較多時可能發放整理券，開店後在 7 樓店前領取。逛錦市場時可順路前往。',
    routes: {
      nishiki: {mode:'walking', minutes:6},
      yasaka:  {mode:'walking', minutes:14},
      kiyomizu:{mode:'walking', minutes:32},
      shorinji:{mode:'transit', minutes:25}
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

  window.TRIP_OPTIONAL_PLACES = {nearby};
})();

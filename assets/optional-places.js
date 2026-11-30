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
  }];

  function nearby(stops, timings, candidates = destinations) {
    const matches = [];
    for (const destination of candidates) {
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

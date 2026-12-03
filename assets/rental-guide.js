(() => {
  'use strict';

  const airportShop = 'https://www.r-shinosaka.jp/shop/kansaikukou/';
  const returnShop = 'https://lp.trlosaka.co.jp/rent/030-s-izumisano/';
  const airportParking = 'https://www.kansai-airport.or.jp/access/parking';
  const video = 'https://youtu.be/OOpoSixaf-4';
  const frame = (seconds, alt, caption) => ({
    seconds,
    time: `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`,
    src: `assets/places/rental-kix-${seconds}.jpg`,
    alt,
    caption,
    url: `${video}?t=${seconds}`
  });

  window.TRIP_RENTAL_GUIDE = {
    videoUrl: `${video}?t=445`,
    title: '日本租車不煩惱　關西機場租車還車篇',
    author: '扁泥x冰淇淋的超chill旅遊美食生活',
    note: '07:25 從機場租車區出發。看到「連絡橋（市內）／TO CITY」就跟著綠牌，上橋後再依大鳥大社的導航選路。10:54 起是回機場還車的另一段，本次 12/8 請導航至泉佐野店。',
    mapUrl: 'https://www.r-shinosaka.jp/wp-content/uploads/2024/02/%E9%96%A2%E7%A9%BA_%E5%9C%B0%E5%9B%B3-3-scaled.jpg',
    mapLabel: 'Toyota 官方步行圖・第一航廈到取車櫃檯',
    frames: [
      frame(470, '高架橋前，同一面藍牌上有連絡橋與第 2 航廈的指示', '駛出租車區，先找路牌上的綠色「連絡橋（市內）」。左邊標有第 2 航廈、P5、P6。'),
      frame(492, '地面寫著連絡橋，前方路牌區分直走往市內與靠右回航廈', '沿地面「連絡橋」及左側直行箭頭前進；往右的箭頭通往航廈與飯店。'),
      frame(505, '斑馬紋分隔島前，直行車道上方標有 TO CITY', '在分隔島前續走左邊的直行車道，認「TO CITY」綠牌。'),
      frame(518, '距離 400 公尺的路口預告牌，正前方為連絡橋、兩側為機場設施', '這是提前 400 公尺的預告。正前方通往連絡橋，兩側另有碼頭、展望廳與航廈指示。'),
      frame(531, '跨道路的綠牌指向連絡橋，左側另有 U ターン路線', '到實際岔口，沿上方綠牌直行上橋；左側藍牌標「Uターン」。'),
      frame(574, '臨空交流道前的三面牌，分別通往阪神高速、泉佐野市區、關空道', '橋上先選路。左為阪神高速 4 號往大阪、神戶，中為 26 號往泉佐野、臨空城，右為 E71／E26 往大阪、和歌山。'),
      frame(599, '臨空交流道的實際分岔，影片車輛駛向左側阪神高速', '抵達「りんくう JCT」分流點。影片車輛選左側阪神高速 4 號，前往大鳥大社請對照當下導航選擇。'),
      frame(631, '泉大津附近的停車區及出口路牌', '鏡頭已切到阪神高速泉大津一帶，可見左側停車區和前方「泉大津 出口」標示。這段可用來辨認高速公路出口。'),
      frame(647, '收費站上方以紫色標 ETC 專用，綠色標一般車道', '進收費站前看車道上方顏色。有裝妥 ETC 卡且車機確認可用，才走紫色「ETC専用」，減速至時速 20 公里以下。沒帶 ETC 卡請依開放的「一般」或「サポート」指示。')
    ]
  };

  Object.assign(window.TRIP_PHOTOS, {
    rentalKix: {
      src: 'assets/places/rental-kix.jpg', caption: 'Toyota 關西空港店・Aero Plaza 1F',
      alt: 'Aero Plaza 一樓的 Toyota 租車櫃檯及綠色招牌',
      author: 'トヨタレンタリース新大阪', source: airportShop
    },
    rentalIzumisano: {
      src: 'assets/places/rental-izumisano.jpg', caption: 'Toyota 泉佐野店・還車門市',
      alt: '面向道路的白色門市與寫著泉佐野店的綠色招牌',
      author: 'トヨタレンタリース大阪', source: returnShop
    }
  });

  Object.assign(window.TRIP_PARKING, {
    rentalKix: {
      note: '從第一航廈 2F 經關西空港站，走到 Aero Plaza 再下一樓，約 3 分鐘。取車時到 Toyota 櫃檯辦手續，由門市指引至交車位。以下是親友另開車接送或等候時可用的公共車場。',
      source: airportShop,
      lots: [
        {
          name: '關西國際機場 P3 平面停車場', query: '関西国際空港 第3駐車場 P3',
          rate: '30 分內出場免費。一般期每 30 分 ¥180，首 24 小時最高 ¥2,520；旺季每 30 分 ¥240，最高 ¥3,360。',
          note: '靠近 Aero Plaza 南側，Toyota 官方步行圖有標出 P3。', source: airportParking
        },
        {
          name: '關西國際機場 P1 立體停車場', query: '関西国際空港 第1駐車場 P1',
          rate: '30 分內出場免費。一般期每 30 分 ¥220，首 24 小時最高 ¥3,080；旺季每 30 分 ¥300，最高 ¥4,200。',
          note: '3F 有連通道可到第一航廈 2F，再沿空港站方向前往 Aero Plaza。', source: airportParking
        }
      ]
    },
    rentalIzumisano: {
      note: '將租車直接駛入泉佐野店，由人員驗車。若訂單要求滿油，請先加油並保留收據。以下是提前到附近等候可用的計時車位，驗車及交鑰匙須在門市進行。',
      source: returnShop,
      lots: [
        {
          name: 'タイムズ羽倉崎駅前第3', query: 'タイムズ羽倉崎駅前第3 大阪府泉佐野市羽倉崎1-1',
          rate: '07:00–24:00 每 30 分 ¥100，00:00–07:00 每 60 分 ¥100，停車後 24 小時最高 ¥400。',
          note: '門市以南、羽倉崎站旁，24 小時營業。', source: 'https://btimes.jp/osaka/times/BUK0033626/'
        },
        {
          name: '臨空 Premium Outlets P3', query: 'タイムズりんくうプレミアム・アウトレット（P3） 泉佐野市りんくう往来南3',
          rate: '每 60 分 ¥400。平日當日最高 ¥400，週末、國定假日及特定日按時計費。',
          note: '臨空 Outlet 的 P3。等候結束後仍要將租車開回泉佐野店。', source: 'https://www.premiumoutlets.co.jp/rinku/service/'
        }
      ]
    }
  });
})();

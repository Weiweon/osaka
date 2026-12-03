// 普通車費率及使用條件。Google 地圖導向各停車場名稱、地址或官方入口座標。
window.TRIP_PARKING_CHECKED = '2026/11/30';
window.TRIP_PARKING = {
  "otori": {
    "note": "參拜時可先開到神社西側大鳥居，穿過鳥居後直行進入停車場。鳥居前的空地不能停車；若滿位，可改停 JR 鳳站北側。",
    "lots": [
      {
        "name": "大鳥大社 参拝者駐車場",
        "query": "大鳥大社 参拝者駐車場 堺市西区鳳北町1丁1-2",
        "rate": "參拜期間免費。",
        "note": "車輛請從西側大鳥居進入，依現場人員指引停放。",
        "source": "https://www.ootoritaisha.jp/access/"
      },
      {
        "name": "三井のリパーク 鳳駅北",
        "query": "三井のリパーク 鳳駅北 大阪府堺市西区鳳中町5丁182-5",
        "rate": "每 60 分 ¥200，入場後每 24 小時最高 ¥600。",
        "note": "在 JR 鳳站北側，11 個車位，24 小時可進出。",
        "source": "https://www.repark.jp/parking_user/time/result/detail/?park=REP0010647"
      }
    ]
  },
  "bakuro": {
    "hotel": "無館內停車場",
    "note": "12/4 到住宿時把車停在下列收費停車場，晚上搭車逛大阪，12/5 早上退房後回原處取車。",
    "source": "https://travel.rakuten.co.jp/HOTEL/179260/179260_std.html",
    "lots": [
      {
        "name": "タイムズ萩之茶屋2丁目第2",
        "query": "タイムズ萩之茶屋2丁目第2 大阪市西成区萩之茶屋2-10",
        "rate": "每 40 分鐘 ¥220；19:00–翌日 09:00 最高 ¥400，入場後每 24 小時最高 ¥900。",
        "note": "萩ノ茶屋站旁，5 個車位。24 小時可進出，不接受預約。12/4 下午就停車會另計 19:00 前的費用。",
        "source": "https://times-info.net/P27-osaka/C122/park-detail-BUK0071426/"
      },
      {
        "name": "タイムズ萩之茶屋3丁目",
        "query": "タイムズ萩之茶屋3丁目 大阪市西成区萩之茶屋3-10",
        "rate": "每 24 小時最高 ¥700，可重複適用。平日 07:00–21:00 每 10 分鐘 ¥220，其他時段及週末假日每 10 分鐘 ¥110。",
        "note": "萩之茶屋 3-10，5 個車位。24 小時可進出，不接受預約；12/4 下午停到 12/5 早上在首個 24 小時內。",
        "source": "https://times-info.net/P27-osaka/C122/park-detail-BUK0043667/"
      }
    ]
  },
  "hanshin": {
    "note": "12/5 是阪神現場賽事日。只看前三場可選按時間收費的仁川站前車場；從仁川站走賽馬場專用通道約 5 分鐘，另留從車位到站口的時間。",
    "source": "https://www.jra.go.jp/keiba/calendar2026/2026/12/1205.html",
    "lots": [
      {
        "name": "阪神競馬場 立体駐車場（JRA 直營）",
        "query": "阪神競馬場 立体駐車場 兵庫県宝塚市駒の町",
        "rate": "12/5 比賽日 ¥2,000／輛（含稅）",
        "note": "靠近場館。比賽日請跟隨停車入口指示，預留排隊及走到展示圈的時間。",
        "source": "https://www.jra.go.jp/facilities/race/hanshin/access/index.html"
      },
      {
        "name": "さらら仁川 地下駐車場",
        "query": "さらら仁川 地下駐車場 兵庫県宝塚市仁川北2丁目5-1",
        "rate": "07:00–23:00 每 15 分 ¥100。12/5 為特定日，當日上限 ¥3,000",
        "note": "仁川站東口旁，經過仁川交番後左轉進場。若 08:40 停到 11:10，約 ¥1,000。限高 2.1 公尺。",
        "source": "https://takarazuka-koueki.com/salala/access/"
      }
    ]
  },
  "lawson": {
    "note": "進 Lawson 購物可停門前；想看由良川鐵橋時，請移車到河畔公園，從園內觀景處欣賞。",
    "lots": [
      {
        "name": "ローソン 宮津由良店 店前駐車場",
        "query": "ローソン 宮津由良店 京都府宮津市由良深田221-2",
        "rate": "顧客短停，門市未公布費率或免費時限",
        "note": "買完東西就移車。若要停滿行程中的 1 小時，請先向店員詢問。",
        "source": "https://dpoint.docomo.ne.jp/map/7780_39552/"
      },
      {
        "name": "由良オリーブもみじ公園（安寿の里もみじ公園）駐車場",
        "query": "安寿の里もみじ公園 駐車場 京都府宮津市字石浦小字川尻336",
        "rate": "免費，約 30 格（昭文社旅遊指南）",
        "note": "宮津市列為自由入園，園區設有停車場，可從高處看鐵橋。12 月出發前請確認入口有無臨時管制。",
        "source": "https://www.mapple.net/spot/26011445/"
      }
    ],
    "source": "https://www.city.miyazu.kyoto.jp/site/citypro/12714.html"
  },
  "viewland": {
    "note": "導航到山麓站或智恩寺停車場，搭吊椅上飛龍觀。下山後步行到智恩寺，參拜結束再取車前往伊根。",
    "source": "https://www.viewland.jp/access/",
    "lots": [
      {
        "name": "天橋立ビューランド駐車場（山麓站前）",
        "query": "天橋立ビューランド 第1駐車場 山麓駅 京都府宮津市文珠",
        "rate": "普通車 ¥700，現金預付",
        "note": "吊椅售票處前，官方交通頁列 08:00–18:30。",
        "source": "https://www.viewland.jp/access/"
      },
      {
        "name": "天橋立智恩寺駐車場",
        "query": "天橋立智恩寺駐車場 京都府宮津市文珠466",
        "rate": "普通車 ¥700／日",
        "note": "步行到智恩寺約 1 分、到山麓站約 5 分。寺方列 08:00–17:00，請在關場前取車。",
        "source": "https://www.monjudo-chionji.jp/access/"
      }
    ]
  },
  "inecafe": {
    "note": "伊根三站可共用同一車位，步行逛舟屋再取車。兩個町營停車場都能 24 小時進出；行程抵達時，INE CAFE 與舟屋食堂已過營業時間。",
    "source": "https://www.town.ine.kyoto.jp/soshiki/kikakukanko/3/1/5/1870.html",
    "lots": [
      {
        "name": "伊根町 七面山駐車場",
        "query": "伊根町 七面山駐車場 京都府与謝郡伊根町平田505",
        "rate": "12/5（六）每 30 分 ¥300，入場即計費，24 小時上限 ¥5,000",
        "note": "到 INE CAFE 步行約 5 分鐘。從伊根浦公園方向進入，避開舟屋日和旁的狹窄住宅巷。",
        "source": "https://www.town.ine.kyoto.jp/soshiki/kikakukanko/3/1/5/53.html"
      },
      {
        "name": "伊根浦公園駐車場",
        "query": "伊根浦公園駐車場 京都府与謝郡伊根町平田",
        "rate": "12/5（六）每 30 分 ¥400。08:00–21:00 首 30 分免費，24 小時上限 ¥5,000",
        "note": "在觀光案內所旁，靠近舟屋食堂。可先停車，沿灣步行至舟屋日和約 7 分鐘。",
        "source": "https://www.town.ine.kyoto.jp/soshiki/kikakukanko/3/1/5/97.html"
      }
    ]
  },
  "ikko": {
    "hotel": "無館內停車場",
    "note": "12/7 晚上回來後，可把車停在下列計時車場，12/8 退房後繼續計費，逛完梅田再回京都取車。",
    "source": "https://www.expedia.co.jp/Kyoto-Hotels-Ikko-8.h42651582.Hotel-Information",
    "lots": [
      {
        "name": "うまモンminiパーキング",
        "query": "34.99176665,135.77825971",
        "rate": "08:00–20:00 每 30 分鐘 ¥200，日間最高 ¥1,200；20:00–翌日 08:00 每 60 分鐘 ¥200，夜間最高 ¥500。",
        "note": "在住宿同一街區，僅 2 位。若 12/7 約 21:40 停到 12/8 下午，兩個時段合計約 ¥1,700。",
        "source": "https://concept-kyoto.com/searchs/timepark/detail/?pno=1241"
      },
      {
        "name": "いまくまのパーキング",
        "query": "34.98798305,135.77929467",
        "rate": "08:00–20:00 每 30 分鐘 ¥100，日間最高 ¥600；20:00–翌日 08:00 每 60 分鐘 ¥100，夜間最高 ¥300。",
        "note": "位於住宿南側的今熊野日吉町，4 個車位。若 12/7 約 21:40 停到 12/8 下午，兩段合計約 ¥900。",
        "source": "https://concept-kyoto.com/searchs/timepark/detail/?pno=570"
      }
    ]
  },
  "inari": {
    "note": "先找參拜者第一停車場。若入口壅塞或暫停入場，可改停京阪伏見稻荷站西側，再步行前往。",
    "source": "https://inari.jp/access/",
    "lots": [
      {
        "name": "伏見稲荷大社 第一駐車場（參拜者用）",
        "query": "伏見稲荷大社 第一駐車場 京都市伏見区深草藪之内町",
        "rate": "普通車參拜期間免費。",
        "note": "僅供參拜使用；請依現場車流指引進出。",
        "source": "https://www.kyoto-kankou.or.jp/info_search/323"
      },
      {
        "name": "キョウテク 伏見稲荷駅西パーキング",
        "query": "キョウテク 伏見稲荷駅西パーキング 京都市伏見区深草フケノ内町1-1",
        "rate": "08:00–18:00 每 40 分 ¥200，日間最高 ¥500。12/6 週日早上停 2 小時為 ¥500。",
        "note": "24 小時可進出，10 格。入口在京阪車站西側。",
        "source": "https://kte.ne.jp/parking/伏見稲荷駅西パーキング/"
      }
    ]
  },
  "kitano": {
    "source": "https://kitanotenmangu.or.jp/access/",
    "note": "由南側一之鳥居正面右手邊進入參拜者停車場。神社舉辦祭典時可能停用，西側另有計時車場。",
    "lots": [
      {
        "name": "北野天満宮 参拝者専用駐車場",
        "query": "北野天満宮 参拝者専用駐車場 京都市上京区馬喰町",
        "rate": "參拜者停車場的收費區首小時 ¥600，之後每 30 分 ¥200，無上限，週末同價。",
        "note": "若有參加祈禱、參觀寶物殿或付費入苑，可向該處櫃檯領取 90 分鐘免費的 QR 停車券。",
        "source": "https://kitanotenmangu.or.jp/wp-content/uploads/2023/07/北野天満宮駐車場のご案内2.pdf"
      },
      {
        "name": "くるっとパーク北野天満宮西",
        "query": "くるっとパーク北野天満宮西 京都市上京区紙屋川町878",
        "rate": "12/6 週日 08:00–20:00 每 40 分 ¥200，日間最高 ¥900。停 1 小時 ¥400。",
        "note": "24 小時可進出，距天滿宮步行約 1 分鐘。",
        "source": "https://kyotopublic.or.jp/parking/search/detail/04ad2598-242c-4e28-9456-9826302a9010"
      }
    ]
  },
  "shimogamo": {
    "checked": "2026/12/02",
    "note": "西停車場位於神社西側；參拜後可步行至鴨川三角洲，再步行回來取車，費用按實際停車時間累計。祭典期間規則可能調整。",
    "source": "https://www.shimogamo-jinja.or.jp/access",
    "lots": [
      {
        "name": "下鴨神社 西駐車場",
        "query": "下鴨神社 西駐車場 京都市左京区下鴨泉川町59",
        "rate": "最初 1 小時 ¥500，之後每 30 分 ¥300。",
        "note": "神社西側，官方列 24 小時營業，祭典可能變動；露營車不能停放。",
        "source": "https://www.shimogamo-jinja.or.jp/access"
      },
      {
        "name": "タイムズ下鴨神社南",
        "query": "タイムズ下鴨神社南 京都市左京区",
        "rate": "每 40 分 ¥220，停車後 24 小時最高 ¥880。",
        "note": "附近收費停車場，費率與空位以入口標示為準。",
        "source": "https://times-info.net/P26-kyoto/C103/park-detail-BUK0046946/"
      }
    ]
  },
  "eikando": {
    "checked": "2026/12/02",
    "note": "11/11–12/6 寺方禁止私家車駛入或停於境內，建議搭公共交通；開車可停下列獨立停車場後步行。",
    "source": "https://www.eikando.or.jp/haikan.html",
    "lots": [
      {
        "name": "京都市岡崎公園駐車場",
        "query": "京都市岡崎公園駐車場 京都市左京区岡崎最勝寺町63",
        "rate": "08:00–20:00 每 30 分 ¥300；入庫後 24 小時上限平日 ¥1,200、週末假日 ¥1,800。",
        "note": "永觀堂官方建議的公營停車場，停車後須步行。",
        "source": "https://kyotopublic.or.jp/parking/search/detail/e3051111-f3b9-4cf7-a311-55736ab68b9b"
      },
      {
        "name": "タイムズ南禅寺",
        "query": "タイムズ南禅寺 京都市左京区南禅寺草川町70",
        "rate": "07:00–19:00 每 15 分 ¥400；19:00–翌日 07:00 每 60 分 ¥100。",
        "note": "30 個車位，24 小時營業，停車後須步行；費率依入口標示。",
        "source": "https://times-info.net/P26-kyoto/C103/park-detail-BUK0035766/"
      }
    ]
  },
  "nishiki": {
    "note": "12/7 車留在京都經濟中心，從寶可夢中心步行到市場。若另擇一日前來，可選下列市場周邊停車場。",
    "lots": [
      {
        "name": "タイムズ四条烏丸",
        "query": "タイムズ四条烏丸 京都市中京区元法然寺町678",
        "rate": "09:00–22:00 每 30 分 ¥440，該時段最高 ¥2,800。白天停滿 2 小時為 ¥1,760；步行往返會增加停車時間。",
        "note": "582 格，24 小時可進出；限高 2.1 公尺。",
        "source": "https://times-info.net/P26-kyoto/C104/park-detail-BUK0039504/"
      },
      {
        "name": "アミカーレ錦（錦市場商店街停車場）",
        "query": "京都錦市場商店街振興組合共同駐車場 京都市中京区西大文字町609",
        "rate": "普通車首小時 ¥500，之後每小時 ¥300，停 2 小時 ¥800。大型車首小時 ¥700。",
        "note": "入口在富小路通西側，14 格，10:00–17:00。單一合作店家消費滿 ¥500，可請店家在停車券蓋章享折扣。",
        "source": "https://www.kyoto-nishiki.or.jp/access/"
      }
    ]
  },
  "kifune": {
    "note": "兩處皆限停 2 小時，神社請遊客勿延長。行程排了 2 小時，請把從停車處走到神社以及回去牽車的時間一起算進去。",
    "lots": [
      {
        "name": "貴船神社 本宮駐車場",
        "query": "35.1220893,135.7633475",
        "rate": "每次 2 小時 ¥1,000。",
        "note": "離本宮最近。導航位置取自神社公布的停車場圖釘。",
        "source": "https://kifunejinja.jp/access/"
      },
      {
        "name": "貴船神社 奥宮駐車場",
        "query": "35.1283501,135.7651357",
        "rate": "每次 2 小時 ¥1,000。",
        "note": "入口在奧宮側。若先逛本宮，請預留步行往返的時間。",
        "source": "https://kifunejinja.jp/access/"
      }
    ]
  },
  "kurama": {
    "note": "鞍馬寺沒有寺方停車場。請停在山下的仁王門一帶，停車後再步行入寺。",
    "source": "https://www.kuramadera.or.jp/access.html",
    "lots": [
      {
        "name": "タイムズ鞍馬寺前",
        "query": "タイムズ鞍馬寺前 京都市左京区鞍馬本町283",
        "rate": "平日每 30 分 ¥330，當日最高 ¥500；週末、國定假日每 20 分 ¥330，當日最高 ¥700。",
        "note": "9 格，24 小時可進出。只接受非現金付款，請備妥信用卡或電子支付。",
        "source": "https://times-info.net/P26-kyoto/C103/park-detail-BUK0040658/"
      },
      {
        "name": "キョウテク 門前町パーキング",
        "query": "キョウテク 門前町パーキング 京都市左京区鞍馬本町234",
        "rate": "平日每 30 分 ¥250，當日最高 ¥800；週末、國定假日每 30 分 ¥300，當日最高 ¥1,000。",
        "note": "鞍馬站附近，8 格，24 小時可進出。",
        "source": "https://kte.ne.jp/parking/%E9%96%80%E5%89%8D%E7%94%BA%E3%83%91%E3%83%BC%E3%82%AD%E3%83%B3%E3%82%B0/"
      }
    ]
  },
  "delta": {
    "note": "兩處都在河畔西側。京都市出町停車場車位較多，停好後步行前往三角洲。",
    "lots": [
      {
        "name": "京都市出町駐車場",
        "query": "京都市出町駐車場 京都市上京区青龍町231",
        "rate": "每 30 分 ¥150；04:30 至翌日 01:00 最高 ¥1,250。停 1 小時 ¥300。",
        "note": "159 格，距三角洲約 400 公尺。01:00–04:30 無法進出。",
        "source": "https://kyotopublic.or.jp/parking/search/detail/f4d1ebe1-36b4-4680-b469-3c12056e9bdf"
      },
      {
        "name": "三井のリパーク 出町商店街東",
        "query": "三井のリパーク 出町商店街東 京都市上京区青龍町209-3",
        "rate": "每 30 分 ¥200，入場後 24 小時最高 ¥1,000；20:00 至翌日 10:00 最高 ¥500。",
        "note": "8 格，24 小時可進出，限高 2 公尺。",
        "source": "https://www.repark.jp/parking_user/time/result/detail/?park=REP0026041"
      }
    ]
  },
  "juso": {
    "source": "https://www.minamo-juso.com/",
    "note": "屋台村沒有顧客停車場。先在十三東街區停妥，再步行到淀川河堤。",
    "lots": [
      {
        "name": "パーキングプレイス十三東第１",
        "query": "パーキングプレイス十三東第1 大阪市淀川区十三東1-10-3",
        "rate": "08:00–21:00 每 20 分 ¥100，21:00–翌日 08:00 每小時 ¥100。依預定晚餐時段停 1 小時 ¥300。",
        "note": "24 小時內最高 ¥800，夜間最高 ¥400，各上限限用一次。僅 3 格，1 號限日本輕型車。",
        "source": "https://liepling.co.jp/parking/pp007/"
      },
      {
        "name": "エコロパーク 十三東第6",
        "query": "エコロパーク 十三東第6 大阪市淀川区十三東2-10-7",
        "rate": "一般日每 20 分 ¥200，6 小時最高 ¥900。活動日每 30 分 ¥500，無上限。",
        "note": "十三站東側，3 格。24 小時可進出，只收現金；入場前看是否標示活動日。",
        "source": "https://service.ecolocity.co.jp/park/coin-parking/4623/"
      }
    ]
  },
  "omo": {
    "hotel": "有館內收費停車場",
    "note": "12/8 開車來放行李，若依原行程隨即還車，只需按實際停留時間計費。下列兩處均先到先停，不接受預約。",
    "source": "https://hoshinoresorts.com/ja/hotels/omokansaiairport/access/",
    "lots": [
      {
        "name": "OMO関西空港 敷地内駐車場",
        "query": "OMO関西空港 by 星野リゾート 駐車場 泉佐野市りんくう往来北1-833",
        "rate": "每 30 分鐘 ¥200；24 小時最高 ¥800。",
        "note": "就在飯店內，共 17 個車位。只停 30 分鐘約 ¥200。",
        "source": "https://hoshinoresorts.com/ja/hotels/omokansaiairport/access/"
      },
      {
        "name": "NPC24Hりんくうタウン第3パーキング",
        "query": "NPC24Hりんくうタウン第3パーキング 泉佐野市りんくう往来北1-9",
        "rate": "每 30 分鐘 ¥100；首 12 小時最高 ¥600（一次），每 24 小時最高 ¥700（可重複）。",
        "note": "飯店官方標示步行約 3 分鐘，24 小時可進出，限高 2.1 公尺。",
        "source": "https://parking.npc-npc.co.jp/p/27/1290/OS00920000"
      }
    ]
  },
  "obaiin": {
    "note": "黃梅院在大德寺境內，停好車後步行前往；下列兩處均為附近計時車場。",
    "source": "https://ja.kyoto.travel/event/single.php?event_id=8426",
    "lots": [
      {
        "name": "タイムズ大徳寺前",
        "query": "タイムズ大徳寺前 京都市北区紫野東野町22",
        "rate": "每 40 分 ¥220，停車後 24 小時最高 ¥600。",
        "note": "10 個車位，24 小時營業；費率以現場公告為準。",
        "source": "https://times-info.net/P26-kyoto/C101/park-detail-BUK0045689/"
      },
      {
        "name": "キョウテク 大徳寺前パーキング",
        "query": "キョウテク 大徳寺前パーキング 京都市北区紫野上築山町24",
        "rate": "08:00–20:00 每 30 分 ¥100，日間最高 ¥700；20:00–08:00 每 60 分 ¥100，夜間最高 ¥300。",
        "note": "5 個車位，24 小時營業。",
        "source": "https://kte.ne.jp/parking/%E5%A4%A7%E5%BE%B3%E5%AF%BA%E5%89%8D%E3%83%91%E3%83%BC%E3%82%AD%E3%83%B3%E3%82%B0/"
      }
    ]
  },
  "ryoanji": {
    "note": "先使用龍安寺參拜者停車場；若滿位，備選車場在嵐電龍安寺站南側，停車後須步行。",
    "source": "https://www.kyoto-kankou.or.jp/info_search/3455",
    "lots": [
      {
        "name": "龍安寺 参拝者駐車場",
        "query": "龍安寺駐車場 京都市右京区龍安寺御陵下町13",
        "rate": "石庭參拜者免費停車 1 小時；超時規定請詢問現場。",
        "note": "限參拜者使用，參觀 1 小時需預留回車時間。",
        "source": "https://www.kyoto-kankou.or.jp/info_search/3455"
      },
      {
        "name": "三井のリパーク 龍安寺駅南",
        "query": "三井のリパーク 龍安寺駅南 京都市右京区谷口園町5-10",
        "rate": "每 40 分 ¥220；停車後 24 小時最高 ¥770，6 號車位最高 ¥550。",
        "note": "在龍安寺站南側，往寺院須步行，請依現場車位編號確認上限。",
        "source": "https://www.repark.jp/parking_user/time/result/detail/?park=REP0013360"
      }
    ]
  },
  "nintendoKyoto": {
    "checked": "2026/12/02",
    "note": "12/7 車留在京都經濟中心，逛完錦市場步行到高島屋，13:00 後步行回去取車。若直接開車到高島屋，可用下列兩處。高島屋消費滿 ¥5,000 可免費停 2 小時，請確認任天堂商店消費可否折抵。",
    "source": "https://www.takashimaya.co.jp/kyoto/departmentstore/access/",
    "lots": [
      {
        "name": "京都高島屋 直営駐車場（P2）",
        "query": "京都高島屋 駐車場 京都市下京区四条通河原町西入真町52",
        "rate": "入庫後首小時 ¥600，之後每 30 分 ¥300；停 1 小時 ¥600、2 小時 ¥1,200。高島屋消費滿 ¥5,000 免費 2 小時、滿 ¥50,000 免費 3 小時。",
        "note": "10:30–20:00，最晚 20:30 入庫；車輛限長 4.8、寬 1.9、高 2.1 公尺。滿車時會引導到同價的 P1 GOOD NATURE STATION 停車場。",
        "source": "https://www.takashimaya.co.jp/kyoto/departmentstore/sys_access.html"
      },
      {
        "name": "京都市鴨東駐車場",
        "query": "35.0041370,135.7724820",
        "rate": "07:00–翌 02:00 每 30 分 ¥250；停 1 小時 ¥500、2 小時 ¥1,000。沒有自動的當日上限，停很久可在出庫前到管理室買 24 小時券 ¥3,980。",
        "note": "四條大橋東側的市營停車場，24 小時，131 格；一般車位限高 1.55 公尺，只有 30 格可停 2.1 公尺以下的高頂車。營運方列距高島屋 390 公尺。導航位置取自營運方公布的座標。",
        "source": "https://kyotopublic.or.jp/parking/search/detail/4eb0e3cb-baaa-4df4-a719-ae3b543895f9"
      }
    ]
  },
  "pokemonKyoto": {
    "checked": "2026/12/02",
    "note": "12/7 先在京都經濟中心地下停車，搭電梯上 2 樓進寶可夢中心，接著步行逛錦市場、Nintendo KYOTO。13:00 離店後走回同一車場。兩處停車均按一般費率估算。",
    "source": "https://shop.pokemon.co.jp/ja/shop/pokemoncenter-kyoto/",
    "lots": [
      {
        "name": "くるっとパーク京都経済センター",
        "query": "35.0026800,135.7584300",
        "rate": "前 15 分免費；08:00–20:00 每 15 分 ¥300，入庫起 5 小時最高 ¥2,800。停 1 小時約 ¥900–1,200、2 小時約 ¥2,100–2,400（視前 15 分免費如何計算，官網未寫明）。",
        "note": "就在同一棟大樓的地下 1、2 樓，40 格，限高 2.1 公尺；05:30–24:00 可進出。導航位置取自營運方公布的座標。",
        "source": "https://kyotopublic.or.jp/parking/search/detail/b02ada1f-de9c-4c02-abbf-83a1c12202c4"
      },
      {
        "name": "ラクエ四条烏丸 駐車場",
        "query": "ラクエ四条烏丸 駐車場 京都市下京区四条通室町東入函谷鉾町101",
        "rate": "08:00–22:00 首小時 ¥600，之後每 30 分 ¥300；停 1 小時 ¥600、2 小時 ¥1,200。",
        "note": "四條通上的 LAQUE 四条烏丸，25 格；一般車位限高 1.55 公尺，高頂車位限高 2.0 公尺。館方表示不提供顧客停車折抵。",
        "source": "https://laque.jp/access"
      }
    ]
  },
  "shinnyodo": {
    "checked": "2026/12/02",
    "note": "寺方表示紅葉期禁止一般觀光車輛進入境內停車，並請遊客不要開車前來。門前只有約 15 格的計時車場，容易滿位；備選的岡崎公園車位多，但要步行近 20 分鐘。",
    "source": "https://shin-nyo-do.jp/access/",
    "lots": [
      {
        "name": "三井のリパーク 真正極楽寺真如堂",
        "query": "35.021955672248,135.78775968132",
        "rate": "12/7 週一：08:00–20:00 每 30 分 ¥200，日間最高 ¥500；停 1 小時 ¥400、2 小時 ¥500。週末單價相同，日間最高 ¥1,200。",
        "note": "寺門前的計時車場，14 格，24 小時；限高 2 公尺。附近道路狹窄。導航位置取自營運方公布的座標。",
        "source": "https://www.repark.jp/parking_user/time/result/detail/?park=REP0020588"
      },
      {
        "name": "京都市岡崎公園駐車場",
        "query": "35.0137640,135.7831840",
        "rate": "08:00–20:00 每 30 分 ¥300，平日入庫起 24 小時最高 ¥1,200；停 1 小時 ¥600、2 小時 ¥1,200。週末最高 ¥1,800。",
        "note": "平安神宮旁的市營地下停車場，506 格，07:30–23:00；限高 2.3 公尺。走到真如堂約 1.3 公里、近 20 分鐘，最後一段上坡（依座標估計）。導航位置取自營運方公布的座標。",
        "source": "https://kyotopublic.or.jp/parking/search/detail/e3051111-f3b9-4cf7-a311-55736ab68b9b"
      }
    ]
  },
  "nintendoOsaka": {
    "checked": "2026/12/02",
    "note": "12/8 是搭電車到梅田，車留在京都，不需要停車。若其他天開車來，可用大阪站城的兩處。LUCUA 消費滿 ¥5,000 可免費停 2 小時，任天堂商店是否適用請向店員確認。",
    "source": "https://osakastationcity.com/map/car/",
    "lots": [
      {
        "name": "サウスゲートビル地下駐車場 B4F",
        "query": "サウスゲートビルディング 駐車場 大阪市北区梅田3-1-1",
        "rate": "每 30 分 ¥360，白天沒有上限；停 1 小時 ¥720、2 小時 ¥1,440。",
        "note": "和 Nintendo OSAKA 同一棟大樓的地下 4 樓，約 60 格，限高 2.1 公尺；06:00–24:00，00:00–06:00 不能出庫。",
        "source": "https://osakastationcity.com/map/car/"
      },
      {
        "name": "大阪ステーションシティ駐車場",
        "query": "大阪ステーションシティ駐車場 大阪市北区梅田3丁目",
        "rate": "06:00–24:00 每 30 分 ¥310，入庫起 24 小時最高 ¥3,000；停 1 小時 ¥620、2 小時 ¥1,240。",
        "note": "車站西側的獨立停車場，約 640 格，24 小時；限高 2.1 公尺。車位多，但走到 LUCUA 南館約 8–10 分鐘（估計）。",
        "source": "https://osakastationcity.com/map/car/"
      }
    ]
  },
  "shorinji": {
    "checked": "2026/12/03",
    "source": "https://shourin-ji.org/",
    "note": "秋季特別參拜至 12/6，寺方公告期間內不提供汽車停車，請搭公共交通到東福寺站，再步行約 8 分鐘。其他期間寺方也表示車位有限。若自駕，以下兩處需步行入寺。",
    "lots": [
      {
        "name": "エコロパーク 東福寺第3駐車場",
        "query": "エコロパーク 東福寺第3駐車場 京都市東山区泉涌寺五葉ノ辻町13-2",
        "rate": "每 25 分 ¥220。24 小時上限平日 ¥1,000、週末假日 ¥700、活動日 ¥1,200。18:00–08:00 夜間上限 ¥300。",
        "note": "15 格。活動日適用哪一組上限，請看入口公告。",
        "source": "https://service.ecolocity.co.jp/park/coin-parking/5699/"
      },
      {
        "name": "三井のリパーク 東福寺駅前",
        "query": "三井のリパーク 東福寺駅前 京都市東山区本町12丁目228-23",
        "rate": "10/31–12/14 紅葉特別費率為每 30 分 ¥500，無當日上限。",
        "note": "東福寺站前，4 格，24 小時可進出。由車站步行至寺方約 8 分鐘。",
        "source": "https://www.repark.jp/parking_user/time/result/detail/?park=REP0025942"
      }
    ]
  },
  "katsuoji": {
    "checked": "2026/12/03",
    "source": "https://www.city.minoh.lg.jp/kankou/ippoutsuukoukisei2024.html",
    "note": "12/5、12/6 必須預約寺院車位。這兩天 09:00–18:00 府道 43 號的山荘風の杜至水壩下三岔路口僅能往北上山。回程依管制路線下山。若沒有車位，可改停箕面萱野站並轉搭巴士。",
    "lots": [
      {
        "name": "勝尾寺 マイカー専用駐車場",
        "query": "勝尾寺 駐車場 大阪府箕面市粟生間谷2914-1",
        "rate": "普通車約 ¥1,000／2 小時，延長收費依現場標示。",
        "note": "週末和指定日須由寺方頁面預約，無預約不能駛入。一般平日可直接入場，滿位時不得在山路排隊。",
        "source": "https://katsuo-ji-temple.or.jp/access/index.php#08"
      },
      {
        "name": "みのおキューズモール CENTER 駐車場（箕面萱野站）",
        "query": "みのおキューズモール CENTER駐車場 箕面市西宿1-15-30",
        "rate": "平日前 2 小時、週末前 1 小時免費，之後每 30 分 ¥200。平日當天上限 ¥1,000。",
        "note": "車停山下，走至箕面萱野站巴士總站換乘阪急巴士 30 系統，單程約 20–25 分鐘，另計候車與車資。",
        "source": "https://qs-mall.jp/minoh/access/"
      }
    ]
  }
};
window.TRIP_PARKING.keizaiParking = window.TRIP_PARKING.pokemonKyoto;

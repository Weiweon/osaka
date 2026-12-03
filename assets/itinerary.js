/* 已於 2026-11-23 對照去趣各日的景點順序及時間；12/5 與 12/6 依使用者指示交換。 */
/* hours 會以紅色粗體顯示在該站；只填手冊內已查核過的時間，hoursLabel 可改掉預設的「營業時間」字樣。 */
window.TRIP_PLACES = {
 kix:{name:'關西國際機場',query:'関西国際空港 第1ターミナル',coord:[34.4343322,135.2441973]},
 airportStation:{name:'關西空港站',query:'関西空港駅',coord:[34.4358892,135.243459]},
 rinkuStation:{name:'臨空城站',query:'りんくうタウン駅',coord:[34.410716,135.299559]},
 otori:{name:'大鳥大社',query:'大鳥大社 堺市',coord:[34.5362031,135.4605455]},
 bakuro:{name:'BAKURO - DOYANEN HOTELS',query:'DOYANEN HOTELS BAKURO',coord:[34.6465619,135.4995809]},
 glico:{name:'固力果跑跑人',query:'道頓堀グリコサイン',coord:[34.668926,135.5010546]},
 shinsaibashi:{name:'心齋橋筋商店街',query:'心斎橋筋商店街',coord:[34.6706744,135.5013256]},
 maruhana:{name:'和食自助餐廳 心齋橋 丸花',query:'蟹屋 丸花 心斎橋',coord:[34.6718408,135.5025668],approx:true},
 next:{name:'next shikaku',query:'ネクストシカク 大阪',coord:[34.6641594,135.5033151],website:'https://www.doguyasuji.or.jp/zh/shop/nextshikaku/'},
 tobita:{name:'飛田新地',query:'飛田会館 飛田新地 大阪市西成区山王3-1-13',coord:[34.6440745,135.5063879],approx:true},
 hanshin:{name:'阪神競馬場',query:'阪神競馬場 宝塚市駒の町1-1',coord:[34.7789941,135.3611273],website:'https://www.jra.go.jp/facilities/race/hanshin/'},
 lawson:{name:'Lawson Miyazu Yura',query:'Lawson Miyazu Yura 京都府宮津市由良221-2',coord:[35.5079573,135.2836731]},
 viewland:{name:'飛龍觀回廊',query:'天橋立ビューランド 飛龍観',coord:[35.552395,135.1815922],hoursLabel:'吊椅・單軌末班',hours:'冬季上山：吊椅 16:30、單軌 16:20；吊椅下山 16:50'},
 viewlandBase:{name:'天橋立 View Land 山麓站',query:'天橋立ビューランド 山麓駅',coord:[35.5557202,135.1839285]},
 chion:{name:'智恩寺',query:'智恩寺 天橋立',coord:[35.5578771,135.1845313]},
 inecafe:{name:'Ine Cafe',query:'INE CAFE 伊根町',coord:[35.6739163,135.2907332],website:'https://www.ine-kankou.jp/taste/ine-cafe',hours:'17:00 關門（16:30 最後點餐）'},
 ine:{name:'伊根舟屋',query:'伊根の舟屋',coord:[35.6749398,135.2894367],approx:true},
 funaya:{name:'舟屋食堂',query:'舟屋食堂 伊根',coord:[35.6758875,135.2879229],approx:true,website:'https://www.ine-kankou.jp/taste/funayasyokudou',hours:'16:00 關門（午餐 14:45 最後點餐）'},
 ikko:{name:'Ikkō 一耕の宿 8',query:'Shiki Homes Ikkō 一耕の宿 8 京都市東山区上馬町540-8',coord:[34.9917056,135.7787873]},
 nishiki:{name:'錦市場',query:'錦市場 京都市中京区',coord:[35.0050244,135.7655699],website:'https://www.kyoto-nishiki.or.jp/stores/',hours:'各店不同，多數約 09:00–10:00 開門'},
 shimogamoParking:{name:'下鴨神社西停車場',query:'下鴨神社 西駐車場 京都市左京区下鴨泉川町59',coord:[35.0389778,135.7730068]},
 shimogamo:{name:'下鴨神社',query:'下鴨神社 京都市左京区下鴨泉川町59',coord:[35.0389778,135.7730068],website:'https://www.shimogamo-jinja.or.jp/',hours:'樓門 06:30–17:00；河合社 16:30 關門'},
 shorinji:{name:'勝林寺',query:'勝林寺 京都市東山区本町15丁目795',coord:[34.9800511,135.7737036],website:'https://shourin-ji.org/schedule1/',hoursLabel:'參拜時間',hours:'12/8 寫經・寫佛 10:30–14:00、坐禪 12:30；10:00 一般參拜是否開放待確認'},
 inari:{name:'伏見稻荷大社',query:'伏見稲荷大社',coord:[34.9675192,135.7797101]},
 kitano:{name:'北野天滿宮',query:'北野天満宮',coord:[35.0304752,135.7349176]},
 kiyomizu:{name:'清水寺（仁王門）',query:'清水寺 仁王門 京都',coord:[34.994917,135.783707]},
 yasaka:{name:'京都八坂神社',query:'八坂神社 京都',coord:[35.0036027,135.7782611]},
 kifune:{name:'貴船神社',query:'貴船神社 京都',coord:[35.1218892,135.7629362]},
 kurama:{name:'鞍馬寺',query:'鞍馬寺 仁王門 京都',coord:[35.1143059,135.7729585],hoursLabel:'參拜時間',hours:'一般參拜至 16:15'},
 delta:{name:'鴨川三角洲',query:'鴨川デルタ 京都',coord:[35.0301227,135.7717415]},
 juso:{name:'淀川つつみ市 ミナモ十三 屋台村テイクアウト',query:'ミナモ十三 屋台村',coord:[34.7182828,135.4867807],approx:true,website:'https://minamo-juso.com/',hours:'多數攤位平日 14:00 或更晚開店'},
 umeda:{name:'大阪梅田（阪急）',query:'大阪梅田駅 阪急',coord:[34.7054194,135.4983721]},
 links:{name:'LINKS UMEDA',query:'LINKS UMEDA',coord:[34.7044504,135.4961926],website:'https://links-umeda.jp/',hoursSource:'https://global.yodobashi/news/2199/',hoursLabel:'12/8（週二）營業時間',hours:'1–7 樓購物 10:00–21:00；B1 食品區 09:30–22:00，B1 美食橫丁 11:00–24:00；8 樓餐廳 11:00–23:00，最後點餐 22:30。個別店舖可能不同。'},
 pokemonOsaka:{name:'寶可夢中心大阪店',query:'ポケモンセンターオーサカ 大阪市北区梅田3-1-1 ルクア サウス 13F',coord:[34.7018579,135.4964699],website:'https://shop.pokemon.co.jp/ja/shop/pokemoncenter-osaka/',hoursSource:'https://shop.pokemon.co.jp/ja/shop/pokemoncenter-osaka/',hoursLabel:'12/8（週二）營業時間',hours:'10:00–20:00（LUCUA SOUTH 13 樓）',entryGuide:{url:'https://www.lucua.jp/south-entry/',label:'12/8 樓層整理券・08:00 起領取'}},
 yodobashi:{name:'友都八喜相機多媒體 梅田店',query:'ヨドバシカメラ マルチメディア梅田',coord:[34.7044504,135.4961926],approx:true,website:'https://www.yodobashi.com/ec/store/0081/',hoursSource:'https://global.yodobashi/stores/yodobashi_camera/umeda/',hoursLabel:'12/8（週二）營業時間',hours:'電器賣場 09:30–22:00。'},
 lucua:{name:'LUCUA Osaka',query:'LUCUA Osaka',coord:[34.7027134,135.494765],approx:true,website:'https://www.lucua.jp/',hoursSource:'https://www.lucua.jp/zh-tw/information/',hoursLabel:'12/8（週二）營業時間',hours:'LUCUA、LUCUA 1100 購物 10:30–20:30；南館購物 10:00–20:00。餐飲一般 11:00–23:00，南館 14、16 樓至 22:00，個別店舖可能不同。'},
 omo:{name:'關西機場 OMO 酒店 by 星野集團',query:'OMO5関西空港 by 星野リゾート',coord:[34.4103473,135.3009275]},
 outlet:{name:'臨空城 Outlet',query:'りんくうプレミアムアウトレット',coord:[34.406291,135.2952273],website:'https://www.premiumoutlets.co.jp/rinku/information/info216.html',hoursSource:'https://www.premiumoutlets.co.jp/rinku/information/info216.html',hoursLabel:'12/8（週二）營業時間',hours:'購物、Main Side 1 樓與 Seaside 3 樓美食區 10:00–20:00；餐廳 11:00–21:00，部分咖啡店 09:30–20:00。最後點餐依各店。'},
 kyotoStation:{name:'京都站',query:'京都駅 新幹線',coord:[34.9861909,135.7600629]},
 nagoyaStation:{name:'名古屋站',query:'名古屋駅 新幹線',coord:[35.172602,136.882131]},
 tsurumai:{name:'JR 鶴舞站（公園口）',query:'JR 鶴舞駅 公園口 名古屋',coord:[35.15574,136.91679]},
 hall:{name:'吹上 Hall・名古屋展場',query:'吹上ホール 名古屋市千種区吹上2-6-3',coord:[35.158231,136.929696],hoursLabel:'展覽開放',hours:'12/6（日）11:00–16:00'}
};
Object.assign(window.TRIP_PLACES, {
  rentalKix:{name:'Toyota 租車・關西空港店',query:'トヨタレンタカー 関西空港店 エアロプラザ1F',coord:[34.4362827,135.2424838],hours:'08:00–20:00',website:'https://www.r-shinosaka.jp/shop/kansaikukou/'},
  rentalIzumisano:{name:'Toyota 租車・泉佐野店',query:'トヨタレンタカー 泉佐野店 泉佐野市松原1-2990-1',coord:[34.403434,135.302206],hours:'08:00–20:00',website:'https://lp.trlosaka.co.jp/rent/030-s-izumisano/'},
  gojozaka:{name:'五條坂・下車步行處',query:'五条坂 バス停 京都',coord:[34.99436,135.77663]},
  keizaiParking:{name:'京都經濟中心地下停車場',query:'くるっとパーク京都経済センター',coord:[35.00268,135.75843]},
  kixRefund:{name:'關西機場 T1・4F 退稅審核',query:'関西国際空港 第1ターミナル 国際線出発 4階',coord:[34.4353,135.2439],approx:true,website:'https://www.customs.go.jp/kaigairyoko/taxrefund/map.htm'},
  kixCash:{name:'關西機場 T1・3F 現金退稅',query:'CASH JAPAN 関西空港 第1ターミナル 国際線出国後 3F',coord:[34.4346,135.2453],approx:true,website:'https://prtimes.jp/main/html/rd/p/000000422.000045236.html'}
});
for (const [id, p] of Object.entries(window.TRIP_PROMOTED)) {
  window.TRIP_PLACES[id] = {name:p.name,query:p.query,coord:p.coord,approx:p.approx,website:p.website,hours:p.hoursLabel,hoursLabel:'開放時間'};
}
window.TRIP_PLACES.nagoyaMeal = window.TRIP_NAGOYA_MEAL;
const visit = (place, note='', timing={}) => ({place,note,...timing});
const start = (place,note) => visit(place,note,{role:'start'});
const end = (place,note) => visit(place,note,{role:'end'});
const info = (text, guide) => ({type:'info',text,guide});
const warning = text => ({type:'warning',text});
const seaCoast = [
  visit('lawson','在宮津由良休息、補給。晚餐建議先準備，伊根兩間餐廳都較早收店。'),
  visit('viewland','冬季吊椅最後上山 16:30、下山 16:50。上下山各約 6 分鐘，購票與排隊另計。'),
  visit('chion','由山麓站步行前往，參拜後回原停車場取車。'),
  visit('inecafe','最後點餐 16:30、17:00 關店。依表抵達已過點餐時間，一小時可留給海濱外景。'),
  visit('ine','沿海邊步行看舟屋，留意天色及住戶私人區域。'),
  visit('funaya','16:00 關門，午餐最後點餐 14:45。此時段可看外觀，晚餐請在其他營業店家解決。'),
  end('ikko','回停車處取車後開往京都，抵達後入住。')
];
const meetup = '16:00 在清水寺仁王門會合';
const kiyoEvening = [
  visit('eikando','兩組一起賞夜楓。17:30 開始，20:30 最後入場、21:00 閉門。夜間票與日間票分開，夜間中學生以上 ¥1,000。',{stay:60,notBefore:'17:30'}),
  end('ikko','一起搭巴士、步行返回京都住宿。')
];
window.TRIP_DAYS = [
  {index:1,date:'12/04',weekday:'五',start:'12:00',title:'抵達關西，開始大阪散策',area:'關西機場 · 堺 · 大阪',summary:'關西機場領 SIM → Toyota 關西空港店 → 大鳥大社 → 大阪市區 → 飛田新地 → BAKURO',notes:[
    info('IT284 預計 10:45 抵達。以 12:00 入境後開始領卡估算，13:00 在 Aero Plaza 1 樓辦理取車。備妥駕照正本、日文譯本和護照。'),
    info('大阪市區先把車停在 BAKURO 附近，晚上全程搭車及步行。丸花已預約 19:30，請準時入席。')
  ],stops:[visit('kix','第一航廈出關後到車站 2F 閘口外領 HanaCell。領卡及整理行李預留 55 分鐘。',{stay:55,pickup:true}),
    visit('rentalKix','從關西空港站繼續往 Aero Plaza，搭電梯下 1 樓到 Toyota 櫃台。13:00 辦理取車，預留 30 分鐘驗車、調座椅及設定導航。',{stay:30,notBefore:'13:00'}),
    visit('otori'),visit('bakuro','入住或寄放行李，在住宿附近停妥車輛。'),visit('glico'),visit('shinsaibashi','逛街 1 小時後，可在附近自由活動；19:28 步行前往丸花。',{departAt:'19:28'}),
    visit('maruhana','已預約 12/4（五）19:30，請準時入席。',{notBefore:'19:30'}),visit('next'),
    visit('tobita','位置以飛田會館附近為參考。請尊重住戶與工作人員，現場避免拍攝。'),end('bakuro','步行回飯店，隔天從原停車處取車。')]},
  {index:2,date:'12/05',weekday:'六',start:'07:10',title:'龍安寺、黃梅院與京都海岸',area:'京都洛西・洛北 · 天橋立 · 伊根',summary:'BAKURO → 龍安寺 → 大德寺黃梅院 → 宮津由良 → 天橋立 → 伊根 → 京都住宿',notes:[
    info('07:10 從大阪退房出發，龍安寺冬季 08:30 開門，黃梅院 10:00 開門。黃梅院此次秋季特別公開至 12/6，成人 ¥1,000，只收現金。'),
    warning('保留海岸各站順序及一小時停留，預估 16:54 才到 INE CAFE，已過最後點餐；舟屋食堂也已打烊。可在宮津先補給，晚餐另作安排。')
  ],stops:[start('bakuro','先退房、取車。'),visit('ryoanji','鏡容池、石庭與寺門紅葉。',{notBefore:'08:30'}),
    visit('obaiin','停好車後步行至黃梅院。10:00 開門，15:45 截止受理。',{notBefore:'10:00'}),...seaCoast],
    backup:{start:'07:55',title:'賽馬備案・阪神競馬、天橋立與伊根',area:'阪神 · 天橋立 · 伊根',summary:'BAKURO → 阪神競馬場（看完 3R）→ 宮津由良 → 天橋立 → 伊根 → 京都住宿',notes:[
      info('07:55 從住宿退房取車。約 08:39 抵達競馬場，進場先看展示圈，預計看完 3R 後 11:10 離開。'),
      warning('按此備案約 17:19 到 INE CAFE、19:27 到舟屋食堂，兩處皆已關門。前往京都海岸前請確認冬季道路狀況。')
    ],stops:[start('bakuro','退房並從住宿附近停車處取車。'),visit('hanshin','先到展示圈看馬，預計看第 1 至 3 場。',{role:'race',departAt:'11:10',raceInfo:true}),...seaCoast]}},
  {index:3,date:'12/06',weekday:'日',start:'06:50',title:'京都散策・永觀堂夜楓',area:'京都・伏見・東山',summary:'伏見稻荷 → 北野天滿宮 → 回住宿停車 → 八坂神社 → 清水寺 16:00 會合 → 永觀堂夜楓',notes:[
    info('京都組 06:50 出發，伏見稻荷和清水寺各留 2 小時。參拜八坂神社後，走二年坂、三年坂方向上清水寺。'),
    info('16:00 請到清水寺仁王門等家偉。夜楓是最後一晚，兩組一起前往永觀堂。')
  ],stops:[start('ikko','取車出發，提早參拜伏見稻荷。'),visit('inari','參拜本殿與千本鳥居。',{stay:120}),visit('kitano'),
    visit('ikko','回住宿附近停好車，休息 1 小時後步行出發。'),visit('yasaka','先參拜八坂神社，再步行前往清水寺。'),
    visit('kiyomizu','14:00–16:00 參拜，16:00 前走回仁王門。',{stay:120,notBefore:'14:00',departAt:'16:13',meetup}),...kiyoEvening],
    alternate:{start:'08:00',title:'家偉・名古屋玩具展與永觀堂夜楓',area:'京都 · 名古屋 · 京都東山',summary:'京都 → JR 鶴舞 → 吹上 Hall 2F → 名古屋鰻魚飯外帶 → 清水寺 16:00 會合 → 永觀堂',notes:[
      warning('12/6 名古屋處理未爆彈，09:30 起地下鐵櫻通線（太閤通－今池）、東山線（榮－池下）部分停駛，直到市府宣布解除。往返展場都走 JR 中央本線、鶴舞公園口與步行路線。'),
      info('帶台灣零食及日圓現金給設計師。11:00–14:00 留在展場，回程只安排預約取餐。若想多留 9 分鐘會合緩衝，可事前取消取餐，直接從 JR 月台轉 14:49 のぞみ35號，15:23 抵京都。當天早班 07:00 左右開始發排隊整理券，依本行程抵達時到隊尾。')
    ],stops:[start('ikko','帶台灣零食、日本現金與已準備的車票。'),visit('kyotoStation','08:45 搭のぞみ2號至名古屋，預計 09:19 到。',{role:'transfer',stay:20}),
      visit('nagoyaStation','跟隨 JR 在來線／中央本線 CF 標示，到鶴舞站。',{role:'transfer',stay:12}),visit('tsurumai','09:38 到 JR 鶴舞站。從公園口出站，走一般道路到吹上 Hall。',{role:'transfer',stay:0}),
      visit('hall','早到先於 1F 樓梯旁依序排隊，展場在 2F 第 1 Fashion 展示場。11:00–14:00 逛展。',{stay:180,notBefore:'11:00'}),
      visit('tsurumai','14:29 搭中央本線區間快速，途經金山，14:37 到名古屋。在來線第 2 月台往名古屋。',{role:'transfer',stay:7}),
      visit('nagoyaMeal','建議事前電話訂 14:43 取餐；只留 3 分鐘領餐。如果進店要排隊，優先搭車並通知京都組。',{stay:3}),
      visit('nagoyaStation','到月台後搭 14:58 のぞみ407號，15:32 到京都。便當在車上享用。',{role:'transfer',stay:4}),
      visit('kyotoStation','從月台到計程車乘車處，搭車往五條坂，再步行上坡到仁王門。要在 16:00 會合僅有約 1 分鐘餘裕；若晚點請立即聯絡。',{role:'transfer',stay:0}),
      visit('kiyomizu','到仁王門與西瓜、柏祥會合。',{role:'meeting',departAt:'16:13',meetup}),...kiyoEvening]}},
  {index:4,date:'12/07',weekday:'一',start:'09:35',title:'京都寶可夢、錦市場與任天堂',area:'四條烏丸 · 貴船 · 下鴨 · 大阪十三',summary:'京都寶可夢中心 10:00 → 錦市場 → Nintendo KYOTO 13:00 離開 → 貴船 → 下鴨神社 → 鴨川三角洲 → 大阪十三',notes:[
    info('上午三站共用京都經濟中心地下停車場。先在 2 樓逛寶可夢，再徒步經錦市場到高島屋 T8 的 Nintendo KYOTO。13:00 離店步行取車。'),
    warning('下鴨神社先逛河合社（16:30 關閉）與樓門內（17:00 關閉），餘下時間走糺之森，再走去鴨川三角洲。晚到時先看當日開門情況。')
  ],stops:[start('ikko','開車到京都經濟中心，預留停車、上樓與開店前緩衝。'),
    visit('pokemonKyoto','10:00 入店，逛 30 分鐘。',{stay:30,notBefore:'10:00'}),visit('nishiki','從市場西側往高島屋方向逛 2 小時，店家各自營業。',{stay:120}),
    visit('nintendoKyoto','搭電梯到 T8 7 樓，預計 13:00 離店。若遇整理券或排隊，請以取車時間為準。',{stay:13}),
    visit('kifune','停留 2 小時，包含往返停車處的步行。',{stay:120}),visit('shimogamo','先看河合社、樓門內，再走糺之森。車子留在西停車場。'),
    visit('delta','沿河散步後回下鴨神社西停車場取車。'),visit('juso','晚間營業情況依個別攤位。'),end('ikko','開車回京都住宿。')]},
  {index:5,date:'12/08',weekday:'二',start:'08:15',title:'梅田購物與臨空城還車',area:'京都 · 大阪梅田 · 泉佐野 · 臨空城',summary:'退房 → 大阪梅田 → LINKS → 寶可夢中心大阪 → 友都八喜 → LUCUA → 京都取車 → OMO → Toyota 泉佐野店 → Outlet',notes:[
    info('08:00（日本時間）在飯店先上網領 LUCUA SOUTH 10–13 樓入場整理券，再辦退房、08:15 出發。有當天有效的指定店鋪整理券也可進樓層，無須重複領取。行李經住宿同意可寄放，或預先放進車內遮蔽處，逛完梅田再回來取。', window.TRIP_PLACES.pokemonOsaka.entryGuide),
    warning('按三間商場各逛一小時估算，約 17:17 到泉佐野店，較原訂單參考的 17:00 晚 17 分鐘。若訂單仍是 17:00，請把梅田購物提早約半小時結束，或先向泉佐野店確認延時。')
  ],stops:[start('ikko','辦好退房後出發，租車留京都。'),visit('umeda','抵達阪急大阪梅田站後，預留 5 分鐘辨認出口。',{stay:5}),
    visit('links','預計 09:32 到，可先逛已開門的 B1 食品區；10:00 上樓購物。',{notBefore:'10:00'}),visit('pokemonOsaka','LUCUA SOUTH 13 樓，停留 30 分鐘。12/8 館方公告樓層採網路整理券，叫號後依指示入場；若已過叫號，可到南館 14 樓入口出示樓層券。人潮疏散後可能改自由入場。',{stay:30}),
    visit('yodobashi'),visit('lucua','購物結束後走到 JR 大阪站回京都。'),visit('ikko','回原停車處領行李、取車。',{stay:10,role:'pickup'}),
    visit('omo','中途入住或寄放行李 30 分鐘。',{stay:30}),visit('rentalIzumisano','請直接到店交車，備好加油收據、車鑰匙及 ETC 卡，預留 20 分鐘驗車。',{stay:20}),
    visit('outlet','一般商店 20:00 關門，購物時間取 3 小時與實際剩餘營業時間的較短者。',{stay:180,closesAt:'20:00'}),end('omo','從 Outlet 步行回飯店。')]},
  {index:6,date:'12/09',weekday:'三',start:'07:45',title:'關西機場退稅，帶著回憶返家',area:'臨空城 · 關西機場 T1',summary:'OMO → 關西機場第一航廈 → 4F 海關退稅審核、報到托運 → 安檢及出境 → 3F 現金退稅 → 登機',notes:[
    info('IT285 預計 11:30 起飛。台灣虎航使用第一航廈，當天請看航班看板。想把免稅品放進托運行李，先保留物品在手邊，做完海關審核再交運。')
  ],stops:[start('omo','預留等車與站內移動時間。'),visit('kix','進第一航廈後上 4 樓。',{role:'transfer',stay:0}),
    visit('kixRefund','備好護照、免稅商品與購買資料，在報到櫃台 B 或 F 附近的免稅手續機辦理。綠色結果可繼續；紅色結果先帶商品給海關檢查。',{stay:25}),
    visit('kixCash','選現金且店家支援 CASH JAPAN 的旅客，帶購物時使用的護照至 3 樓出境後櫃台或機台；若商店另發 QR Code 也請備妥。退信用卡或原支付方式依購物店家操作；領完錢依登機證前往登機口。',{stay:15,taxGuide:true})]}
];

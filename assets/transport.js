/* 日本當地時間。行車為 Google 地圖查詢值；站內、停車及作業緩衝另標。 */
window.TRIP_TRANSPORT_CHECKED = '2026/11/25–12/03';
const leg = (mode,label,minutes,note='',segments) => ({mode,label,minutes,duration:`約 ${minutes} 分`,note,segments});
const part = (from,to,mode,duration) => ({from,to,mode,duration});
const coastalLegs = [
    {mode:'car',label:'開車至山麓站＋吊椅上山',minutes:29,duration:'約 29 分（23＋6 分）',note:'開車到山麓站約 23 分，依官方資料吊椅上山約 6 分；未計停車、購票及等候。單軌車程約 7 分，且需按班次候車。',segments:[
      {from:'lawson',to:'viewlandBase',mode:'car',duration:'開車至山麓站約 23 分'}]},
    {mode:'walk',label:'吊椅下山＋步行',minutes:10,duration:'約 10 分（6＋4 分）',note:'依官方資料吊椅下山約 6 分，再由山麓站步行至智恩寺約 4 分；未計等候與回停車處取車。',segments:[
      {from:'viewlandBase',to:'chion',mode:'walk',duration:'山麓站步行至智恩寺約 4 分'}]},
    {mode:'car',label:'取車後開車',minutes:40,duration:'約 40 分',note:'先由智恩寺附近回停車處取車；取車步行時間未計入。'},
    {mode:'walk',label:'步行',minutes:7,duration:'約 7 分',note:'伊根舟屋是範圍較大的區域，實際時間依走訪位置而異。'},
    {mode:'walk',label:'步行',minutes:1,duration:'約 1 分',note:'依 Google 地圖所選舟屋地點至舟屋食堂計；實際位置可能不同。'},
    {mode:'car',label:'取車後開車',minutes:134,duration:'約 2 小時 14 分',note:'約 145 公里，含收費道路；另計回停車處取車、休息及路況。'}
  ];
const mapleNightLegs = [
  leg('transit','步行＋京都市巴士',37,'16:13 自仁王門出發，沿五條坂下坡搭 EX100，轉市巴士 5 號至永觀堂總門；週日查詢約 16:50 抵達，17:30 開始夜間參拜。'),
  leg('transit','市巴士＋步行回住宿',50,'18:30 離寺，預留 2 分鐘等候；依週日時段查詢約 18:32 啟程，搭 5 號轉 206 號，約 19:20 抵達。')
];
window.TRIP_LEGS = {
 '1': [
  leg('walk','步行至 Aero Plaza 1F',5,'從關西空港站閘口外經空橋前往；含下樓的規劃時間。'),
  leg('car','開車往大鳥大社',28,'經關西機場聯絡橋與收費道路，預留停車時間。'),
  {mode:'car',label:'開車',minutes:25,duration:'約 25 分',note:'實際停車場位置與步行時間請另計。'},
    {mode:'rail',label:'南海電車＋步行',minutes:14,duration:'約 14 分',note:'先在住宿附近停妥車；查詢結果由萩之茶屋站搭南海電車往難波，再步行至固力果。候車及停車時間另計。'},
    {mode:'walk',label:'步行',minutes:6,duration:'約 6 分'},
    {mode:'walk',label:'步行',minutes:2,duration:'約 2 分'},
    {mode:'walk',label:'步行',minutes:13,duration:'約 13 分'},
    {mode:'metro',label:'御堂筋線＋步行',minutes:21,duration:'約 21 分',note:'由 next shikaku 步行至難波站，搭御堂筋線，再步行至飛田會館附近；車輛留在住宿附近。候車及實際出口另依當日查詢。'},
    {mode:'walk',label:'步行回住宿',minutes:11,duration:'約 11 分',note:'從飛田會館附近至 BAKURO 約 750 公尺；實際取道及停留時間依現場調整。'}
  ],
 '2': [
  leg('car','大阪取車，開車至龍安寺',75,'Google 地圖約 64 分鐘，另預留 11 分鐘停車步行。'),
  leg('car','開車至大德寺、步行至黃梅院',16,'開車約 6 分鐘，另留 10 分鐘回車位、停車與步行。'),
  leg('car','開車前往宮津由良',95,'由黃梅院附近車場出發，含收費道路。'),...coastalLegs],
 '2-backup':[
  leg('car','開車前往阪神競馬場',44,'另計停車及步行入場。'),
  leg('car','開車前往宮津',110,'約 126 公里，含收費道路。'),...coastalLegs],
 '3': [
  leg('car','開車至伏見稻荷',22,'抵達後步行到本殿。'),leg('car','開車至北野天滿宮',34,'兩處均列附近車場。'),
  leg('car','開車回住宿停車',27),leg('walk','步行至八坂神社西樓門',21),
  leg('walk','從八坂神社步行至清水寺仁王門',20,'經東山街區上坡，假日人多請提早回到會合點。'),...mapleNightLegs],
 '3-jiawei':[
  leg('transit','京都市巴士＋步行',25),leg('shinkansen','東海道新幹線',34),
  leg('rail','JR 中央本線 CF・名古屋至鶴舞',7,'09:31 名古屋 → 09:38 鶴舞，途經金山。'),leg('walk','JR 公園口走到吹上 Hall',22,'沿公園、吹上地區的一般道路。步行時間含進入會館。'),
  leg('walk','從會場走回 JR 鶴舞站公園口',22),
  leg('rail','JR 中央本線回名古屋＋步行取餐',14,'搭 JR 經金山往名古屋，從太閤通口往 ESCA 地下街。',[
    part('tsurumai','nagoyaStation','rail','14:29–14:37 JR 中央本線 8 分'),part('nagoyaStation','nagoyaMeal','walk','步行至 ESCA 取餐約 6 分')]),
  leg('walk','從 ESCA 經驗票口到新幹線月台',8),leg('shinkansen','東海道新幹線回京都',34),
  leg('taxi-walk','計程車至五條坂＋步行至仁王門',27,'預留出站及上車 5 分、Google 地圖車程約 10 分（視交通約 7–20 分）、上坡步行 12 分。計程車隊和東山車流可能使會合延後。',[part('kyotoStation','gojozaka','taxi','出站、計程車約 15 分'),part('gojozaka','kiyomizu','walk','上坡步行約 12 分')]),...mapleNightLegs],
 '4': [
  leg('car-walk','開車停京都經濟中心，步行上樓',25,'開車約 7 分，留 18 分鐘入庫、上 2 樓與等候開店。',[
    part('ikko','keizaiParking','car','開車約 7 分'),part('keizaiParking','pokemonKyoto','walk','停車上樓及開店緩衝 18 分')]),
  leg('walk','步行到錦市場',8),leg('walk','步行到高島屋 T8、搭電梯上 7 樓',9,'步行約 4 分，另留 5 分鐘上樓。'),
  leg('walk-car','步行取車＋開車至貴船',49,'從 T8 回停車場約 15 分，開車約 29 分，停車步行預留 5 分。',[
    part('nintendoKyoto','keizaiParking','walk','步行取車約 15 分'),part('keizaiParking','kifune','car','開車約 29 分、停車 5 分')]),
  leg('car','開車至下鴨神社西停車場',24,'開車約 19 分，加 5 分鐘停車步行。'),
  {mode:'walk',label:'步行前往鴨川三角洲',minutes:7,duration:'約 7 分',note:'Google 地圖 12/2 神社至三角洲約 7 分；神社範圍大，實際依出口而異。車輛留在原停車場。'},
    {mode:'walk-car',label:'步行回停車場取車＋開車往大阪十三',minutes:79,duration:'約 1 小時 19 分（16＋63 分）',note:'先步行回下鴨神社西停車場約 16 分，再開車往十三約 63 分，含收費道路；Google 地圖 12/2 快照，另計取車及大阪停車步行。回停車場最快 15 分的路線標示有私人或限制通行道路，故採用另一條約 16 分路線；請依當日開放及導航為準。若停備選車場，路程會不同。',segments:[
      {from:'delta',to:'shimogamoParking',mode:'walk',duration:'步行回西停車場約 16 分'},
      {from:'shimogamoParking',to:'juso',mode:'car',duration:'開車往大阪十三約 63 分'}]},
    {mode:'car',label:'開車返回京都住宿',minutes:61,duration:'約 1 小時 1 分',note:'約 57 公里，含收費道路；依實際車流及用餐時間調整。'}
  ],
 '5': [
  leg('transit','京阪巴士＋阪急京都線',68,'12/8 08:15 從住宿出發，步行至巴士站，搭京阪巴士到四條河原町，轉阪急京都線至大阪梅田，查詢約 09:23 到站。'),
  {mode:'walk',label:'步行',minutes:4,duration:'約 4 分',note:'梅田周邊各站以步行移動。'},
    {mode:'walk',label:'步行前往寶可夢中心',minutes:11,duration:'約 11 分（6＋5 分）',note:'Google 地圖步行約 6 分，再預留 5 分鐘搭電梯至 LUCUA SOUTH 13 樓；候電梯及現場排隊可能更久。'},
    {mode:'walk',label:'步行前往友都八喜',minutes:8,duration:'約 8 分（5＋3 分）',note:'預留 5 分鐘離開 13 樓，再依 Google 地圖步行約 3 分；實際出口及電梯候時可能不同。'},
    {mode:'walk',label:'步行',minutes:4,duration:'約 4 分'},
  leg('rail','JR＋京都市巴士回住宿取車',65,'步行到 JR 大阪站，搭 JR 京都線再轉市巴士 206。13:53 離開，預留 2 分鐘再接 13:55 路線，14:58 抵達。'),
  leg('car','京都取車後開往 OMO',86,'自駕估時含收費道路，塞車、休息另計。'),
  leg('car','加油後至 Toyota 泉佐野店',13,'OMO 至門市約 3 分，另預留 10 分鐘加油；依訂單指定油種及回店前加油規定辦理。'),
  leg('walk','還車後步行至 Outlet',12),leg('walk','步行回 OMO',11)],
 '6': [
  leg('rail','步行、電車至關西空港站與 T1',15,'從臨空城搭南海或 JR；另留候車時間。',[
    part('omo','airportStation','rail','電車及步行約 10 分'),part('airportStation','kix','walk','步行至 T1 約 5 分')]),
  leg('walk','第一航廈內上 4 樓',8,'航廈內步行與等電梯的預留時間。'),
  leg('walk','報到、托運、安檢及出境後至 3 樓',60,'規劃緩衝，實際依報到櫃台開放、安檢隊伍及海關查驗而異。')]
};
window.TRIP_RETURN_NOTES = {'1':'市區全程步行或搭電車，隔天回 BAKURO 附近的原停車處取車。','4':'十三用餐後開車回京都住宿。'};
window.TRIP_DAY_GUIDES = {};

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root=path.join(__dirname,'..');
const context={window:{},Date};
vm.createContext(context);
for(const file of [...fs.readFileSync(path.join(root,'kansai.html'),'utf8').matchAll(/<script src="assets\/([\w-]+)\.js(?:\?[^"]*)?"/g)].map(m=>m[1]).filter(id=>id!=='app')) {
  vm.runInContext(fs.readFileSync(path.join(root,'assets',file+'.js'),'utf8'),context,{filename:file+'.js'});
}
const {TRIP_DAYS:days,TRIP_SCHEDULE:clock,TRIP_LEGS:legs,TRIP_OPTIONAL_PLACES:flex,TRIP_PARKING:parking,TRIP_PHOTOS:photos,TRIP_KOYO:koyo,TRIP_PLACES:places,TRIP_PROMOTED:promoted}=context.window;
const day=n=>days[n-1];
const get=(n,g='friends')=>clock.routeFor(day(n),g);
const ids=(n,g)=>Array.from(get(n,g).stops,s=>s.place);
const variants=Array.from(days).flatMap(d=>(d.backup?['friends','backup']:d.alternate?['friends','jiawei']:['friends']).map(g=>[d,g]));
const entries=(n,g='friends')=>get(n,g).stops.map((s,i)=>({id:s.place,...clock.calculate(day(n),g)[i]}));
const at=(n,id,g='friends',occ=0)=>entries(n,g).filter(e=>e.id===id)[occ];
const time=(n,entry,which)=>clock.format(day(n),entry[which]);
const checkFile=(src)=>assert.ok(src && !src.startsWith('/') && fs.existsSync(path.join(root,src)),src);
test('六天八條選擇：每站離開時間加下一段車程等於下站抵達時間',()=>{
  assert.equal(variants.length,8);
  for(const [d,g] of variants){
    const route=get(d.index,g),ts=clock.calculate(d,g),ls=legs[clock.key(d,g)];
    assert.equal(ts.length,route.stops.length);assert.equal(ls.length+1,ts.length);
    for(let i=0;i<ts.length;i++){
      assert.ok(ts[i].begin>=ts[i].arrival && ts[i].departure>=ts[i].begin);
      if(i){assert.ok(ls[i-1].minutes>0 && ls[i-1].label);assert.equal(ts[i].arrival,ts[i-1].departure+ls[i-1].minutes);}
    }
  }
  assert.equal(clock.format(day(1),1447),'12/05 00:07');
});
test('每日住宿首尾銜接；12/4 空港門市取車，12/8 在泉佐野交車',()=>{
  for(let i=2;i<=6;i++)assert.equal(ids(i-1).at(-1),ids(i)[0]);
  assert.deepEqual(ids(1).slice(0,3),['kix','rentalKix','otori']);
  assert.equal(time(1,at(1,'rentalKix'),'begin'),'13:00');
  assert.deepEqual(ids(5).slice(-4),['omo','rentalIzumisano','outlet','omo']);
  assert.equal(time(5,at(5,'rentalIzumisano'),'arrival'),'17:17');
});
test('12/4 丸花已預約 19:30，前後路程與回住宿時間銜接',()=>{
  const dinner=at(1,'maruhana');
  assert.equal(time(1,dinner,'arrival'),'19:30');
  assert.equal(time(1,dinner,'begin'),'19:30');
  assert.equal(time(1,dinner,'departure'),'20:30');
  assert.match(get(1).stops.find(s=>s.place==='maruhana').note,/已預約.*19:30/);
  assert.equal(time(1,at(1,'tobita'),'arrival'),'22:04');
  assert.equal(time(1,entries(1).at(-1),'arrival'),'23:15');
});
test('第二天主線參拜兩寺；只有備案有阪神，兩條路線之後的海岸站點相同',()=>{
  assert.deepEqual(ids(2).slice(1,3),['ryoanji','obaiin']);
  assert.equal(time(2,at(2,'ryoanji'),'begin'),'08:30');
  assert.equal(time(2,at(2,'obaiin'),'begin'),'10:00');
  assert.ok(!ids(2).includes('hanshin'));
  assert.equal(time(2,at(2,'hanshin','backup'),'departure'),'11:10');
  assert.deepEqual(ids(2).slice(3),ids(2,'backup').slice(2));
  assert.equal(time(2,at(2,'inecafe'),'arrival'),'16:54');
  assert.equal(time(2,at(2,'inecafe','backup'),'arrival'),'17:19');
});
test('12/6 京都先八坂，名古屋往返都走鶴舞；兩組清水寺會合後去永觀堂',()=>{
  assert.ok(ids(3).indexOf('yasaka')<ids(3).indexOf('kiyomizu'));
  assert.deepEqual(ids(3,'jiawei').slice(2,8),['nagoyaStation','tsurumai','hall','tsurumai','nagoyaMeal','nagoyaStation']);
  const show=at(3,'hall','jiawei');assert.equal(time(3,show,'arrival'),'10:00');assert.equal(time(3,show,'begin'),'11:00');assert.equal(show.stay,180);
  assert.equal(time(3,at(3,'nagoyaMeal','jiawei'),'arrival'),'14:43');
  assert.equal(time(3,at(3,'kiyomizu','jiawei'),'arrival'),'15:59');
  assert.equal(time(3,at(3,'kiyomizu'),'plannedEnd'),'16:00');
  for(const g of ['friends','jiawei']){
    assert.match(get(3,g).stops.find(s=>s.place==='kiyomizu').meetup,/16:00.*仁王門/);
    assert.deepEqual(ids(3,g).slice(-3),['kiyomizu','eikando','ikko']);
    assert.equal(time(3,at(3,'eikando',g),'begin'),'17:30');
    assert.equal(time(3,entries(3,g).at(-1),'arrival'),'19:20');
  }
});
test('12/7 10 點逛寶可夢、錦市場兩小時，13 點離開任天堂，先下鴨再三角洲再取車',()=>{
  assert.deepEqual(ids(4),['ikko','pokemonKyoto','nishiki','nintendoKyoto','kifune','shimogamo','delta','juso','ikko']);
  assert.equal(time(4,at(4,'pokemonKyoto'),'arrival'),'10:00');assert.equal(at(4,'nishiki').stay,120);
  assert.equal(time(4,at(4,'nintendoKyoto'),'departure'),'13:00');assert.equal(at(4,'kifune').stay,120);
  assert.deepEqual(Array.from(legs['4'][6].segments,s=>s.to),['shimogamoParking','juso']);
});
test('12/8 上午搭大眾運輸，中途回京都取車；Outlet 依關店時間截短',()=>{
  assert.deepEqual(ids(5).slice(0,7),['ikko','umeda','links','pokemonOsaka','yodobashi','lucua','ikko']);
  assert.equal(at(5,'umeda').stay,5);assert.equal(at(5,'pokemonOsaka').stay,30);
  for(const id of ['links','yodobashi','lucua'])assert.equal(at(5,id).stay,60);
  assert.equal(legs['5'][5].mode,'rail');assert.equal(legs['5'][6].mode,'car');
  assert.equal(time(5,at(5,'outlet'),'departure'),'20:00');
});
test('12/9 T1：先 4F 海關，再經托運出境到 3F；每張樓層圖都存在',()=>{
  assert.deepEqual(ids(6),['omo','kix','kixRefund','kixCash']);
  assert.equal(time(6,at(6,'kixRefund'),'arrival'),'08:08');assert.equal(time(6,at(6,'kixCash'),'arrival'),'09:33');
  assert.match(legs['6'][2].label,/托運.*出境/);
  for(const id of ['kixRefund','kixCash']){assert.ok(photos[id].floorMap);checkFile(photos[id].src);}
});
test('五個彈性都可在圖上定位，已排入主線者不重複',()=>{
  const items=flex.plan(days,clock);
  assert.deepEqual(Array.from(items,i=>i.destination.id).sort(),['katsuoji','kurama','nintendoOsaka','shinnyodo','shorinji']);
  const regular=new Set(variants.flatMap(([d,g])=>ids(d.index,g)));
  for(const [i,item] of items.entries()){
    const p=item.destination;assert.equal(item.code,'彈'+(i+1));assert.equal(p.coord.length,2);assert.ok(!regular.has(p.id));checkFile(p.photo);
    for(const option of item.options)assert.ok(option.route.minutes<=60);
    assert.ok(item.options.includes(item.suggested));
  }
  for(const id of Object.keys(promoted))assert.ok(regular.has(id));
  assert.ok(items.find(x=>x.destination.id==='katsuoji').options.some(x=>x.group==='backup' && x.from==='hanshin'));
});
test('順路點依分支、日期、開門與 60 分上限判斷',()=>{
 const cs=[{id:'near',hours:[660,960],routes:{hall:{mode:'walking',minutes:60}}},{id:'far',routes:{hall:{mode:'walking',minutes:61}}},{id:'closed',hours:[400,500],routes:{hall:{mode:'walking',minutes:5}}},{id:'wrongDay',availableDates:['12/05'],routes:{hall:{mode:'walking',minutes:5}}}];
 for(const g of ['friends','jiawei'])assert.deepEqual(Array.from(flex.nearby(get(3,g).stops,clock.calculate(day(3),g),cs,'12/06'),m=>m.destination.id),g==='friends'?[]:['near']);
 const sorted=flex.plan(days,clock,cs.slice(0,2));assert.equal(sorted[1].suggested,null);
 assert.equal(flex.nearby(get(6).stops,clock.calculate(day(6)),undefined,'12/09').length,0);
});
test('自駕目的地、飯店、彈性點各有兩個不同可導航車場與料金，每個停靠點都有實體圖',()=>{
 const parked=new Set(['bakuro','ikko','omo',...flex.destinations.map(x=>x.parking)]);
 for(const [d,g] of variants){const route=get(d.index,g);
   for(const st of route.stops){checkFile(photos[st.place].src);assert.ok(places[st.place].coord);}
   legs[clock.key(d,g)].forEach((l,i)=>{for(const seg of l.segments || [{mode:l.mode,to:route.stops[i+1].place}])if(seg.mode==='car')parked.add(seg.to==='viewlandBase'?'viewland':seg.to);});
 }
 for(const id of parked){const lots=parking[id]?.lots;assert.equal(lots?.length,2,id);assert.equal(new Set(lots.map(l=>l.query)).size,2,id);
 for(const l of lots)assert.ok(l.name && l.query && /¥|免費/.test(l.rate) && new URL(l.source).protocol==='https:',id);}
});
test('楓況連往照片或官方資料、官方歷史與資料日期一致',()=>{
 for(const id of ['ryoanji','eikando','shinnyodo','shimogamo','obaiin','kiyomizu','kifune','katsuoji','shorinji','kurama'])assert.ok(koyo.spots[id],id);
 for(const spot of Object.values(koyo.spots)){
   assert.ok(spot.report || spot.souda || spot.navi);
   if(spot.report)assert.ok(spot.report.linkText && new URL(spot.report.url).protocol==='https:');
   if(spot.navi){assert.equal(spot.navi.history.length,koyo.dates.length);for(const stage of spot.navi.history)assert.ok(koyo.levels[stage]);}
 }
});

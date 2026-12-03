(() => {
  'use strict';
  const days = window.TRIP_DAYS;
  const places = window.TRIP_PLACES;
  const dealers = window.SUFES_DEALERS || [];
  const dealerInstagram = window.SUFES_INSTAGRAM || {};
  const photos = window.TRIP_PHOTOS || {};
  const transport = window.TRIP_LEGS || {};
  const parking = window.TRIP_PARKING || {};
  const returnNotes = window.TRIP_RETURN_NOTES || {};
  const dayGuides = window.TRIP_DAY_GUIDES || {};
  const roads = window.TRIP_ROUTES || {};
  const schedule = window.TRIP_SCHEDULE;
  const koyo = window.TRIP_KOYO || {spots:{}, levels:{}, conditions:{}, dates:[], main:{}, official:{next:[]}};
  const state = { day: 0, group: 'friends', focus: null };
  // 色彩只用於辨認路線；地點、順序與時間仍以行程資料為準。
  const routeStyles = {
    1:{color:'#c25234',area:'關西機場・堺・大阪',anchor:'glico',pinAnchor:[36,32],badge:'1'},
    2:{color:'#08766f',area:'龍安寺・大德寺・天橋立・伊根',anchor:'viewland',pinAnchor:[16,16],badge:'2'},
    3:{color:'#754ba1',area:'京都市區｜西瓜・柏祥',anchor:'inari',pinAnchor:[36,42],badge:'3京'},
    4:{color:'#55752e',area:'下鴨・錦市場・貴船・大阪十三',anchor:'kifune',pinAnchor:[-2,16],badge:'4'},
    5:{color:'#96600b',area:'大阪梅田・泉佐野・臨空城',anchor:'umeda',pinAnchor:[-2,32],badge:'5'},
    6:{color:'#2867a7',area:'臨空城・關西機場',anchor:'kix',pinAnchor:[16,16],badge:'6'}
  };
  const nagoyaStyle = {color:'#b0366c',area:'京都・名古屋｜家偉',anchor:'hall',pinAnchor:[16,16],badge:'3名'};
  const routeStyle = (day, group='friends') => day.index===3 && group==='jiawei' ? nagoyaStyle : routeStyles[day.index];
  const routeFor = schedule.routeFor;
  const routeEntry = (day, group='friends') => ({...routeStyle(day,group),day,group,route:routeFor(day,group),
    label:day.index===3 ? `${day.date} ${group==='jiawei'?'家偉・名古屋':'西瓜・柏祥・京都'}` : `${day.date} 週${day.weekday}${group==='backup'?'・賽馬備案':''}`});
  const nav = document.querySelector('#day-nav');
  const groupControl = document.querySelector('#group-control');
  const itinerary = document.querySelector('#itinerary');
  const legend = document.querySelector('#map-legend');
  const mapDays = document.querySelector('#map-days');
  const stopBar = document.querySelector('#map-stops');
  const returnTool = document.querySelector('#map-return');
  let map, mapLayer, markerLayer;
  let currentMapPoints = [];
  // stopGroups／flexGroups 是目前畫在地圖上的行程點與彈性景點；drawn 是依縮放合併後實際畫出的標記。
  let stopGroups = [], flexGroups = [], drawn = [];
  let popupKey = null, focusToken = 0, returnY = null;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const mapSearch = place => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`;
  const mapRoute = (from, to, mode) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from.query)}&destination=${encodeURIComponent(to.query)}&travelmode=${mode}`;
  const getCurrent = day => routeFor(day,state.group);
  const getLeg = (day,group,index) => (transport[schedule.key(day,group)] || [])[index];
  const stopCode = (day,group,index) => `${day.index}${day.index===3?(group==='jiawei'?'名':'京'):group==='backup'?'備':''}-${index+1}`;
  const link = (url, text, className = 'action-link') => `<a class="${className}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(text)} ↗</a>`;
  // 彈性景點固定用深墨色方形標記與「彈N」代號，和六天路線的圓形色標區隔；被點選的標記一律變黃並閃爍。
  const flexColor = '#1f2a37';
  const flexPlan = window.TRIP_OPTIONAL_PLACES.plan(days, schedule);
  const flexKey = item => `flex:${item.destination.id}`;
  const flexByKey = new Map(flexPlan.map(item => [flexKey(item), item]));
  const flexModes = {walking:'步行', transit:'搭大眾運輸', driving:'開車'};
  // 只有 12/6 分兩組；其他日期不論先前選過哪一組都以全員行程比對。
  const flexOn = (item, day) => { const group = state.group; return item.options.find(o => o.day === day.index && o.group === group); };
  const dayLabel = o => `Day ${o.day}・${o.date}（${o.weekday}）`;
  const flexGroupNote = item => {
    const o = item.suggested;
    if (o?.group==='backup') return '・賽馬備案';
    if (!o || o.day !== 3) return '';
    return new Set(item.options.filter(x => x.day === 3).map(x => x.group)).size > 1 ? '' : o.group === 'jiawei' ? '・家偉' : '・西瓜、柏祥';
  };
  const flexRouteLabel = o => o.route.label || `從${places[o.from].name}${flexModes[o.route.mode]}約 ${o.route.minutes} 分鐘`;
  const hoursLine = (text, label) => text ? `<p class="hours"><span class="hours-label">${escape(label || '營業時間')}</span> ${escape(text)}</p>` : '';
  const placeHours = (place, flex=false) => {
    const line=hoursLine(flex ? place.hoursLabel : place.hours, flex ? undefined : place.hoursLabel);
    const sources=[place.hoursSource && link(place.hoursSource, '官方營業時間', 'text-link'),
      place.entryGuide && link(place.entryGuide.url,place.entryGuide.label,'text-link')].filter(Boolean).join(' · ');
    return line+(sources ? `<p class="hours-sources">${sources}</p>` : '');
  };
  const pinIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.1 7-11.5a7 7 0 1 0-14 0C5 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.4"/></svg>';
  const locateButton = (key, name) => `<button class="locate-btn" type="button" data-focus="${escape(key)}" aria-label="在地圖上標示 ${escape(name)}">${pinIcon}在地圖上標示</button>`;
  // 紅葉現況：行程與彈性景點共用同一筆已核對的報告，未有新報告則回看 JR 東海或京都市的紀錄；
  // 顏色之外一律附文字，最新狀況以連結為準。
  const koyoNow = id => {
    const spot = koyo.spots[id];
    if (!spot) return null;
    const official = spot.navi ? spot.navi.history[spot.navi.history.length - 1] : null;
    if (spot.report) return {...spot.report,official,differs:false};
    if (spot.souda) {
      const known = koyo.conditions[spot.souda.condition];
      return {level:known ? known.level : 5, label:known ? known.label : spot.souda.condition, ja:spot.souda.condition, when:`${spot.souda.shot} 現場拍攝`,
        url:`${koyo.main.url}?id=${spot.souda.id}`, linkText:'看現場照片', official, differs:Boolean(known) && official !== null && known.level !== official};
    }
    return {level:official, label:koyo.levels[official].label, ja:koyo.levels[official].ja, when:`${koyo.official.updated}京都市官方`, url:spot.navi.url, linkText:'官方最新狀況', official, differs:false};
  };
  const koyoChip = (id, prefix = '紅葉現況：') => { const now = koyoNow(id); return now ? `<span class="koyo-chip koyo-lv${now.level}">${escape(prefix + now.label)}</span>` : ''; };
  const koyoLinks = (id,now,includeArchive=false) => {
    const {navi,souda}=koyo.spots[id];
    const refs=[[now.url,now.linkText],[now.statusUrl,now.statusLabel || '查看楓況回報'],
      [now.photoUrl,now.photoLabel || '看現場照片'],[navi?.url,'京都市紀錄'],
      [includeArchive && souda && `${koyo.main.url}?id=${souda.id}`,souda && `${souda.shot} JR 東海實拍`]];
    const seen=new Set();
    return refs.filter(([url])=>url && !seen.has(url) && seen.add(url)).map(([url,name])=>link(url,name,'text-link')).join(' · ');
  };
  const koyoLine = id => { const now = koyoNow(id); return now ? `<p class="koyo-line">${koyoChip(id)}<span class="koyo-when">${escape(now.when)}</span>${koyoLinks(id,now)}<a class="text-link" href="#koyo">看這幾週的變化 ↓</a></p>` : ''; };

  function renderNav() {
    const home=document.querySelector('[data-guide-home]');
    const homeLink=home?`<a class="day-button day-home-link" href="${escape(home.getAttribute('href'))}"><small>慢慢來手冊</small><strong>返回主頁</strong></a>`:'';
    nav.innerHTML = homeLink + `<button class="day-button" data-day="0" aria-pressed="${state.day === 0}"><small>OVERVIEW</small><strong>行程總覽</strong></button>` + days.map(d => `<button class="day-button" style="--route-color:${routeStyle(d,state.day===d.index?state.group:'friends').color}" data-day="${d.index}" aria-pressed="${state.day === d.index}"><small>DAY ${d.index} · 週${d.weekday}</small><strong>${d.date}</strong></button>`).join('');
    groupControl.hidden = state.day !== 3 && state.day !== 2;
    if (state.day===2) {
      groupControl.innerHTML = `<span class="group-label">12/5 路線</span><button class="group-btn" data-group="friends" aria-pressed="${state.group==='friends'}">主線｜龍安寺・黃梅院</button><button class="group-btn" data-group="backup" aria-pressed="${state.group==='backup'}">備案｜阪神競馬場</button>`;
    } else if (state.day===3) {
      groupControl.innerHTML = `<span class="group-label">12/6 分組行程</span><button class="group-btn" style="--route-color:${routeStyles[3].color}" data-group="friends" aria-pressed="${state.group === 'friends'}">西瓜・柏祥｜京都</button><button class="group-btn" style="--route-color:${nagoyaStyle.color}" data-group="jiawei" aria-pressed="${state.group === 'jiawei'}">家偉｜名古屋</button>`;
    }
  }
  function renderOverview() {
    itinerary.style.removeProperty('--route-color');
    const index=days.flatMap(day=>{
      const groups=day.index===3?['friends','jiawei']:['friends'];
      return groups.map(group=>{
        const route=day.index===3 && group==='jiawei'?{...day,...day.alternate}:day;
        const groupName=day.index===3?(group==='jiawei'?' · 家偉名古屋':' · 西瓜柏祥京都'):'';
        return `<div class="overview-index-row" style="--route-color:${routeStyle(day,group).color}"><strong>${day.date}${groupName}</strong><div class="overview-index-stops">${route.stops.map((s,i)=>{const code=stopCode(day,group,i);return `<button class="overview-index-link" type="button" data-focus="${escape(code)}" aria-pressed="false" aria-label="在地圖上標示 ${escape(code)} ${escape(places[s.place].name)}"><b>${escape(code)}</b><span>${escape(places[s.place].name)}</span></button>`;}).join('')}</div></div>`;
      });
    }).join('');
    const flexIndex = `<div class="overview-index-row is-flex"><strong>彈性景點（依建議參訪日排序）</strong><div class="overview-index-stops">${flexPlan.map(item => `<button class="overview-index-link is-flex" type="button" data-focus="${escape(flexKey(item))}" aria-pressed="false" aria-label="在地圖上標示彈性景點 ${escape(item.code)} ${escape(item.destination.name)}"><b>${escape(item.code)}</b><span>${escape(item.destination.name)}${item.suggested ? ` · Day ${item.suggested.day}` : ''}</span></button>`).join('')}</div><a class="optional-jump" href="#optional-places">看全部彈性景點說明 ↓</a>${Object.keys(koyo.spots).length ? ' · <a class="optional-jump" href="#koyo">看紅葉現況 ↓</a>' : ''}</div>`;
    const cards = days.flatMap(day => {
      const groups=day.index===3?['friends','jiawei']:['friends'];
      return groups.map(group => {
        const isAlternate=day.index===3 && group==='jiawei';
        const route=isAlternate?{...day,...day.alternate}:day;
        const heading=day.index===3?(isAlternate?'家偉｜名古屋':'西瓜・柏祥｜京都'):route.title;
        const guide=!isAlternate && dayGuides[String(day.index)]?`<div class="note info">${escape(dayGuides[String(day.index)])}</div>`:'';
        const event=isAlternate?`<details class="overview-event"><summary>名古屋玩具展入場資訊與攤商 IG</summary>${renderEvent()}</details>`:'';
        return `<article class="overview-route" style="--route-color:${routeStyle(day,group).color}"><header class="overview-route-header"><div><span class="overview-route-date">DAY ${day.index} · ${day.date} 週${day.weekday}</span><h3>${escape(heading)}</h3><p>${escape(route.summary)}</p></div><button class="overview-open-day" data-open-day="${day.index}" data-open-group="${group}" type="button">查看單日</button></header>${renderNotes(route.notes)}${guide}<ol class="timeline">${renderStops(route,group)}</ol>${event}</article>`;
      });
    }).join('');
    itinerary.innerHTML = `<div class="day-banner"><div><div class="kicker">SIX DAYS TO REMEMBER</div><h2>六天行程總覽</h2><p>所有景點、住宿與每段交通都在下方；編號如 1-1 代表第 1 天的第 1 站。</p></div><span class="date-pill">6 DAYS</span></div><div class="note info">12/6 的 <strong>3京</strong> 是西瓜・柏祥，<strong>3名</strong> 是家偉。各站以新推算的抵達時間與停留時間顯示。</div><section class="overview-index" aria-label="全部行程停靠點"><h3>每天的所有停靠點</h3><p>點任何一站，地圖會移到那裡，標記變成黃色並閃爍。要看細節可點標記視窗裡的「看這一站細節」，或直接往下捲。</p>${index}${flexIndex}</section><p class="timeline-mode-note overview-timing-note">一般行程點停留 1 小時；伏見稻荷、京都組清水寺、錦市場及貴船神社各 2 小時，名古屋展場 3 小時，Outlet 逛到商店關門前。12/5 賽馬備案保留至第 3 場；12/8 京都退房後直達梅田。各站另列會合、轉乘與取車時間。交通依 ${escape(window.TRIP_TRANSPORT_CHECKED || '2026/11/25')} 的 Google 地圖快照及標示的吊椅時間估算，非即時或當日預測；除已標示的緩衝外，停車、候車、排隊和休息另計。</p><div class="overview-list overview-full">${cards}</div>`;
  }
  function renderNotes(notes) {
    return notes.map(n => `<div class="note ${escape(n.type)}">${escape(n.text)}${n.guide ? ' ' + link(n.guide.url,n.guide.label,'text-link') : ''}</div>`).join('');
  }
  function renderSimPickup() {
    const source='https://www.hanacell.com/japan/airports.php';
    const station='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('関西空港駅 n・e・s・t カウンター');
    return `<section class="pickup-card" aria-labelledby="sim-pickup-title">
      <div class="pickup-header"><span class="pickup-tag">12/04 · 入境出關後</span><h4 id="sim-pickup-title">領取 HanaCell SIM 卡</h4><p>n・e・s・t 關西空港站櫃台</p></div>
      <div class="pickup-facts"><div><small>領取地點</small><strong>關西空港站 2F・JR／南海電鐵改札口外</strong></div><div><small>營業時間</small><strong class="hours-inline">09:30–20:30（日本時間，全年無休）</strong></div></div>
      <p class="pickup-important">2026/12/1 起改在車站櫃台領取；舊的關西旅遊服務中心只提供領取至 11/30。</p>
      <p class="pickup-route-title">從航廈到櫃台</p><ol class="pickup-steps" aria-label="領取 SIM 卡的步行路線"><li><span>1F · 第一航廈</span><strong>抵達後入境出關</strong><small>完成入境審查、領行李及海關手續。</small></li><li><span>2F · 連通道</span><strong>前往關西空港站</strong><small>由入境大廳上至 2F，沿「鐵道／Railway」指示走過連通道。</small></li><li><span>關西空港站 · 改札口外</span><strong>n・e・s・t 櫃台</strong><small>在 JR／南海電鐵閘門外領取，不需進站。</small></li></ol>
      <p class="pickup-reminder"><strong>記得帶護照及預約確認資訊。</strong>需事先申請，僅限申請時登記的信用卡或 PayPal 名義人本人領取，現場須出示護照；機場領取手續費免費。</p>
      <figure class="pickup-figure"><a href="assets/hanacell-kix-nest.png" target="_blank" rel="noopener noreferrer" aria-label="開啟 HanaCell 官方關西空港站櫃台位置圖"><img src="assets/hanacell-kix-nest.png" width="376" height="470" alt="HanaCell 官方位置圖：第一航廈 2 樓連通關西空港站，n・e・s・t 櫃台位於車站改札口外；下方是櫃台照片。" loading="lazy"></a><figcaption>HanaCell 官方位置圖與櫃台照片，點圖可放大。</figcaption></figure>
      <div class="pickup-links">${link(source,'HanaCell 官方領取資訊')}${link(station,'關西空港站位置')}</div>
      <p class="pickup-source">查核日期：2026/11/22；請以出發前官方公告與訂單為準。</p>
    </section>`;
  }
  function transportIcon(mode) {
    const symbols={
      car:'<path d="M4 16v-4l2-5h12l2 5v4M4 12h16M6 16v2m12-2v2M7 14h.1M17 14h.1"/>',
      walk:'<circle cx="13" cy="4" r="2"/><path d="m10 21 2-6-3-2 2-5 3 3 3 1m-6 3 4 2 1 4M9 10l-2 3"/>',
      rail:'<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 10h14M8 21l2-3m6 3-2-3M8 14h.1m7.9 0h.1"/>',
      metro:'<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 10h14M8 21l2-3m6 3-2-3M8 14h.1m7.9 0h.1"/>',
      shinkansen:'<path d="M3 17h17l1-3c-1-4-5-7-11-7H7c-2 0-3 2-4 5v5Zm2-5h12M7 20h10M7 17l-1 3m11-3 1 3"/>',
      transit:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 10h16M7 18v2m10-2v2M7 14h.1m9.9 0h.1"/>'
    };
    const svg=name=>`<svg class="transport-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
    if(mode==='taxi-walk') return svg('car')+svg('walk');
    if(mode==='taxi') return svg('car');
    if(mode==='rail-car') return svg('rail')+svg('walk')+svg('car');
    if(mode==='walk-car') return svg('walk')+svg('car');
    if(mode==='car-walk') return svg('car')+svg('walk');
    if(mode==='walk-car-walk') return svg('walk')+svg('car')+svg('walk');
    return svg(symbols[mode]?mode:'transit');
  }
  function renderPhoto(place) {
    const photo=photos[place];
    if(!photo) return '';
    const c=photo.crop;
    const imageStyle=c?` style="width:${c.width/c.w*100}%;height:auto;left:-${c.x/c.w*100}%;top:-${c.y/c.h*100}%"`:'';
    const frameStyle=c?` style="--photo-ratio:${c.w}/${c.h}"`:'';
    const frame=`<span class="stop-photo-frame${c?' is-cropped':''}"${frameStyle}><img src="${escape(photo.src)}" alt="${escape(photo.alt)}" loading="lazy" decoding="async"${imageStyle}></span>`;
    const visual=photo.floorMap ? `<a class="stop-photo-link floor-map" href="${escape(photo.src)}" target="_blank" rel="noopener noreferrer" aria-label="放大${escape(photo.caption)}">${frame}</a>` : photo.source?`<a class="stop-photo-link" href="${escape(photo.source)}" target="_blank" rel="noopener noreferrer" aria-label="查看${escape(photo.caption)}的照片來源">${frame}</a>`:frame;
    const credit=photo.source?`<a href="${escape(photo.source)}" target="_blank" rel="noopener noreferrer">${escape(photo.author)}</a>${photo.license && photo.licenseUrl?` · <a href="${escape(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escape(photo.license)}</a>`:''}`:'來源：本機訂房資料';
    return `<figure class="stop-photo">${visual}<figcaption><span>${escape(photo.caption)}</span><small>${credit}</small></figcaption></figure>`;
  }
  function renderRaceGuide() {
    const races = [
      ['1R','09:50','2 歲未勝利・泥地 1,400 m'],
      ['2R','10:20','2 歲未勝利（雌馬）・草地外圈 1,600 m'],
      ['3R','10:50','2 歲未勝利・泥地 1,800 m'],
      ['4R','11:20','2 歲未勝利・草地外圈 1,800 m'], ['5R','12:10','2 歲新馬・草地 2,000 m'],
      ['6R','12:40','2 歲新馬・泥地 1,200 m'], ['7R','13:10','3 歲以上一勝級・泥地 1,800 m'],
      ['8R','13:45','3 歲以上二勝級・泥地 1,200 m'], ['9R','14:20','山茶花賞・2 歲一勝級・草地 1,200 m'],
      ['10R','14:55','妙見山錦標・3 歲以上三勝級・泥地 1,200 m'],
      ['11R','15:30','鳴尾記念 GⅢ・草地外圈 1,800 m'],
      ['12R','16:10','3 歲以上一勝級・草地 2,000 m']
    ];
    return `<section class="race-guide" aria-label="阪神競馬入門指南">
      <div class="race-guide-head"><span class="race-tag">12/05 SAT · HANSHIN</span><h4>第一次看賽馬：先看馬，再看比賽</h4><p>以下時間均為日本時間；活動及發跑安排可能變動。</p></div>
      <div class="race-facts"><div><small>一般入場</small><strong>免費入場日</strong><span>當日可現場入場；指定席另計</span></div><div><small>停車費</small><strong>車輛 2,000 日圓</strong><span>JRA 直營停車場・開催日參考</span></div></div>
      <p class="race-copy">JRA 公告 12/5 為「フリーパスの日」，一般入場免費；第 5 回阪神也有不需事前預約的當日入場方式。入場時依入口指示辦理；如需指定席，請先查預約與費用。停車場是否有位、開放時間及當日入場細節出發前再查。</p>
      <div class="race-morning"><h5>建議早上的節奏</h5><ol><li><b>07:55</b><span>從 BAKURO 退房取車出發；開車約 44 分鐘，停車及步行另預留時間。</span></li><li><b>約 08:39</b><span>估計抵達賽馬場附近；開門、停車及入場時間以當日公告和現場為準。</span></li><li><b>約 09:20</b><span>到「パドック」展示圈看 1R 馬匹；馬一般約在發跑前 30 分鐘進展示圈，實際以現場為準。</span></li><li><b>09:50／10:20／10:50</b><span>依目前資料看第 1、2、3 場；發跑與展示圈時間請再核對 JRA 公告。</span></li><li><b>約 11:10</b><span>假設看完第 3 場、步行回停車場後開車離開；若離場塞車會再延後。</span></li></ol></div>
      <div class="race-options"><div><b>看到第 3 場</b><strong>假設 11:10 開車離場</strong><span>約 13:00 抵達宮津 Lawson</span></div></div>
      <p class="race-caution">離場時間是規劃假設，實際賽事、走回車位、排隊與車流可能不同。照原順序每站停 1 小時，INE CAFE 與舟屋食堂都會在關門後才到達。</p>
      <div class="race-alternative"><h5>營業時間衝突</h5><p>依伊根町觀光協會資料，INE CAFE <strong class="hours-inline">17:00 關門、16:30 最後點餐</strong>；本方案預計 17:19 到。舟屋食堂 <strong class="hours-inline">16:00 關門、午餐 14:45 最後點餐</strong>；本方案預計 19:27 到。要在兩家用餐需重新安排順序或停留時間。</p><p>天橋立冬季<strong class="hours-inline">吊椅上山末班 16:30、下山末班 16:50；單軌上山末班 16:20</strong>。排隊、停車或天候變動都可能影響時間。</p><div class="race-links">${link('https://www.ine-kankou.jp/taste/ine-cafe','INE CAFE 營業資訊')}${link('https://www.ine-kankou.jp/taste/funayasyokudou','舟屋食堂營業資訊')}${link('https://www.viewland.jp/lift_mono/','天橋立吊椅與單軌資訊')}</div></div>
      <h5>當日場次參考</h5><p class="race-copy">JRA 公布的 12 場預定時間如下，點 JRA 或 Yahoo 可看最新變動。早上離場<strong>看不到下午的鳴尾記念</strong>。</p>
      <div class="race-table-wrap"><table class="race-table"><thead><tr><th scope="col">場次</th><th scope="col">發跑</th><th scope="col">賽事／賽道</th></tr></thead><tbody>${races.map(r=>`<tr><th scope="row">${escape(r[0])}</th><td>${escape(r[1])}</td><td>${escape(r[2])}</td></tr>`).join('')}</tbody></table></div>
      <p class="race-source">12 場預定時間查核於 2026/12/03；JRA 預定賽程可能調整，正式出馬表通常於賽事週四 16:00 左右公布，馬號、騎師、賠率及截止時間請以當日顯示為準。</p>
      <h5>看完馬怎麼買馬券？</h5><div class="race-steps"><div><span aria-hidden="true">🐎</span><strong>1 · 先到展示圈</strong><p>看「パドック」裡這一場的馬匹步態與狀態，對照出馬表上的馬號。照片是歷年資料照，並非本次出賽馬。</p></div><div><span aria-hidden="true">✎</span><strong>2 · 填投注卡</strong><p>拿現場「マークカード」並依指示塗選「阪神」、場次、投注種類與馬號。初學可認識「單勝（単勝）」：所選馬拿第一才算中。</p></div><div><span aria-hidden="true">¥</span><strong>3 · 到售票機</strong><p>把卡投入對應的自動售票機，按機器指示投入日圓現金；通常以 100 日圓為單位。先核對場次、馬號與金額，取走馬券及找零。</p></div><div><span aria-hidden="true">🏁</span><strong>4 · 觀賽與兌獎</strong><p>在截止前完成購買，再到跑道旁看比賽；保留馬券，賽後確認正式結果及派彩，若中獎按現場指示到払い戻し機兌領。</p></div></div>
      <div class="ticket-example" aria-label="示意投注卡範例"><div><small>虛構教學範例・非實際出馬表</small><strong>阪神　1R　単勝</strong></div><div><span>馬號</span><b>03</b><span>金額</span><b>¥100</b></div></div>
      <p class="race-copy">舉例僅表示「阪神 1R、買 3 號馬單勝 100 日圓」，不代表 3 號確定出賽或推薦投注。現場操作與停止售票時間請看機器和廣播；展示圈與售票處有距離，建議提早數分鐘購票。未滿 20 歲不得購買馬券，也可以完全不下注只觀賽。</p>
      <div class="race-links">${link('https://www.jra.go.jp/keiba/calendar2026/2026/12/1205.html','JRA 當日完整預定賽程')}${link('https://sports.yahoo.co.jp/keiba/race/list/26090501','Yahoo 阪神賽程')}${link('https://www.jra.go.jp/facilities/race/hanshin/news/nyujou.html','JRA 阪神入場方式')}${link('https://www.jra.go.jp/facilities/race/hanshin/access/index.html','JRA 停車與交通')}${link('https://www.jra.go.jp/facilities/race/hanshin/rcmap/','JRA 場內地圖')}${link('https://jra-fun.jp/event/hanshin/202605/','JRA 活動與免費日')}</div>
    </section>`;
  }
  function stopTiming(day, item) {
    const time=value=>schedule.format(day,value);
    if(item.role==='start') return '出發時間為規劃起點；準備及當日交通請預留緩衝。';
    if(item.role==='end') return '行程終點；住宿、報到及休息依實際情況安排。';
    if(item.role==='race') return `觀賞至第 3 場 · 預計 ${time(item.departure)} 取車出發`;
    if(item.role==='transfer') return item.stay ? `預留轉乘 ${item.stay} 分鐘；實際候車依班次` : '轉乘銜接；實際候車依班次';
    if(item.role==='pickup') return `回住宿附近取車 · 預留 ${item.stay} 分鐘`;
    if(item.role==='meeting') return `預計 ${time(item.departure)} 一起出發去永觀堂`;
    const duration=item.stay%60===0?`${item.stay/60} 小時`:`${item.stay} 分鐘`;
    const waiting=item.wait?` · 抵達後等候至 ${time(item.begin)}`:'';
    const meeting=item.departure>item.plannedEnd?` · 為會合預留至 ${time(item.departure)}`:'';
    return `停留 ${duration} · ${time(item.begin)}–${time(item.plannedEnd)}${waiting}${meeting}`;
  }
  const googleMode = mode => mode==='walk'?'walking':['car','taxi'].includes(mode)?'driving':'transit';
  function renderParking(place, open = false) {
    const guide = parking[place];
    if (!guide) return '';
    const heading = guide.hotel ? `${guide.hotel} · 停車選擇` : place === 'rentalIzumisano' ? '還車前臨停' : '附近停車場';
    const lots = guide.lots.map(lot => {
      const directions = `https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${encodeURIComponent(lot.query)}`;
      return `<div class="parking-lot"><h5>${escape(lot.name)}</h5><p class="parking-rate">${escape(lot.rate)}</p><p>${escape(lot.note)}</p><div class="parking-links">${link(directions,'Google 地圖導航','parking-map')}${link(lot.source,'查看收費資料','parking-source')}</div></div>`;
    }).join('');
    return `<details class="parking-guide" data-parking-place="${escape(place)}"${open ? ' open' : ''}><summary>${escape(heading)}<span>${guide.lots.length} 處・含料金</span></summary><div class="parking-content"><p>${escape(guide.note)}</p>${lots}<div class="parking-foot">普通車・日圓 · ${escape(guide.checked || window.TRIP_PARKING_CHECKED)} 查核，以入口標價為準。${guide.source ? link(guide.source,'地點資訊','parking-source') : ''}</div></div></details>`;
  }

  const sharedParking = {chion:'viewland', ine:'inecafe', funaya:'inecafe', delta:'shimogamo'};
  function stopParking(day, group, place) {
    const sharedWith = day.index===4 && ['nishiki','nintendoKyoto'].includes(place) ? 'pokemonKyoto' : sharedParking[place];
    if (!sharedWith) return renderParking(place);
    const index = day.stops.findIndex(stop => stop.place === sharedWith);
    if (index < 0) return '';
    const code = stopCode(day, group, index);
    return `<a class="parking-shared" href="#stop-${escape(code)}">沿用 ${escape(code)} ${escape(places[sharedWith].name)} 的停車場</a>`;
  }

  function renderStops(day, group) {
    const times=schedule.calculate(day,group);
    return day.stops.map((s,i) => {
      const p = places[s.place];
      const nextStop = day.stops[i+1];
      const next = nextStop && places[nextStop.place];
      const tripLeg=next && getLeg(day,group,i);
      const timing=times[i], timeLabel=timing.first==='departure'?'預計出發':'預計抵達';
      const code=stopCode(day,group,i);
      const number=p.coord?`<button class="timeline-number" type="button" data-focus="${escape(code)}" aria-label="在地圖上標示 ${escape(code)} ${escape(p.name)}">${escape(code)}</button>`:`<span class="timeline-number">${escape(code)}</span>`;
      let route='';
      if(tripLeg?.segments?.length) {
        route=`<div class="transport-segments">${tripLeg.segments.map(segment=>`<a class="transport-segment" href="${escape(mapRoute(places[segment.from],places[segment.to],googleMode(segment.mode)))}" target="_blank" rel="noopener noreferrer">${transportIcon(segment.mode)}<span>${escape(segment.duration)} · Google 地圖</span></a>`).join('')}</div>`;
      } else if(next) {
        route=`<a class="stop-link" href="${escape(mapRoute(p,next,googleMode(tripLeg?.mode)))}" target="_blank" rel="noopener noreferrer">查看 Google 地圖當日路線 ↗</a>`;
      }

      const legMarkup=tripLeg?`<div class="transport-leg"><div class="transport-leg-head"><span class="transport-mode">${transportIcon(tripLeg.mode)}<strong>${escape(tripLeg.label)}</strong></span><span class="transport-time">${escape(tripLeg.duration)}</span></div>${tripLeg.note?`<p>${escape(tripLeg.note)}</p>`:''}${route}</div>`:'';
      return `<li class="timeline-item" id="stop-${escape(code)}">${number}<div class="stop-body"><div class="stop-info-grid"><div class="stop-details"><div class="stop-top"><span class="stop-time">${escape(schedule.format(day,timing.arrival))}</span><span class="time-label">${escape(timeLabel)}</span><span class="stop-name">${escape(p.name)}</span></div><p class="stop-meta">${escape(stopTiming(day,timing))}</p>${s.meetup ? `<p class="hours meetup">${escape(s.meetup)}</p>` : ''}${placeHours(p)}${koyoLine(s.place)}${s.note ? `<p class="stop-note">${escape(s.note)}</p>` : ''}<div class="stop-actions">${p.coord?locateButton(code,p.name):''}<a class="stop-link" href="${escape(mapSearch(p))}" target="_blank" rel="noopener noreferrer">景點位置 ↗</a>${p.website && p.website!==p.hoursSource ? `<a class="stop-link" href="${escape(p.website)}" target="_blank" rel="noopener noreferrer">營業資訊 ↗</a>` : ''}</div></div>${renderPhoto(s.place)}</div>${stopParking(day,group,s.place)}${s.pickup ? renderSimPickup() : ''}${s.raceInfo ? renderRaceGuide() : ''}${stopGuide(s.place)}${legMarkup}</div></li>`;
    }).join('');
  }
  const guidePhoto = (src,alt,caption,url=src) => `<figure class="travel-guide-image"><a href="${escape(url)}" target="_blank" rel="noopener noreferrer"><img src="${escape(src)}" alt="${escape(alt)}" loading="lazy"></a><figcaption>${escape(caption)}</figcaption></figure>`;
  function stopGuide(id) {
    if(id==='rentalKix') {
      const guide=window.TRIP_RENTAL_GUIDE;
      return `<details class="event-details" open><summary>從 Toyota 開出機場・影片與分岔路口</summary><p>${escape(guide.note)}</p><p>${link(guide.videoUrl,'從 07:25 觀看原影片')}${guide.mapUrl?' · '+link(guide.mapUrl,guide.mapLabel):''}</p><p class="source-note">影片與路口截圖來源：${escape(guide.author)}。點路口圖可跳到原片時間。</p><div class="guide-frames">${guide.frames.map(f=>guidePhoto(f.src,f.alt,`${f.time}　${f.caption}`,f.url)).join('')}</div></details>`;
    }
    if(id==='hall') {
      return `<details class="event-details" id="nagoya-entry" open><summary>1F 排隊動線、2F 售票與展場入口</summary><p>先到吹上 Hall <strong>1 樓右側直樓梯旁</strong>找紅星「先頭」，面朝館內沿樓梯排成一列，到鐵捲門前按紅箭頭折返。約 07:00 發順序券，領券後留在隊伍；如需暫離，請先告知前後的人。開場時跟著工作人員走觀眾動線，上樓到 <strong>2 樓第 1 Fashion 展示場</strong>；售票處在東館入口旁。圖上的紅色搬入箭頭是攤商搬貨路線，觀眾請跟黑色箭頭。</p><div class="guide-frames">${guidePhoto('assets/places/sufes-nagoya-queue.jpg','主辦排隊圖：1F 紅星在右側直樓梯旁，隊伍朝館內，在鐵捲門前折返。','主辦方・1F 等候隊伍，點圖放大')}${guidePhoto('assets/places/sufes-nagoya-visitor-route.jpg','主辦會場圖：黑色箭頭是來場者動線，2F 東館入口旁有售票處，紅箭頭為攤商搬入。','主辦方・1F 至 2F 觀眾動線與售票處，點圖放大')}${guidePhoto('assets/places/sufes-nagoya-floor2.jpg','會館二樓平面圖：第 1 Fashion 展示場、扶梯與樓梯的位置。','會館・2F 第 1 Fashion 展示場，點圖放大')}</div><p>${link('https://artstorm.co.jp/sufes_top2.htm','主辦方排隊公告')} · ${link('https://artstorm.co.jp/sufes_access2.html','主辦方觀眾動線原圖')} · ${link('https://www.nipc.or.jp/fukiage/floor/2f.html','會館 2F 官方樓層圖')}</p></details>
      <div class="note warning"><strong>12/6 未爆彈處理與交通</strong><p>09:30 起至解除，櫻通線太閤通－今池、東山線榮－池下停駛。吹上站在櫻通線仍行駛的今池－德重段，但無法從名古屋直達。行程採 JR 中央本線 CF 名古屋－金山－鶴舞，再從公園口步行。市府公布的 300 公尺避難區在東區葵三丁目，這條步行路線在其南側。出發前確認 JR 班次及當天公告。</p>${link('https://www.kotsu.city.nagoya.jp/rp/bussubway/TRP0005660.htm','交通局停駛與恢復公告')} · ${link('https://www.city.nagoya.jp/houdou/press-higashi/3004002/3006400.html','市府管制範圍與地圖')} · ${link('https://traininfo.jr-central.co.jp/zairaisen/','JR 東海運行狀況')}</div>`;
    }
    if(id==='nagoyaMeal') {
      const m=window.TRIP_NAGOYA_MEAL;
      return `<div class="note info"><strong>鰻魚三吃便當 ¥3,220（含稅）</strong><p>名古屋站太閤通口出去，下到 ESCA B1 第 77 號。Tabelog 分店評分 3.50／5，1,547 則評論（12/3 查詢）。建議事前電話確認 14:43 取餐，帶上新幹線吃。</p><p><a href="tel:+81524531216">電話預訂 ${escape(m.phone)}</a> · ${link(m.menu,'便當實照、價格及預訂說明')} · ${link(m.reviews,'看這家分店的評價')}</p></div>`;
    }
    if(id==='kixRefund') return `<details class="event-details" open><summary>先審核，再托運・第一航廈 4F</summary><p>免稅品要能當場出示。申報後若機台顯示綠色，依指示完成手續；若顯示紅色，帶護照與商品到海關接受查驗。退稅審核與拿現金在不同樓層。</p>${link('https://www.customs.go.jp/kaigairyoko/taxrefund/map/AIR_04_03_01.svg','日本海關・關西機場 T1 免稅機與檢查場地圖')} · ${link('https://www.customs.go.jp/osaka/news/tax-free-shop_omnipark_260117.htm','大阪海關・先審核後託運')}</details>`;
    if(id==='kixCash') return `<details class="event-details" open><summary>出境後領現金・第一航廈 3F</summary><p>辦完托運、安檢及出境後，依 CASH JAPAN 標示到本館 3F。現金服務需購物店家與退款平台支援，請攜帶購物時使用的護照；若店家或平台另附退款 QR Code 或單據，也一起備好。可由出境審查區旁的 KIX CURRENCY EXCHANGE 找到現金機。T1 現金櫃台服務時間 07:00–24:00；機台每筆最多 ¥100,000，超過請找人工櫃台。CASH JAPAN 標準服務費為平台核定退款額的 10%，部分交易另有上下限，請確認畫面上的實領金額。</p>${guidePhoto('assets/places/kix-tax-refund-guide.jpg','關西機場退稅樓層對照，第一航廈安檢前 4 樓審核、安檢後 3 樓現金機。','旅伴提供的樓層對照圖・本次看第一航廈 T1（上半部）')}${link('https://prtimes.jp/main/html/rd/p/000000422.000045236.html','關西機場・機台位置圖')} · ${link('https://www.cashjapan.com/get-your-refund/','CASH JAPAN 支援平台與營業時間')} · ${link('https://www.cashjapan.com/terms-and-conditions/','現金服務費及限額')} · ${link('https://www.kansai-airport.or.jp/flight/airlines/315.html','關西機場・台灣虎航櫃台資訊')}</details>`;
    return '';
  }
  function dealerCard(dealer) {
    const ig = dealerInstagram[dealer.name];
    const search = [dealer.name, ...(ig?.accounts || [])].join(' ').toLocaleLowerCase();
    const labels = {organizer:'主辦方提供', brand:'品牌頁連結', matched:'公開名稱及作品吻合', possible:'同名候選・待確認'};
    const profiles = ig?.accounts.map(handle => `<a class="dealer-instagram" href="https://www.instagram.com/${encodeURIComponent(handle)}/" target="_blank" rel="noopener noreferrer" aria-label="在 Instagram 查看 ${escape(dealer.name)} 的 ${escape(handle)}"><span aria-hidden="true">◎</span> @${escape(handle)}</a>`).join('') || '';
    const other = dealer.url && !/instagram\.com/i.test(dealer.url) ? `<a class="dealer-other" href="${escape(dealer.url)}" target="_blank" rel="noopener noreferrer">主辦方提供的其他連結</a>` : '';
    const lookup = !ig ? `<a class="dealer-other" href="https://www.google.com/search?q=${encodeURIComponent(`${dealer.name} 玩具 Instagram`)}" target="_blank" rel="noopener noreferrer">搜尋此攤商的 IG</a>` : '';
    return `<article class="dealer-profile${ig ? '' : ' dealer-unconfirmed'}" data-dealer-item data-dealer-search="${escape(search)}"><strong>${escape(dealer.name)}</strong>${profiles ? `<div class="dealer-profiles">${profiles}</div><span class="dealer-source">${escape(labels[ig.source] || '')}</span>` : '<span class="dealer-source">IG 尚未確認</span>'}${other}${lookup}</article>`;
  }
  function dealerMarkup() {
    const found = dealers.filter(d => dealerInstagram[d.name] && dealerInstagram[d.name].source !== 'possible');
    const possible = dealers.filter(d => dealerInstagram[d.name]?.source === 'possible');
    const unknown = dealers.filter(d => !dealerInstagram[d.name]);
    const accounts = found.reduce((count, d) => count + dealerInstagram[d.name].accounts.length, 0);
    return `<div class="dealer-intro"><h4>攤商 Instagram・看作品</h4><p>目前找到 <strong>${found.length} 組攤商、${accounts} 個 IG 帳號</strong>。點帳號可直接看作品；部分帳號依公開名稱及作品配對，出攤情況請再確認。</p><label class="dealer-search-label" for="dealer-search">搜尋攤商或 IG 帳號</label><input id="dealer-search" class="dealer-search" type="search" placeholder="例如 headlockstudio、軟膠品牌名稱" autocomplete="off"><p id="dealer-search-status" class="source-note" role="status" aria-live="polite" hidden></p></div>
      <section class="dealer-section"><h5>已找到 IG <span>${found.length} 組</span></h5><div class="dealer-profile-grid">${found.map(dealerCard).join('')}</div></section>
      <section class="dealer-section dealer-candidates"><h5>同名帳號・尚待確認 <span>${possible.length} 組</span></h5><p class="source-note">找到名稱及類型相近的 IG，但尚不能確定就是這次的攤商。</p><div class="dealer-profile-grid">${possible.map(dealerCard).join('')}</div></section>
      <details class="event-details dealer-section" id="dealer-unconfirmed"><summary>尚未確認 IG 的 ${unknown.length} 組攤商</summary><p class="source-note">目前沒有足夠資訊配對 IG；可點連結自行搜尋，或查看主辦方提供的其他網站。搜尋結果仍需核對，這也不代表他們沒有帳號。</p><div class="dealer-profile-grid">${unknown.map(dealerCard).join('')}</div></details>
      <p class="source-note">查核至 2026/11/23。IG 可能需要登入；主辦方名單未標明場次日期，且品牌上榜不代表設計師本人確定到場。</p>`;
  }
  function renderEvent() {
    const official='https://artstorm.co.jp/sufes2.html';
    const listing='https://artstorm.co.jp/fesmini_nagoya%26bunka.html';
    const poster='https://artstorm.co.jp/sufes_top2.htm';
    return `<section class="event-card" aria-labelledby="event-title"><div class="event-heading"><span class="event-badge">TOY EVENT</span><div><h3 id="event-title">SUPER FESTIVAL 名古屋</h3><p>スーパーフェスティバル＆モダン文化マーケット</p></div></div>
      <div class="event-facts"><div class="event-fact"><small>日期與開放時間</small><strong class="hours-inline">12/6（日）11:00–16:00</strong></div><div class="event-fact"><small>會場</small><strong>名古屋・吹上 Hall 2F</strong></div></div>
      <div class="reminder">出門前記得帶：台灣零食 ＋ 日本現金<small>準備送給設計師的零食，以及現場購物／交通所需現金。零食建議保留原包裝並避開肉製品，依日本入境檢疫規定為準。</small></div>
      <h4>當日票與早上排隊</h4><p>11:00–16:00 開放，現場購票。成人與國中生以上 ¥1,500，小學生 ¥800，學齡前免費。主辦方公告本場沒有先行入場，早上約 07:00 發放排隊順序券。拿券後仍要留在隊伍，不能代人佔位。請依 1 樓的圖從紅星處排起，再依工作人員引導到 2 樓。<a href="#nagoya-entry">查看排隊圖、觀眾入場動線與二樓平面圖</a>。</p>
      <h4>參展品牌與攤商</h4><p>名古屋官網目前列出 <strong>${dealers.length} 筆攤商／品牌</strong>，包含 headlockstudio、PLANET-X、シカルナ・工房、T-BASE JAPAN 等。名單本身未標明場次日期；品牌上榜不等於設計師本人確定到場，請點各帳號再確認。</p>
      <p>HEADLOCK STUDIO 已公告 12/6 會場商品的<strong>事前抽選已結束</strong>；公告未保證設計師本人出席。若已參加抽選，請依個別通知確認購買辦法。</p>
      <div class="event-actions">${link(poster,'本次入場、票價及排隊公告')}${link(official,'名古屋場官方網站')}${link(listing,'官方完整攤商名單')}${link('https://www.instagram.com/p/De-XHBlTnT7/','HEADLOCK 商品抽選公告')}${link('https://artstorm.co.jp/sufes_access2.html','官方會場交通')}</div>
      ${dealerMarkup()}
      <details class="event-details"><summary>查看官方活動海報</summary><img class="poster" src="assets/sufes-nagoya-2026.jpg" alt="SUPER FESTIVAL 名古屋官方海報：2026 年 12 月 6 日，11:00 至 16:00，吹上 Hall 2 樓" loading="lazy"><p class="source-note">圖片來源：${link(poster,'ART STORM 官方海報','text-link')}</p></details></section>`;
  }
  function flexCard(item, today=null) {
    const d = item.destination, o = today || item.suggested, key = flexKey(item);
    const origin = o && places[o.from];
    const start = origin && {query:origin.coord ? origin.coord.join(',') : origin.query};
    const suggest = today ? `當天順路 · ${today.route.minutes} 分鐘` : o ? `建議 ${dayLabel(o)}${flexGroupNote(item)}` : '尚無順路日，另行安排';
    const route = o ? `<p class="flex-route">${link(mapRoute(start, d, o.route.mode), flexRouteLabel(o), 'text-link')}</p>` : '';
    const alternative = d.alternative && start ? `<p>${escape(d.alternative.note)}<br>${link(mapRoute(start, d, d.alternative.mode),'查看大眾運輸路線','text-link')}</p>` : '';
    const others = [...new Map(item.options.filter(x => !o || x.day !== o.day).map(x => [x.day, x])).values()];
    const otherDays = others.length ? `<p class="flex-other">其他也順路的日子：${escape(others.map(x => `${x.date}（${x.weekday}）`).join('、'))}</p>` : o ? '<p class="flex-other">只有這一天順路。</p>' : '';
    const credit = d.photoSource ? `<small class="optional-credit">${link(d.photoSource, d.photoCredit, 'text-link')}</small>` : '';
    return `<article class="optional-place-card" id="flex-${escape(d.id)}">
        <a href="${escape(d.website)}" target="_blank" rel="noopener noreferrer" aria-label="查看${escape(d.name)}官方資訊"><img src="${escape(d.photo)}" alt="${escape(d.alt)}" loading="lazy"></a>
        <div><div class="flex-card-head">${d.coord ? `<button class="flex-code" type="button" data-focus="${escape(key)}" aria-label="在地圖上標示 ${escape(item.code)} ${escape(d.name)}">${escape(item.code)}</button>` : `<span class="flex-code">${escape(item.code)}</span>`}<span class="flex-suggest">${escape(suggest)}</span></div>
        <h3>${escape(d.name)}</h3>${placeHours(d,true)}${koyoLine(d.id)}${d.details ? `<p>${escape(d.details)}</p>` : ''}${d.note ? `<p>${escape(d.note)}</p>` : ''}${route}${alternative}${otherDays}<div class="flex-actions">${d.coord ? locateButton(key, d.name) : ''}${link(mapSearch(d), 'Google 地圖', 'text-link')}${d.website!==d.hoursSource ? link(d.website, '官方資訊', 'text-link') : ''}</div>${d.parking ? renderParking(d.parking, true) : ''}${credit}</div>
      </article>`;
  }
  // 彈性景點固定列在頁面最下方：不論選哪一天都看得到全部，依建議參訪日排序。
  function renderFlexSection() {
    const host = document.querySelector('#optional-places');
    if (!host) return;
    const selected=days.find(d=>d.index===state.day);
    if (selected) {
      const nearby=flexPlan.map(item=>({item,option:flexOn(item,selected)})).filter(x=>x.option);
      const others=flexPlan.filter(item=>!flexOn(item,selected));
      const extra=others.length?`<details class="event-details other-flex"><summary>其他 ${others.length} 個地圖標記・查看景點資料</summary><div class="optional-grid">${others.map(item=>flexCard(item)).join('')}</div></details>`:'';
      host.innerHTML=`<div class="section-heading"><div><div class="kicker">IF TIME ALLOWS</div><h2 id="optional-places-title">當天順路的彈性景點</h2><p>${escape(selected.date)} 這條路線有 ${nearby.length} 處可在單程一小時內、開放時間內抵達。地圖上也標有其餘彈性景點。</p></div></div><div class="optional-grid">${nearby.map(x=>flexCard(x.item,x.option)).join('')}</div>${extra}`;
      return;
    }
    const byDay = new Map();
    flexPlan.forEach(item => { const index = item.suggested ? item.suggested.day : 0; byDay.set(index, [...(byDay.get(index) || []), item]); });
    const blocks = [...byDay].map(([index, items]) => {
      const day = days.find(d => d.index === index);
      const heading = day ? `<span class="flex-day-tag">DAY ${index}</span><strong>${day.date} 週${day.weekday}</strong><small>${escape(day.title)}</small><button class="flex-day-open" type="button" data-open-day="${index}" data-open-group="friends">看這天行程</button>` : '<span class="flex-day-tag">其他</span><strong>尚無順路日</strong>';
      return `<section class="flex-day" style="--route-color:${day ? routeStyles[index].color : '#6f817c'}"><h3 class="flex-day-title">${heading}</h3><div class="optional-grid">${items.map(item=>flexCard(item)).join('')}</div></section>`;
    }).join('');
    host.innerHTML = `<div class="section-heading"><div><div class="kicker">IF TIME ALLOWS</div><h2 id="optional-places-title">彈性景點</h2><p>全部 ${flexPlan.length} 處都在這裡，依建議參訪的天數排序；代號「彈1」起，與地圖上的深色方形標記相同。點代號或「在地圖上標示」，地圖會移到那裡並閃爍。</p></div></div>${blocks}`;
  }

  // 紅葉現況一覽：每個賞楓點的目前狀況（主要來源附現場照片連結）、京都市官方每次更新的變化，以及追蹤最新狀況的連結。
  function renderKoyoSection() {
    const host = document.querySelector('#koyo');
    const ids = Object.keys(koyo.spots);
    if (!host || !ids.length) return;
    const visits = id => {
      const flex = flexPlan.find(item => item.destination.id === id);
      if (flex) return [{key:flexKey(flex), code:flex.code, flex:true, color:flexColor, text:flex.suggested ? `建議 ${dayLabel(flex.suggested)}` : '彈性景點'}];
      return days.flatMap(day => (day.index === 3 ? ['friends','jiawei'] : ['friends']).flatMap(group =>
        (group === 'jiawei' ? day.alternate.stops : day.stops).map((stop, i) => stop.place === id && {key:stopCode(day,group,i), code:stopCode(day,group,i), color:routeStyle(day,group).color, text:`${day.date}（${day.weekday}）`}).filter(Boolean)));
    };
    const rows = ids.map(id => {
      const spot = koyo.spots[id], now = koyoNow(id);
      const when = visits(id).map(v => `<span class="koyo-visit"><button class="koyo-code${v.flex ? ' is-flex' : ''}" type="button" style="--route-color:${v.color}" data-focus="${escape(v.key)}" aria-label="在地圖上標示 ${escape(v.code)} ${escape(spot.name)}">${escape(v.code)}</button>${escape(v.text)}</span>`).join('');
      const detail = spot.report ? `<p class="koyo-notes">${escape(spot.report.notes)}</p>` : spot.souda
        ? `<p class="koyo-notes">${escape(spot.souda.notes)}</p><small>現場用語：${escape(now.ja)} · 往年見頃 ${escape(spot.souda.usual)}</small>`
        : `<small>官方用語：${escape(now.ja)} · 主要來源沒有收錄這一處</small>`;
      const differs = now.differs ? `<p class="koyo-differs">京都市官方 ${escape(koyo.official.updated)}已列為「${escape(koyo.levels[now.official].label)}」，和現場回報不同；現場照片是 ${escape(spot.souda.shot)} 拍的，請兩邊都看。</p>` : '';
      const strip = spot.navi ? `<div class="koyo-history"><ol class="koyo-strip" aria-label="${escape(spot.name)}：京都市官方各次更新的紅葉狀況">${spot.navi.history.map((step, i) => `<li title="${escape(koyo.dates[i])} ${escape(koyo.levels[step].label)}"><span class="koyo-cell koyo-lv${step}" aria-hidden="true">${escape(koyo.levels[step].mark)}</span><small>${escape(koyo.dates[i])}</small><span class="sr-only">${escape(koyo.levels[step].label)}</span></li>`).join('')}</ol></div>` : '';
      return `<article class="koyo-row"><div class="koyo-name"><h3>${escape(spot.name)}</h3><div class="koyo-visits">${when}</div></div><div class="koyo-now"><div class="koyo-now-head">${koyoChip(id, '')}<span class="koyo-when">${escape(now.when)}</span></div>${detail}${differs}<div class="koyo-links">${koyoLinks(id,now,true)}${spot.note ? `<small>${escape(spot.note)}</small>` : ''}</div></div>${strip}</article>`;
    }).join('');
    const legend = Object.entries(koyo.levels).map(([step, level]) => `<span class="legend-item"><span class="koyo-cell koyo-lv${step}" aria-hidden="true">${escape(level.mark)}</span>${escape(level.label)}</span>`).join('');
    host.innerHTML = `<div class="section-heading"><div><div class="kicker">MAPLE WATCH</div><h2 id="koyo-title">紅葉現況</h2><p>逐點查核 ${ids.length} 處，查核時間：<strong>${escape(koyo.checked)}（日本時間）</strong>。每處都列出最近可確認的回報；照片可能拍得更早。京都市的歷史色塊只列已公布的觀測。</p></div></div>
      <div class="koyo-card">${rows}<div class="koyo-legend" aria-label="色塊代表的紅葉狀況"><strong>每一處的色塊</strong>是京都市官方每週二、五更新的紀錄，一格一次，由左到右看變化：${legend}</div><p class="koyo-source">實拍來源含 ${link(koyo.main.url, koyo.main.name, 'text-link')}、寺社與現場投稿；各處附原始連結。${link(koyo.official.url,koyo.official.name,'text-link')} 最近一期為 ${escape(koyo.official.updated)}，下次預定 ${escape(koyo.official.next[0])}。</p></div>`;
  }

  function renderDay(day) {
    const isAlternate = day.index === 3 && state.group === 'jiawei';
    const current = getCurrent(day);
    const todays = flexPlan.filter(item => flexOn(item, day));
    const optionalLink = todays.length ? `<a class="optional-jump" href="#optional-places">今天順路的彈性景點 ${todays.length} 處（${escape(todays.map(item => item.code).join('、'))}）↓</a>` : '';
    itinerary.style.setProperty('--route-color',routeStyle(day,state.group).color);
    const guide=!isAlternate && dayGuides[String(day.index)]?`<div class="note info">${escape(dayGuides[String(day.index)])}</div>`:'';
    const after=!isAlternate && returnNotes[String(day.index)]?`<p class="return-note"><strong>回程與取車</strong><br>${escape(returnNotes[String(day.index)])}</p>`:'';
    itinerary.innerHTML = `<div class="day-banner"><div><div class="kicker">DAY ${day.index} · ${escape(current.area.toUpperCase())}</div><h2>${escape(current.title)}</h2><p>${escape(current.summary)}</p>${optionalLink}</div><span class="date-pill">${day.date} 週${day.weekday}</span></div>${renderNotes(current.notes)}${guide}<section class="timeline-card" aria-labelledby="timeline-title"><div class="timeline-card-head"><h3 id="timeline-title">${isAlternate ? '建議交通與時間' : '今日行程'}</h3><span>預計抵達及停留</span></div><p class="timeline-mode-note">依各站停留及交通逐站推算；一般 1 小時、指定寺社與錦市場 2 小時、名古屋展場 3 小時，Outlet 逛到商店關門前。12/5 賽馬備案保留至第 3 場；12/8 京都退房後直達梅田。會合、住宿與轉乘依各站標示。交通為 ${escape(window.TRIP_TRANSPORT_CHECKED || '2026/11/25')} 查詢快照及標示的吊椅時間，非即時預測；另計停車、候車及排隊。</p><ol class="timeline">${renderStops(current,state.group)}</ol>${after}</section>${isAlternate ? renderEvent() : ''}`;
  }
  function initMap() {
    if (!window.L) { document.querySelector('#map-fallback').hidden=false; return; }
    map = L.map('map', {scrollWheelZoom:false, zoomControl:true, minZoom:5}).setView([35.1,135.7],7);
    map.on('resize', () => {
      const target = state.focus && findTarget(state.focus);
      if (target) map.setView(target.coord, map.getZoom(), {animate:false}); else fitCurrentRoute();
      redrawMarkers();
    });
    map.on('zoomend', redrawMarkers);
    map.on('popupopen', e => { const entry = drawn.find(d => d.marker === e.popup._source); popupKey = entry ? clusterLabel(entry).lead.key : null; });
    map.on('popupclose', () => { popupKey = null; });
    const warning=document.querySelector('#map-fallback');
    map.attributionControl.addAttribution('<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a> · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener noreferrer">回報地圖問題</a>');
    let vectorLayer, fallbackStarted=false, timer;
    const useFallback = () => {
      if (fallbackStarted) return;
      fallbackStarted=true;
      clearTimeout(timer);
      if (vectorLayer) {
        try { if(map.hasLayer(vectorLayer)) map.removeLayer(vectorLayer); } catch (_) { vectorLayer.getContainer()?.remove(); }
      }
      const tiles=L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png', {
        maxZoom:18,
        attribution:'<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener noreferrer">地理院タイル（国土地理院）</a>'
      });
      let errors=0;
      tiles.on('loading',()=>{errors=0; warning.hidden=true;});
      tiles.on('tileerror',event=>{event.tile.style.visibility='hidden'; if(++errors>=2) warning.hidden=false;});
      tiles.addTo(map);
    };
    try {
      if (!window.maplibregl || !L.maplibreGL || (typeof maplibregl.supported === 'function' && !maplibregl.supported())) throw new Error('Vector maps unavailable');
      vectorLayer=L.maplibreGL({
        style:'https://tiles.openfreemap.org/styles/positron',
        attributionControl:{customAttribution:'<a href="https://openfreemap.org/" target="_blank" rel="noopener noreferrer">OpenFreeMap</a> · © <a href="https://openmaptiles.org/" target="_blank" rel="noopener noreferrer">OpenMapTiles</a>'}
      });
      vectorLayer.addTo(map);
      const gl=vectorLayer.getMaplibreMap();
      let errors=0;
      timer=setTimeout(()=>{if(!gl.isStyleLoaded()) useFallback();},8000);
      gl.on('load',()=>{clearTimeout(timer); warning.hidden=true;});
      gl.on('error',()=>{if(++errors>=3) useFallback();});
    } catch (error) { console.warn('Map style unavailable:', error.message); useFallback(); }
    mapLayer = L.layerGroup().addTo(map);
    markerLayer = L.layerGroup().addTo(map);
    const tool = (position, text, label, onClick) => {
      const Control = L.Control.extend({options:{position}, onAdd() {
        const button = L.DomUtil.create('button', 'map-tool');
        button.type = 'button'; button.textContent = text; button.setAttribute('aria-label', label);
        L.DomEvent.disableClickPropagation(button);
        L.DomEvent.on(button, 'click', onClick);
        return button;
      }});
      new Control().addTo(map);
    };
    tool('topright', '顯示全部路線', '取消標示並顯示全部路線', () => { clearFocus(); map.closePopup(); fitCurrentRoute(); });
  }
  function drawLine(coords, dashed, overview, color) {
    if (coords.length<2) return;
    const main={color,weight:overview?3:4,opacity:overview?.82:.95,lineCap:'round',lineJoin:'round'};
    if(dashed) main.dashArray=overview?'3 7':'5 8';
    if(!overview) L.polyline(coords,{color:'#fff',weight:7,opacity:.85,lineCap:'round',lineJoin:'round',interactive:false}).addTo(mapLayer);
    L.polyline(coords,{...main,interactive:false}).addTo(mapLayer);
  }
  function drawArrow(coords, color) {
    if(coords.length<2) return;
    const i=Math.floor(coords.length/2), before=coords[Math.max(0,i-1)], after=coords[Math.min(coords.length-1,i+1)];
    const angle=Math.atan2((after[1]-before[1])*Math.cos(coords[i][0]*Math.PI/180),after[0]-before[0])*180/Math.PI;
    if(!Number.isFinite(angle)) return;
    const icon=L.divIcon({className:'map-direction-icon',html:`<span style="--route-color:${color};transform:rotate(${angle}deg)">▲</span>`,iconSize:[18,18],iconAnchor:[9,9]});
    L.marker(coords[i],{icon,interactive:false,keyboard:false}).addTo(mapLayer);
  }
  function drawMapSegment(fromId,toId,mode,points,overview,color) {
    const from=places[fromId],to=places[toId];
    if(!from?.coord || !to?.coord || fromId===toId) return;
    points.push(from.coord,to.coord);
    const direct=roads[`${fromId}|${toId}`], reverse=mode==='walk' && roads[`${toId}|${fromId}`];
    const road=direct || (reverse?.mode==='foot' ? {mode:'foot',points:[...reverse.points].reverse()} : null);
    const roadMode=mode==='walk'?'foot':['car','taxi'].includes(mode)?'car':null;
    if(roadMode && road?.mode===roadMode && road.points?.length>1) {
      const path=road.points;
      drawLine(path,false,overview,color);
      if(L.latLng(from.coord).distanceTo(L.latLng(path[0]))>25) drawLine([from.coord,path[0]],true,overview,color);
      if(L.latLng(to.coord).distanceTo(L.latLng(path[path.length-1]))>25) drawLine([path[path.length-1],to.coord],true,overview,color);
      points.push(...path);
      if(!overview) drawArrow(path,color);
    } else {
      // 中央本線途經金山；虛線示意沿線站點，不要求旅客在金山換車。
      const viaKanayama=mode==='rail' && [fromId,toId].sort().join('|')==='nagoyaStation|tsurumai';
      const line=viaKanayama?[from.coord,[35.14296,136.90121],to.coord]:[from.coord,to.coord];
      drawLine(line,true,overview,color);
      if(!overview && L.latLng(from.coord).distanceTo(L.latLng(to.coord))>80) drawArrow(line,color);
    }
  }
  function drawRoute(entry, points, markers, overview) {
    const {route,label,color}=entry;
    const times=schedule.calculate(entry.day,entry.group);
    let previous = null;
    route.stops.forEach((s,i) => {
      const p=places[s.place];
      if (!p.coord) {previous=null; return;}
      points.push(p.coord);
      if (previous) {
        const leg=getLeg(entry.day,entry.group,i-1);
        if(leg?.segments?.length) {
          let last=previous.id;
          leg.segments.forEach(segment=>{
            if(last!==segment.from) drawMapSegment(last,segment.from,'transit',points,overview,color);
            drawMapSegment(segment.from,segment.to,segment.mode,points,overview,color);
            last=segment.to;
          });
          if(last!==s.place) drawMapSegment(last,s.place,'transit',points,overview,color);
        } else {
          drawMapSegment(previous.id,s.place,leg?.mode,points,overview,color);
        }
      }
      const key=p.coord.map(n=>n.toFixed(5)).join(',');
      const marker=markers.get(key) || {coord:p.coord,stops:[]};
      const timing=times[i];
      const time=`${schedule.format(entry.day,timing.arrival)} ${timing.first==='departure'?'出發':'抵達'}`;
      const code=stopCode(entry.day,entry.group,i);
      marker.stops.push({key:code,code,kind:'stop',placeId:s.place,time,place:p,prefix:label,color,meetup:s.meetup});
      markers.set(key,marker);
      previous={coord:p.coord,id:s.place};
    });
  }
  const labelWidth = text => Math.max(40, Math.ceil([...text].reduce((n, ch) => n + (ch.charCodeAt(0) > 255 ? 11.5 : 6.6), 0)) + 18);
  // 合併後的標記以被點選的那一站為代表；沒有點選時顯示第一站。
  function clusterLabel(entry) {
    const lead = entry.stops.find(s => s.key === state.focus) || entry.stops[0];
    return {lead, text:lead.code + (entry.stops.length > 1 ? ` +${entry.stops.length - 1}` : '')};
  }
  function popupHtml(stops) {
    return stops.map(s => {
      const p = s.place, flex = s.kind === 'flex';
      const code = `<span class="popup-code${flex ? ' is-flex' : ''}" style="--marker-color:${s.color}">${escape(s.code)}</span>`;
      const approx = p.approx ? ' · 位置為附近參考' : '';
      const meta = flex
        ? `彈性景點${s.item.suggested ? ` · 建議 ${escape(dayLabel(s.item.suggested))}${escape(flexGroupNote(s.item))}` : ''}${approx}${s.today ? `<br>今天：${escape(flexRouteLabel(s.today))}` : state.day ? '<br>今天沒有符合一小時及開放時段的建議路線' : s.item.suggested ? `<br>${escape(flexRouteLabel(s.item.suggested))}` : ''}`
        : `${escape(s.prefix)} · ${escape(s.time)}${approx}`;
      const anchor = flex ? `#flex-${escape(p.id)}` : `#stop-${escape(s.code)}`;
      const lots = parking[flex ? p.parking : s.placeId];
      const detail = `<a href="${anchor}" data-detail>${flex ? '看景點說明' : '看這一站細節'} ↓</a>${lots ? ` · <a href="${anchor}" data-detail data-open-parking>停車場 ${lots.lots.length} 處與料金 ↓</a>` : ''}`;
      return `<div class="map-popup-stop${s.key === state.focus ? ' is-focus' : ''}"><strong>${code} ${escape(p.name)}</strong><div class="popup-meta">${meta}</div>${s.meetup ? `<p class="hours meetup">${escape(s.meetup)}</p>` : ''}${placeHours(p,flex)}${koyo.spots[s.placeId] ? `<div class="popup-koyo">${koyoChip(s.placeId)} <small>${escape(koyoNow(s.placeId).when)}</small> ${koyoLinks(s.placeId,koyoNow(s.placeId))}</div>` : ''}<div class="popup-links"><a href="${escape(mapSearch(p))}" target="_blank" rel="noopener noreferrer">Google 地圖 ↗</a> · ${detail}</div></div>`;
    }).join('');
  }
  function clusterGroups(groups) {
    const clusters = [];
    for (const item of groups) {
      const point = map.latLngToContainerPoint(item.coord);
      let cluster = clusters.find(c => c.point.distanceTo(point) < 25);
      if (!cluster) { cluster = {point, items:[]}; clusters.push(cluster); }
      cluster.items.push(item);
      if (cluster.items.length > 1) cluster.point = cluster.point.multiplyBy((cluster.items.length - 1) / cluster.items.length).add(point.divideBy(cluster.items.length));
    }
    return clusters.map(c => ({latlng:c.items.length === 1 ? L.latLng(c.items[0].coord) : map.containerPointToLatLng(c.point), stops:c.items.flatMap(item => item.stops)}));
  }
  function drawCluster(cluster, kind) {
    const {stops} = cluster, flex = kind === 'flex';
    const suffix = stops.length > 1 ? ` +${stops.length - 1}` : '';
    const width = Math.max(...stops.map(s => labelWidth(s.code + suffix)));
    const color = new Set(stops.map(s => s.color)).size > 1 ? '#385d60' : stops[0].color;
    const names = [...new Set(stops.map(s => s.place.name))];
    // 彈性景點的標記畫在座標上方並帶一個小尖角，和同一位置的行程點不會互相蓋住。
    const icon = L.divIcon({className:`map-pin map-pin-${kind}`, html:`<span class="map-marker map-marker-code${flex ? ' map-marker-flex' : ''}" style="--marker-color:${color}"></span>`,
      iconSize:[width,30], iconAnchor:flex ? [width/2,41] : [width/2,15], popupAnchor:flex ? [0,-41] : [0,-14]});
    const size = map.getSize(), popupWidth = Math.max(170, Math.min(270, size.x - 102));
    const entry = {stops, kind};
    entry.marker = L.marker(cluster.latlng, {icon, keyboard:true, zIndexOffset:flex ? 300 : 0,
      title:stops.length > 1 ? `這裡有 ${stops.length} 個點：${names.join('、')}（放大可分開）` : `${stops[0].code} ${names[0]}`})
      .on('click keypress', () => setFocus(clusterLabel(entry).lead.key))
      .bindPopup(() => popupHtml(stops), {maxWidth:popupWidth, minWidth:Math.min(190, popupWidth), maxHeight:Math.max(110, Math.min(230, size.y - 150)),
        autoPanPaddingTopLeft:[50,46], autoPanPaddingBottomRight:[8,8]})
      .addTo(markerLayer);
    drawn.push(entry);
  }
  function redrawMarkers() {
    if (!map || !markerLayer) return;
    const reopen = popupKey;
    markerLayer.clearLayers();
    drawn = [];
    clusterGroups(stopGroups).forEach(cluster => drawCluster(cluster, 'stop'));
    clusterGroups(flexGroups).forEach(cluster => drawCluster(cluster, 'flex'));
    applyFocus(false);
    if (reopen) openPopupFor(reopen, false);
  }
  // 被點選的標記換成黃色；flash 為 true 時重新播放閃爍動畫。
  function applyFocus(flash) {
    drawn.forEach(entry => {
      const element = entry.marker.getElement();
      if (!element) return;
      const focused = entry.stops.some(s => s.key === state.focus);
      element.querySelector('.map-marker').textContent = clusterLabel(entry).text;
      element.classList.remove('is-focus', 'is-flash');
      entry.marker.setZIndexOffset(focused ? 1000 : entry.kind === 'flex' ? 300 : 0);
      if (!focused) return;
      if (flash) void element.offsetWidth;
      element.classList.add('is-focus');
      if (flash) element.classList.add('is-flash');
    });
  }
  function syncFocusUI() {
    document.querySelectorAll('[data-focus]').forEach(element => {
      const on = element.dataset.focus === state.focus;
      element.classList.toggle('is-focus', on);
      if (element.hasAttribute('aria-pressed')) element.setAttribute('aria-pressed', String(on));
    });
    const chip = stopBar.querySelector('.map-stop.is-focus');
    if (chip) stopBar.scrollTo({left:chip.offsetLeft - (stopBar.clientWidth - chip.offsetWidth) / 2});
  }
  function setFocus(key, flash = true) { state.focus = key; applyFocus(flash); syncFocusUI(); }
  function clearFocus() { state.focus = null; applyFocus(false); syncFocusUI(); }
  const findTarget = key => [...stopGroups, ...flexGroups].find(group => group.stops.some(s => s.key === key));
  function openPopupFor(key, autoPan) {
    const entry = drawn.find(d => d.stops.some(s => s.key === key));
    if (!entry) return;
    const popup = entry.marker.getPopup();
    popup.options.autoPan = autoPan;
    entry.marker.openPopup();
    popup.options.autoPan = true;
  }
  // 地圖不在畫面上時先捲到地圖，並在地圖左下角浮出一顆按鈕可以回到原本閱讀的位置。
  function revealMap() {
    const rect = map.getContainer().getBoundingClientRect(), top = nav.offsetHeight + 8;
    if (Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, top) >= rect.height * 0.8) return;
    returnY = window.scrollY;
    returnTool.hidden = false;
    window.scrollBy({top:rect.top - top - 10});
  }
  // 點清單上的任何一站：地圖移到該點、標記變黃閃爍並打開說明。
  function focusOnMap(key) {
    if (!map) return;
    if (!findTarget(key)) {
      const stop=/^([1-6])(京|名|備)?-\d+$/.exec(key);
      if (stop) selectDay(Number(stop[1]),stop[2]==='名'?'jiawei':stop[2]==='備'?'backup':'friends');
    }
    const target = findTarget(key);
    if (!target) return;
    revealMap();
    map.closePopup();
    map.stop();
    state.focus = key;
    syncFocusUI();
    const token = ++focusToken;
    const finish = () => {
      if (token !== focusToken) return;
      focusToken++;
      redrawMarkers();
      applyFocus(true);
      openPopupFor(key, true);
    };
    map.once('moveend', finish);
    setTimeout(finish, 1200);
    map.setView(target.coord, Math.max(map.getZoom(), 15));
  }
  function selectRoute(day,group) {
    selectDay(day,group);
  }
  function flexShown() {
    return flexPlan.filter(item => item.destination.coord);
  }
  function buildFlexGroups() {
    const day = days.find(d => d.index === state.day);
    return flexShown().map(item => ({coord:item.destination.coord, stops:[{key:flexKey(item), code:item.code, kind:'flex', placeId:item.destination.id, color:flexColor,
      place:item.destination, item, today:day ? flexOn(item, day) || null : null}]}));
  }
  function renderStopBar() {
    const day = days.find(d => d.index === state.day);
    const stops = day ? getCurrent(day).stops.map((s, i) => {
      const code = stopCode(day, state.group, i), place = places[s.place];
      return `<button class="map-stop" type="button" ${place.coord ? `data-focus="${escape(code)}" aria-pressed="false"` : 'disabled'} aria-label="在地圖上標示 ${escape(code)} ${escape(place.name)}"><span>${escape(code)}</span>${escape(place.name)}</button>`;
    }).join('') : '';
    const flex = flexShown().map(item => `<button class="map-stop is-flex" type="button" data-focus="${escape(flexKey(item))}" aria-pressed="false" aria-label="在地圖上標示彈性景點 ${escape(item.code)} ${escape(item.destination.name)}"><span>${escape(item.code)}</span>${escape(item.destination.name)}</button>`).join('');
    stopBar.hidden = !stops && !flex;
    stopBar.setAttribute('aria-label', day ? '當日行程及所有彈性景點' : '彈性景點');
    stopBar.innerHTML = stops + (flex ? `<span class="map-stop-sep">全部彈性</span>${flex}` : '');
  }
  function fitCurrentRoute() {
    if (!map || !currentMapPoints.length) return;
    if (currentMapPoints.length===1) map.setView(currentMapPoints[0],13,{animate:false});
    else map.fitBounds(L.latLngBounds(currentMapPoints),{padding:[28,28],maxZoom:14,animate:false});
  }
  function renderMap() {
    const day=days.find(d=>d.index===state.day);
    const current=day && getCurrent(day);
    document.querySelector('#map-title').textContent=day ? `${day.date} ${day.index===3?(state.group==='jiawei'?'家偉・名古屋':'西瓜・柏祥・京都'):state.group==='backup'?'賽馬備案':day.index===2?'賞楓主線':'當日路線'}` : '六天路線總覽';
    document.querySelector('#map-intro').textContent=day ? current.summary : '地圖標記對應各站編號；相近景點會合併，放大地圖可分開查看。下方完整列出每天所有行程。';
    const allRoutes=days.flatMap(d=>d.index===3?[routeEntry(d,'friends'),routeEntry(d,'jiawei')]:[routeEntry(d)]);
    const chosen=day ? [routeEntry(day,state.group)] : allRoutes;
    mapDays.hidden=!!day;
    mapDays.innerHTML=day?'':`<div class="map-days-heading"><strong>每天在哪裡</strong><span>點選查看路線</span></div><div class="map-days-grid">${allRoutes.map(entry=>`<button class="map-day-choice" type="button" data-map-day="${entry.day.index}" data-map-group="${entry.group}" style="--route-color:${entry.color}" aria-label="查看第 ${entry.day.index} 天 ${entry.day.date} ${escape(entry.area)}"><span class="map-day-number" aria-hidden="true">${escape(entry.badge)}</span><span class="map-day-copy"><strong>${entry.day.date}${entry.day.index===3?(entry.group==='jiawei'?'・名古屋組':'・京都組'):''}</strong><small>${escape(entry.area)}</small></span></button>`).join('')}</div>`;
    legend.style.setProperty('--route-color',day?chosen[0].color:'#6f817c');
    legend.innerHTML='<span class="legend-item"><span class="route-key"></span>道路參考</span><span class="legend-item"><span class="route-key dashed"></span>大眾運輸／待確認</span><span class="legend-item"><span class="flex-key">彈</span>彈性景點</span><span class="legend-item"><span class="focus-key"></span>你點選的位置</span>';
    if(day) stopBar.style.setProperty('--route-color',chosen[0].color);
    renderStopBar();
    const missing=document.querySelector('#map-missing');
    const missingNames = day ? [...new Set(current.stops.filter(s=>!places[s.place].coord).map(s=>places[s.place].name))] : [];
    missing.hidden=!missingNames.length;
    missing.textContent=missingNames.length ? `尚未確認位置，未標在地圖上：${missingNames.join('、')}。可由下方「景點位置」查詢。` : '';
    if (!map) return;
    map.closePopup();
    mapLayer.clearLayers(); const points=[],markers=new Map();
    chosen.forEach(x=>drawRoute(x,points,markers,!day));
    stopGroups=[...markers.values()];
    flexGroups=buildFlexGroups();
    // 單日地圖用細點線把彈性景點連到當天最近的出發站，並把它們納入地圖範圍。
    flexGroups.forEach(group=>{
      const from=group.stops[0].today && places[group.stops[0].today.from];
      if(from?.coord) L.polyline([from.coord,group.coord],{color:flexColor,weight:2,opacity:.7,dashArray:'1 7',lineCap:'round',interactive:false}).addTo(mapLayer);
      points.push(group.coord);
    });
    currentMapPoints=points;
    map.invalidateSize({pan:false});
    fitCurrentRoute();
    redrawMarkers();
  }
  function render() {renderNav(); state.day ? renderDay(days[state.day-1]) : renderOverview(); renderFlexSection(); renderMap(); syncFocusUI();}
  // 換日期或分組時取消先前的標示。
  function resetFocus() {state.focus=null; returnTool.hidden=true;}
  function selectDay(number,group='friends') {state.day=number;state.group=group;resetFocus();render();}
  // 日期列置頂後，切換日期時把內容帶回置頂列正下方，避免停在新內容的中段或頁尾。
  // 12/6 有分組切換鈕時以它為準，確保切換鈕看得到。
  const workspace = document.querySelector('.workspace');
  function scrollBelowNav(target, onlyIfPast) {
    const top = target.getBoundingClientRect().top - nav.offsetHeight - 8;
    if (onlyIfPast && top >= 0) return;
    window.scrollBy({top});
  }
  nav.addEventListener('click', e=>{const b=e.target.closest('[data-day]');if(b){selectDay(Number(b.dataset.day));scrollBelowNav(groupControl.hidden?itinerary:groupControl,true);}});
  groupControl.addEventListener('click', e=>{const b=e.target.closest('[data-group]');if(b){state.group=b.dataset.group;resetFocus();render();}});
  mapDays.addEventListener('click', e=>{const b=e.target.closest('[data-map-day]');if(b) selectRoute(Number(b.dataset.mapDay),b.dataset.mapGroup);});
  document.addEventListener('click', e=>{
    const target=e.target.closest('[data-focus]');
    if(target){focusOnMap(target.dataset.focus);return;}
    const detail=e.target.closest('[data-detail]');
    if(detail) {returnTool.hidden=true;document.querySelector(detail.getAttribute('href'))?.closest('.other-flex')?.setAttribute('open','');}
    // 從地圖視窗點「停車場與料金」：跳到該站並把停車清單展開
    const lots=e.target.closest('[data-open-parking]');
    if(lots) document.querySelector(lots.getAttribute('href'))?.querySelector('.parking-guide')?.setAttribute('open','');
  });
  returnTool.addEventListener('click', ()=>{returnTool.hidden=true; if(returnY!==null) window.scrollTo({top:returnY});});
  document.addEventListener('click', e=>{const b=e.target.closest('[data-open-day]');if(b){const day=Number(b.dataset.openDay);selectDay(day,b.dataset.openGroup||'friends');scrollBelowNav(groupControl.hidden?workspace:groupControl);}});
  itinerary.addEventListener('input', e=>{
    if (e.target.id !== 'dealer-search') return;
    const query=e.target.value.trim().toLocaleLowerCase();
    let shown=0;
    itinerary.querySelectorAll('[data-dealer-item]').forEach(item=>{const matches=!query || item.dataset.dealerSearch.includes(query);item.hidden=!matches;if(matches) shown++;});
    itinerary.querySelectorAll('.dealer-section').forEach(section=>{section.hidden=!section.querySelector('[data-dealer-item]:not([hidden])');});
    const unconfirmed=itinerary.querySelector('#dealer-unconfirmed');
    if(query && !unconfirmed.open){unconfirmed.open=true;unconfirmed.dataset.searchOpened='true';}
    else if(!query && unconfirmed.dataset.searchOpened){unconfirmed.open=false;delete unconfirmed.dataset.searchOpened;}
    const status=itinerary.querySelector('#dealer-search-status');
    status.hidden=!query;status.textContent=query ? `找到 ${shown} 組攤商。` : '';
  });
  const syncNavHeight = () => document.documentElement.style.setProperty('--day-nav-h', nav.offsetHeight+'px');
  const markNavStuck = () => nav.classList.toggle('is-stuck', window.scrollY>0 && nav.getBoundingClientRect().top<=0.5);
  window.addEventListener('scroll', markNavStuck, {passive:true});
  window.addEventListener('resize', ()=>{syncNavHeight();markNavStuck();});
  document.querySelectorAll('[data-hotel-parking]').forEach(slot => {
    slot.innerHTML = renderParking(slot.dataset.hotelParking);
  });
  const requested=new URLSearchParams(location.search);
  const requestedDay=days.find(d=>String(d.index)===requested.get('day'));
  if(requestedDay) {state.day=requestedDay.index;const g=requested.get('group');state.group=(g==='backup' && requestedDay.backup || g==='jiawei' && requestedDay.alternate) ? g : 'friends';}
  initMap();renderKoyoSection();render();
  if(location.hash==='#nagoya-entry') requestAnimationFrame(()=>document.getElementById('nagoya-entry')?.scrollIntoView());
  syncNavHeight();markNavStuck();
})();

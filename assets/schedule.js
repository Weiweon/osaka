/* 停留與交通時間的規劃假設；時間均為日本當地時間，不代表實際車次或預約。 */
(() => {
  'use strict';
  function key(day, group='friends') {
    if(day.index===2 && group==='backup') return '2-backup';
    if(day.index===3 && group==='jiawei') return '3-jiawei';
    return String(day.index);
  }
  function routeFor(day, group='friends') {
    const branch=group==='backup' ? day.backup : group==='jiawei' ? day.alternate : null;
    return branch ? {...day,...branch} : day;
  }
  const parse = value => {
    const match=/^(\d{2}):(\d{2})$/.exec(value || '');
    return match ? Number(match[1])*60+Number(match[2]) : null;
  };
  function calculate(day, group='friends') {
    const id=key(day,group), route=routeFor(day,group), legs=window.TRIP_LEGS[id];
    if(!legs || legs.length!==route.stops.length-1) throw new Error(`行程交通設定不完整：${id}`);
    let arrival=parse(route.start);
    return route.stops.map((stop,index)=>{
      const rule=stop;
      const wanted=rule.stay ?? (rule.role?0:60);
      const earliest=parse(rule.notBefore);
      const begin=earliest===null?arrival:Math.max(arrival,earliest);
      const fixedDeparture=parse(rule.departAt);
      const closing=parse(rule.closesAt);
      const stay=closing===null?wanted:Math.max(0,Math.min(wanted,closing-begin));
      const plannedEnd=begin+stay;
      const departure=fixedDeparture===null?plannedEnd:Math.max(plannedEnd,fixedDeparture);
      const result={arrival,begin,plannedEnd,departure,stay,role:rule.role || 'visit',wait:begin-arrival,
        first: index===0 ? (rule.role==='start'?'departure':'arrival') : null};
      if(index<legs.length) {
        if(!Number.isFinite(legs[index].minutes)) throw new Error(`交通時間不完整：${id} 第 ${index+1} 段`);
        arrival=departure+legs[index].minutes;
      }
      return result;
    });
  }
  function format(day, minutes) {
    if(!Number.isFinite(minutes)) return '時間待確認';
    const dayOffset=Math.floor(minutes/1440), t=minutes%1440;
    const time=`${String(Math.floor(t/60)).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`;
    if(!dayOffset) return time;
    const [month,date]=day.date.split('/').map(Number);
    const shifted=new Date(Date.UTC(2026,month-1,date+dayOffset));
    return `${String(shifted.getUTCMonth()+1).padStart(2,'0')}/${String(shifted.getUTCDate()).padStart(2,'0')} ${time}`;
  }
  window.TRIP_SCHEDULE={calculate,format,key,routeFor};
})();

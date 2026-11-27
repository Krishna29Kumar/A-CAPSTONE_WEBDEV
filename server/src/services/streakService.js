const iso=(d)=>d.toISOString().slice(0,10);
export function calculateStreaks(checkins,habit={},now=new Date()){
 const done=new Set(checkins.filter(c=>c.completed).map(c=>typeof c.date==='string'?c.date:iso(new Date(c.date))));
 const today=iso(now),dates=[...done].sort();
 if(habit.frequency==='Weekly'){
  const weekOf=(date)=>{const d=new Date(`${date}T00:00:00.000Z`);d.setUTCDate(d.getUTCDate()-d.getUTCDay());return iso(d);};
  const weeks=new Set(dates.map(weekOf));let longest=0,run=0,last=null;
  for(const week of [...weeks].sort()){const d=new Date(`${week}T00:00:00.000Z`),prev=last&&Math.round((d-new Date(`${last}T00:00:00.000Z`))/604800000);run=prev===1?run+1:1;last=week;longest=Math.max(longest,run);}
  const currentWeek=weekOf(today);let cursor=weeks.has(currentWeek)?currentWeek:(()=>{const d=new Date(`${currentWeek}T00:00:00.000Z`);d.setUTCDate(d.getUTCDate()-7);return iso(d);})();let current=0;
  while(weeks.has(cursor)){current++;const d=new Date(`${cursor}T00:00:00.000Z`);d.setUTCDate(d.getUTCDate()-7);cursor=iso(d);}
  return {currentStreak:current,longestStreak:longest,totalCompleted:done.size};
 }
 const scheduled=habit.frequency==='Custom'&&habit.frequencyConfig?.days?.length?new Set(habit.frequencyConfig.days):null;
 const isEligible=date=>!scheduled||scheduled.has(new Date(`${date}T00:00:00.000Z`).getUTCDay());
 const currentDate=new Date(`${today}T00:00:00.000Z`),limit=new Date(currentDate);limit.setUTCDate(limit.getUTCDate()-366*5);
 let longest=0,run=0;for(let d=new Date(limit);d<=currentDate;d.setUTCDate(d.getUTCDate()+1)){const date=iso(d);if(!isEligible(date))continue;if(done.has(date)){run++;longest=Math.max(longest,run);}else run=0;}
 let cursor=new Date(currentDate);if(isEligible(iso(cursor))&&!done.has(iso(cursor)))cursor.setUTCDate(cursor.getUTCDate()-1);let current=0;
 while(cursor>=limit){const date=iso(cursor);if(isEligible(date)){if(!done.has(date))break;current++;}cursor.setUTCDate(cursor.getUTCDate()-1);}
 return {currentStreak:current,longestStreak:longest,totalCompleted:done.size};
}

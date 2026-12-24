export const ZONE = 'America/Los_Angeles'
export const SPOTS = [
 {id:182,name:'Sands',lon:-119.88214,lat:34.40908},
 {id:181,name:'Devereux',lon:-119.87776,lat:34.40604},
 {id:715,name:'Pescaderos',lon:-119.85874,lat:34.40892},
 {id:180,name:'Depressions',lon:-119.84574,lat:34.40450},
 {id:179,name:'Campus Point',lon:-119.84260,lat:34.40488},
 {id:178,name:'Poles',lon:-119.84159,lat:34.40686},
]
export function localDay(date=new Date()) {return new Intl.DateTimeFormat('en-CA',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).format(date)}
export function forecastDays(now=new Date()) {const start=localDay(now);return Array.from({length:7},(_,i)=>new Date(Date.parse(start+'T12:00:00Z')+i*86400000).toISOString().slice(0,10))}
export function numberOrNull(v){return v===null||v===undefined||v===''||!Number.isFinite(Number(v))?null:Number(v)}
export function dailyRows(rows=[],day){return rows.filter(r=>localDay(new Date(r.time*1000))===day)}
export function tideRows(data){return (data.predictions||[]).map(r=>({time:Date.parse(r.t.replace(' ','T')+'Z')/1000,value:numberOrNull(r.v)}))}
export const hourLabel=t=>new Intl.DateTimeFormat('en-US',{timeZone:ZONE,hour:'numeric'}).format(new Date(t*1000))
const inflight=new Map()
export async function cachedFetch(url, refresh=false){
 const key='iv-surf-v1:'+url
 if(!refresh){try{const v=JSON.parse(localStorage.getItem(key));if(v&&Date.now()-v.fetched<20*60000)return {...v,cached:true}}catch{}}
 if(inflight.has(url))return inflight.get(url)
 const promise=(async()=>{const response=await fetch(url,{signal:AbortSignal.timeout(15000)});if(!response.ok)throw new Error('Source unavailable ('+response.status+')');const data=await response.json();if(data.error)throw new Error('Source returned an error');const value={data,fetched:Date.now()};try{localStorage.setItem(key,JSON.stringify(value))}catch{}return value})()
 inflight.set(url,promise);try{return await promise}finally{inflight.delete(url)}
}
export function sourceUrls(days){
 return {
 marine:'https://marine-api.open-meteo.com/v1/marine?latitude=34.40&longitude=-119.87&hourly=swell_wave_height,swell_wave_period,swell_wave_direction,secondary_swell_wave_height,secondary_swell_wave_period,secondary_swell_wave_direction,tertiary_swell_wave_height,tertiary_swell_wave_period,tertiary_swell_wave_direction&models=ncep_gfswave025&forecast_days=8&timeformat=unixtime&timezone=America%2FLos_Angeles',
 wind:'https://api.open-meteo.com/v1/forecast?latitude=34.41&longitude=-119.86&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=mph&forecast_days=8&timeformat=unixtime&timezone=America%2FLos_Angeles',
 tide:`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&application=iv_surf&begin_date=${days[0].replaceAll('-','')}&range=192&datum=MLLW&station=9411340&time_zone=gmt&units=english&interval=h&format=json`,
 tideExtremes:`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&application=iv_surf&begin_date=${days[0].replaceAll('-','')}&range=192&datum=MLLW&station=9411340&time_zone=gmt&units=english&interval=hilo&format=json`,
 }
}
export function hourlyRows(data,field,factor=1){const h=data?.hourly;return (h?.time||[]).map((time,i)=>({time,value:numberOrNull(h[field]?.[i])===null?null:Number(h[field][i])*factor}))}
export function projectMap(lon,lat){
 const scale=256*2**14
 return [(lon+180)/360*scale,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*scale]
}

export const SWELLS = [
 {id:'primary',prefix:'swell_wave',name:'Primary',color:'#226fa5'},
 {id:'secondary',prefix:'secondary_swell_wave',name:'Secondary',color:'#9a632d'},
 {id:'tertiary',prefix:'tertiary_swell_wave',name:'Tertiary',color:'#7d63ad'},
]
export function valueAt(data,field,time){
 const index=data?.hourly?.time?.indexOf(time)??-1
 return index<0?null:numberOrNull(data.hourly[field]?.[index])
}
export function swellComponents(data,time){
 return SWELLS.map(s=>({...s,height:valueAt(data,s.prefix+'_height',time)===null?null:valueAt(data,s.prefix+'_height',time)*3.28084,period:valueAt(data,s.prefix+'_period',time),direction:valueAt(data,s.prefix+'_direction',time)}))
}
export function windAt(data,time){
 return {speed:valueAt(data,'wind_speed_10m',time),gusts:valueAt(data,'wind_gusts_10m',time),direction:valueAt(data,'wind_direction_10m',time)}
}
export function hoursForDay(day){
 const start=Date.parse(day+'T00:00:00Z')/1000
 return Array.from({length:48},(_,i)=>start+i*3600).filter(t=>localDay(new Date(t*1000))===day)
}
export function nearestHourIndex(hours,now=new Date()){
 const time=now.getTime()/1000
 return hours.reduce((best,hour,index)=>Math.abs(hour-time)<=Math.abs(hours[best]-time)?index:best,0)
}
export function incomingArrow([x,y],from,length=120,gap=12){
 if(numberOrNull(from)===null)return null
 const r=from*Math.PI/180,dx=Math.sin(r),dy=-Math.cos(r)
 return {start:[x+dx*length,y+dy*length],end:[x+dx*gap,y+dy*gap]}
}
export function compassName(degrees){
 if(numberOrNull(degrees)===null)return '—'
 return ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'][Math.round(((degrees%360)+360)%360/22.5)%16]
}

export function tideEvents(data,day){
 return dailyRows((data?.predictions||[]).filter(r=>r.type==='H'||r.type==='L').map(r=>({time:Date.parse(r.t.replace(' ','T')+'Z')/1000,value:numberOrNull(r.v),type:r.type})).filter(r=>Number.isFinite(r.time)&&r.value!==null),day).sort((a,b)=>a.time-b.time)
}
export function spacedArrow(target,direction,maxLength,tails=[]){
 let best=incomingArrow(target,direction,maxLength,14),distance=-1
 for(let length=maxLength;length>=14;length--){
  const arrow=incomingArrow(target,direction,length,14)
  const clearance=Math.min(...tails.map(t=>Math.hypot(arrow.start[0]-t[0],arrow.start[1]-t[1])))
  if(clearance>distance){best=arrow;distance=clearance}
  if(clearance>=22) return arrow
 }
 return best
}

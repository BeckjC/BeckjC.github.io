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
 const [y,m,d]=days[0].split('-').map(Number)
 return {
 surf:`https://api.spitcast.com/api/spot_forecast/${SPOTS[0].id}/${y}/${m}/${d}`,
 marine:'https://marine-api.open-meteo.com/v1/marine?latitude=34.40&longitude=-119.87&hourly=swell_wave_height,swell_wave_period,swell_wave_direction&forecast_days=8&timeformat=unixtime&timezone=America%2FLos_Angeles',
 wind:'https://api.open-meteo.com/v1/forecast?latitude=34.41&longitude=-119.86&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=mph&forecast_days=8&timeformat=unixtime&timezone=America%2FLos_Angeles',
 tide:`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&application=iv_surf&begin_date=${days[0].replaceAll('-','')}&range=192&datum=MLLW&station=9411340&time_zone=gmt&units=english&interval=h&format=json`,
 }
}
export function hourlyRows(data,field,factor=1){const h=data?.hourly;return (h?.time||[]).map((time,i)=>({time,value:numberOrNull(h[field]?.[i])===null?null:Number(h[field][i])*factor}))}
export function latestMetric(data,field){
 const columns=data?.table?.columnNames||[],index=columns.indexOf(field),ti=columns.indexOf('time')
 if(index<0||ti<0)return null
 const rows=(data.table.rows||[]).filter(r=>numberOrNull(r[index])!==null&&Number.isFinite(Date.parse(r[ti]))).sort((a,b)=>Date.parse(b[ti])-Date.parse(a[ti]))
 return rows.length?{value:Number(rows[0][index]),time:Date.parse(rows[0][ti])}:null
}
export function buoyUrl(id,now=Date.now()){
 const since=new Date(Math.floor(now/3600000)*3600000-24*3600000).toISOString()
 return `https://erddap.cencoos.org/erddap/tabledap/wmo_${id}.json?time,wind_speed,wind_from_direction,sea_surface_wave_significant_height,sea_surface_wave_period_at_variance_spectral_density_maximum,sea_surface_wave_from_direction&time%3E=${encodeURIComponent(since)}`
}

// Unrotated Web Mercator, matching the north-up OpenStreetMap tile grid.
export function projectMap(lon,lat){
 const scale=256*2**14
 return [(lon+180)/360*scale,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*scale]
}

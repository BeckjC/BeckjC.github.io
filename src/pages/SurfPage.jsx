import { useEffect, useMemo, useState, useRef } from 'react'
import { SPOTS, ZONE, projectMap, forecastDays, dailyRows, cachedFetch, sourceUrls, hourlyRows, tideRows, hourLabel, numberOrNull, latestMetric, buoyUrl } from '../lib/surf.js'
import './surf.css'

function useSource(url, refresh){
 const [state,setState]=useState({loading:true})
 useEffect(()=>{let active=true;setState({loading:true});cachedFetch(url,refresh>0).then(v=>{if(active)setState(v)}).catch(()=>{if(active)setState({error:'Temporarily unavailable. Try refresh.'})});return()=>{active=false}},[url,refresh])
 return state
}
const display=(n,d=1)=>Number.isFinite(n)?n.toFixed(d):'—'
function Chart({title,unit,rows,state,note,color='var(--accent-strong)'}){
 const valid=rows.filter(r=>Number.isFinite(r.value));const low=Math.min(0,...valid.map(r=>r.value));const high=Math.max(low+1,...valid.map(r=>r.value));
 const points=rows.map((r,i)=>Number.isFinite(r.value)?`${i===0||!Number.isFinite(rows[i-1]?.value)?'M':'L'}${34+i/Math.max(1,rows.length-1)*440},${112-(r.value-low)/(high-low)*87}`:'').join(' ')
 return <section className="iv-chart"><div className="iv-chart-head"><h3>{title}</h3><span>{unit}</span></div>{state.loading?<p className="iv-empty">Loading source…</p>:state.error?<p className="iv-empty">{state.error}</p>:!valid.length?<p className="iv-empty">No data for this day.</p>:<><svg viewBox="0 0 500 145" role="img" aria-label={`${title}, ${display(Math.min(...valid.map(r=>r.value)))} to ${display(Math.max(...valid.map(r=>r.value)))} ${unit}. Hourly values below.`}>{[25,68,112].map((y,i)=><g key={y}><line x1="34" x2="474" y1={y} y2={y} stroke="var(--line)"/><text x="0" y={y+4}>{display(high-(high-low)*i/2)}</text></g>)}<path d={points} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round"/>{[0,6,12,18,rows.length-1].filter((v,i,a)=>v<rows.length&&a.indexOf(v)===i).map(i=><text key={i} x={34+i/Math.max(1,rows.length-1)*440} y="138" textAnchor="middle">{hourLabel(rows[i].time)}</text>)}</svg><details><summary>Hourly values</summary><div className="iv-table"><table><thead><tr><th>Pacific time</th><th>{unit}</th></tr></thead><tbody>{rows.map(r=><tr key={r.time}><td>{hourLabel(r.time)}</td><td>{display(r.value)}</td></tr>)}</tbody></table></div></details></>}<p className="iv-note">{note}{state.fetched&&<> · Fetched {new Intl.DateTimeFormat('en-US',{timeZone:ZONE,hour:'numeric',minute:'2-digit'}).format(state.fetched)} PT{state.cached?' · cached':''}</>}</p></section>
}
function CoastMap({spot,onSelect}){
 const mapRef=useRef(null)
 const [mapHeight,setMapHeight]=useState(680)
 useEffect(()=>{const observer=new ResizeObserver(([entry])=>{const {width,height}=entry.contentRect;if(width>0)setMapHeight(940*height/width)});observer.observe(mapRef.current);return()=>observer.disconnect()},[])
 const z=14,project=projectMap
 const [cx,cy]=project(-119.862,34.408);const left=cx-470,top=cy-Math.min(220,mapHeight*.25);const tiles=[]
 for(let x=Math.floor(left/256);x<Math.ceil((left+940)/256);x++)for(let y=Math.floor(top/256);y<Math.ceil((top+mapHeight)/256);y++)tiles.push(<image key={`${x}-${y}`} href={`https://tile.openstreetmap.org/${z}/${x}/${y}.png`} x={x*256-left} y={y*256-top} width="256" height="256"/>)
 return <div className="iv-map" ref={mapRef}><svg viewBox={`0 0 940 ${mapHeight}`} preserveAspectRatio="xMidYMid meet" role="group" aria-label="North-up geographic coastline map from Sands to Poles. Select a labeled marker or use the spot menu."><defs><filter id="iv-map-tone"><feColorMatrix type="saturate" values="0.6"/></filter></defs><g filter="url(#iv-map-tone)">{tiles}</g>{SPOTS.map((s,i)=>{const [x,y]=project(s.lon,s.lat);return <g key={s.id} role="button" tabIndex="0" aria-label={`Select ${s.name}`} onClick={()=>onSelect(s)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(s)}}} style={{cursor:'pointer'}} transform={`translate(${x-left},${y-top})`}><circle r="22" fill="transparent"/><circle r={spot.id===s.id?17:12} fill={spot.id===s.id?'var(--accent)':'var(--text)'} stroke="white" strokeWidth="3"/><text textAnchor="middle" y="4" fill={spot.id===s.id?'var(--text)':'white'} fontSize="12" fontWeight="700">{i+1}</text>{spot.id===s.id&&<text className="iv-pin-label" textAnchor="middle" y="-28">{s.name}</text>}</g>})}</svg><div className="iv-compass" aria-label="North is up"><span>N</span><span aria-hidden="true">↑</span></div><a className="iv-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a><div className="iv-map-tools"><label htmlFor="iv-spot">Spot</label><select id="iv-spot" value={spot.id} onChange={e=>onSelect(SPOTS.find(s=>s.id===Number(e.target.value)))}>{SPOTS.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select><span className="iv-map-hint">Shared coastal forecast</span></div></div>
}
function Observation({id,name,distance,refresh}){
 const url=useMemo(()=>buoyUrl(id),[id,refresh]);const state=useSource(url,refresh)
 const fields=[['Offshore waves','sea_surface_wave_significant_height',3.28084,'ft'],['Peak period','sea_surface_wave_period_at_variance_spectral_density_maximum',1,'s'],['Swell from','sea_surface_wave_from_direction',1,'°'],['Wind','wind_speed',2.23694,'mph'],['Wind from','wind_from_direction',1,'°']]
 return <article className="iv-buoy"><header><span className="iv-eyebrow">NOAA {id} / {distance}</span><h3>{name}</h3></header>{state.loading?<p>Loading observations…</p>:state.error?<p>{state.error}</p>:<dl>{fields.map(([label,key,factor,unit])=>{const metric=latestMetric(state.data,key);const age=metric?(Date.now()-metric.time)/3600000:null;return <div key={key}><dt>{label}</dt><dd>{metric?`${display(metric.value*factor)} ${unit}`:'Unavailable'}<small>{metric?`${new Intl.DateTimeFormat('en-US',{timeZone:ZONE,month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(metric.time)} PT${age>3?' · STALE':''}`:'No reading in the last 24h'}</small></dd></div>})}</dl>}<a href={`https://www.ndbc.noaa.gov/station_page.php?station=${id}`} target="_blank" rel="noreferrer">Official station report ↗</a></article>
}
const VIEWS = ['Surf', 'Tide', 'Swell', 'Wind', 'Nearby']

export default function SurfPage() {
  const [spot, setSpot] = useState(SPOTS[0])
  const [refresh, setRefresh] = useState(0)
  const [view, setView] = useState('Surf')
  const [metric, setMetric] = useState('height')
  const days = useMemo(() => forecastDays(), [refresh])
  const [day, setDay] = useState(days[0])
  useEffect(() => {
    const timer = setInterval(() => setRefresh(n => n + 1), 20 * 60000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => { if (!days.includes(day)) setDay(days[0]) }, [days, day])
  const urls = sourceUrls(days)
  const surf = useSource(urls.surf, refresh)
  const marine = useSource(urls.marine, refresh)
  const wind = useSource(urls.wind, refresh)
  const tide = useSource(urls.tide, refresh)
  const surfRows = dailyRows((Array.isArray(surf.data) ? surf.data : []).map(r => ({
    time: r.timestamp, value: numberOrNull(r.size_ft), warnings: r.warnings,
  })), day)
  const values = surfRows.filter(r => Number.isFinite(r.value)).map(r => r.value)
  const warning = surfRows.some(r => r.warnings?.length)
  const selectSpot = next => setSpot(next)
  const chooseView = next => { setView(next); setMetric('height') }
  const models = {
    Surf: {title: 'Breaking surf', unit: 'ft', rows: surfRows, state: surf, note: 'Spitcast · Sands model used as the shared coastal reference'},
    Tide: {title: 'Tide', unit: 'ft · MLLW', rows: dailyRows(tideRows(tide.data || {}), day), state: tide, note: 'NOAA Santa Barbara · regional tide reference'},
    Swell: {title: metric === 'period' ? 'Swell period' : metric === 'direction' ? 'Swell direction' : 'Incoming swell', unit: metric === 'period' ? 'seconds' : metric === 'direction' ? 'degrees true' : 'ft', rows: dailyRows(hourlyRows(marine.data, metric === 'period' ? 'swell_wave_period' : metric === 'direction' ? 'swell_wave_direction' : 'swell_wave_height', metric === 'height' ? 3.28084 : 1), day), state: marine, note: 'Open-Meteo · nearby offshore grid; direction is from'},
    Wind: {title: metric === 'gusts' ? 'Wind gusts' : metric === 'direction' ? 'Wind direction' : 'Coastal wind', unit: metric === 'direction' ? 'degrees true' : 'mph', rows: dailyRows(hourlyRows(wind.data, metric === 'gusts' ? 'wind_gusts_10m' : metric === 'direction' ? 'wind_direction_10m' : 'wind_speed_10m'), day), state: wind, note: 'Open-Meteo · local wind grid; direction is from'},
  }
  const dayLabel = new Date(day + 'T12:00:00').toLocaleDateString('en-US', {weekday: 'short', month: 'short', day: 'numeric'})

  return <section className="iv-surf section">
    <header className="iv-header">
      <div><h1>Isla Vista <span className="accent-text">surf</span></h1><p>Sands → Poles</p></div>
      <button className="iv-refresh button" onClick={() => setRefresh(n => n + 1)} disabled={[surf, marine, wind, tide].some(s => s.loading)} aria-label="Refresh forecast data">↻ <span>Refresh</span></button>
    </header>
    <div className="iv-workspace">
      <CoastMap spot={spot} onSelect={selectSpot}/>
      <aside className="iv-forecast-panel" aria-label="Shared Isla Vista forecast">
        <div className="iv-panel-heading" aria-live="polite">
          <div><p className="iv-eyebrow">{view === 'Nearby' ? 'CURRENT OBSERVATIONS' : dayLabel}</p><h2>{view === 'Nearby' ? 'Nearby water' : 'Isla Vista'}</h2></div>
          {view !== 'Nearby' && <div className="iv-height">{values.length ? `${display(Math.min(...values))}–${display(Math.max(...values))}` : '—'}<span> ft</span><small>shared surf estimate</small></div>}
        </div>
        <div className="iv-view-tabs" role="group" aria-label="Forecast view">
          {VIEWS.map(v => <button key={v} aria-pressed={view === v} onClick={() => chooseView(v)}>{v}</button>)}
        </div>
        <div className="iv-panel-content" key={view}>
          {view === 'Nearby' ? <div className="iv-observations">
            <p className="iv-note">Measured offshore, not breaking surf. Readings are current, regardless of selected day.</p>
            <Observation id="46053" name="East Santa Barbara" distance="~11 miles offshore" refresh={refresh}/>
            <Observation id="46054" name="West Santa Barbara" distance="~35 miles west" refresh={refresh}/>
            <p className="iv-note">No verified live nearby oil-platform feed. Readings older than three hours are marked stale.</p>
          </div> : <>
            {(view === 'Swell' || view === 'Wind') && <div className="iv-metric-tabs" role="group" aria-label={`${view} metric`}>
              {(view === 'Swell' ? [['height','Height'],['period','Period'],['direction','Direction']] : [['height','Speed'],['gusts','Gusts'],['direction','Direction']]).map(([key, label]) => <button key={key} aria-pressed={metric === key} onClick={() => setMetric(key)}>{label}</button>)}
            </div>}
            <Chart {...models[view]}/>
            <p className="iv-status">{days.indexOf(day) > 3 ? 'Long-range outlook · lower confidence' : warning ? 'Limited surf inputs · rough estimate' : 'Forecast, not an observation'}</p>
          </>}
        </div>
      </aside>
      <nav className="iv-days" aria-label="Forecast day">{days.map((d, i) => <button key={d} onClick={() => { setDay(d); if(view === 'Nearby') chooseView('Surf') }} aria-pressed={day === d}><span>{i === 0 ? 'Today' : new Date(d + 'T12:00:00').toLocaleDateString('en-US', {weekday:'short'})}</span><strong>{new Date(d + 'T12:00:00').toLocaleDateString('en-US', {month:'short', day:'numeric'})}</strong></button>)}</nav>
    </div>
    <footer className="iv-footer"><span>All times Pacific · Forecasts are estimates.</span><details><summary>Sources & notes</summary><p>One forecast is shared across Sands–Poles. Surf uses the Sands model as a reference; actual breaking waves vary by spot. Selecting a marker changes only the map highlight. This is not a calibrated Sands–Poles model. Buoy readings measure offshore conditions, with timestamps per metric. NOAA tides use Santa Barbara as a regional reference.</p><p><a href="https://github.com/jackmullis/spitcast-api-docs">Spitcast</a> · <a href="https://open-meteo.com/">Weather data by Open-Meteo.com</a> · <a href="https://tidesandcurrents.noaa.gov/stationhome.html?id=9411340">NOAA CO-OPS</a> · <a href="https://www.cencoos.org/">CeNCOOS / NOAA NDBC</a></p></details></footer>
  </section>
}

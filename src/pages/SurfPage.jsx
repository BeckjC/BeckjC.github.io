import { useEffect, useMemo, useRef, useState } from 'react'
import { SPOTS, SWELLS, ZONE, projectMap, forecastDays, dailyRows, cachedFetch, sourceUrls, hourlyRows, tideRows, hourLabel, swellComponents, windAt, hoursForDay, nearestHourIndex, incomingArrow, compassName, tideEvents, spacedArrow } from '../lib/surf.js'
import { COASTLINE } from '../lib/iv-coastline.js'
import './surf.css'

const display = (n, d = 1) => Number.isFinite(n) ? n.toFixed(d) : '—'
const bearing = n => Number.isFinite(n) ? `${compassName(n)} ${Math.round(n)}°` : 'Unavailable'
function useSource(url, refresh) {
  const [state, setState] = useState({loading: true})
  useEffect(() => {
    let active = true
    setState({loading: true})
    cachedFetch(url, refresh > 0).then(value => { if (active) setState(value) })
      .catch(() => { if (active) setState({error: 'Temporarily unavailable. Please try again later.'}) })
    return () => { active = false }
  }, [url, refresh])
  return state
}

function Chart({title, unit, series, state, time, showHourly = true}) {
  const rows = series.flatMap(s => s.rows).filter(r => Number.isFinite(r.value))
  const low = Math.min(0, ...rows.map(r => r.value)), high = Math.max(low + 1, ...rows.map(r => r.value))
  const times = [...new Set(series.flatMap(s => s.rows.map(r => r.time)))].sort((a,b) => a-b)
  const first = times[0], span = (times.at(-1) - first) || 1
  const x = t => 34 + (t-first)/span*430
  const y = v => 108 - (v-low)/(high-low)*82
  return <section className="iv-chart">
    <div className="iv-chart-head"><h3>{title}</h3><span>{unit}</span></div>
    {state.loading ? <p className="iv-empty">Loading forecast…</p> : state.error ? <p className="iv-empty" role="status">{state.error}</p> : !rows.length ? <p className="iv-empty">{series.length?'No data for this day.':'Select a swell component above.'}</p> : <>
      <svg viewBox="0 0 480 138" role="img" aria-label={`${title}. ${series.map(s=>s.name).join(', ')}. Selected ${hourLabel(time)}. ${showHourly?'Hourly values below.':''}`}>
        {[26,67,108].map((gy,i) => <g key={gy}><line x1="34" x2="464" y1={gy} y2={gy} className="iv-gridline"/><text x="0" y={gy+4}>{display(high-(high-low)*i/2)}</text></g>)}
        {series.map(s => <path key={s.id} d={s.rows.map((r,i) => Number.isFinite(r.value) ? `${i===0 || !Number.isFinite(s.rows[i-1]?.value) ? 'M' : 'L'}${x(r.time)},${y(r.value)}` : '').join(' ')} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round"/>)}
        {time>=first && time<=times.at(-1) && <line className="iv-chart-cursor" x1={x(time)} x2={x(time)} y1="20" y2="111"/>}
        {[0,6,12,18,times.length-1].filter((v,i,a)=>v>=0 && v<times.length && a.indexOf(v)===i).map(i=><text key={i} x={x(times[i])} y="132" textAnchor="middle">{hourLabel(times[i])}</text>)}
      </svg>
      {showHourly && <details><summary>Hourly values</summary><div className="iv-table"><table><thead><tr><th>Pacific</th>{series.map(s=><th key={s.id}>{s.name} ({unit})</th>)}</tr></thead><tbody>{times.map(t=><tr key={t}><td>{hourLabel(t)}</td>{series.map(s=><td key={s.id}>{display(s.rows.find(r=>r.time===t)?.value)}</td>)}</tr>)}</tbody></table></div></details>}
    </>}
  </section>
}

function CoastMap({spot, onSelect, view, components, wind, time, hidden, state}) {
  const mapRef = useRef(null)
  const [{width,height}, setSize] = useState({width:1100,height:800})
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const {width,height} = entry.contentRect
      if (width > 0) setSize({width,height})
    })
    observer.observe(mapRef.current)
    return () => observer.disconnect()
  }, [])
  const mobile = width < 1000
  const mapWidth = mobile ? width : width - 410
  const [west,cy] = projectMap(-119.895,34.408)
  const [east] = projectMap(-119.830,34.408)
  const scale = mapWidth/(east-west)
  const anchorY = mobile ? height*.43 : height*.47
  const project = (lon,lat) => { const [x,y] = projectMap(lon,lat); return [(x-west)*scale,(y-cy)*scale+anchorY] }
  const coastline = COASTLINE.map(([lon,lat]) => project(lon,lat))
  const first=coastline[0], last=coastline.at(-1)
  const line = coastline.map(([x,y],i)=>`${i?'L':'M'}${x},${y}`).join(' ')
  const land=`${line} L${last[0]},-10000 L${first[0]},-10000 Z`
  const target = project(spot.lon,spot.lat)
  const flows = state?.loading || state?.error ? [] : view === 'Swell' ? components.filter(c=>!hidden.includes(c.id) && c.height>0 && Number.isFinite(c.direction)) : view==='Wind' && wind.speed>0 && Number.isFinite(wind.direction) ? [{id:'wind',name:'Wind',direction:wind.direction,color:'#347f78'}] : []
  const tails=[]
  return <div className="iv-map" ref={mapRef}>
    <svg viewBox={`0 0 ${width} ${height}`} role="group" aria-label={`Stylized north-up Isla Vista coastline. ${view} directions at ${spot.name}, ${hourLabel(time)} Pacific.`}>
      <defs><linearGradient id="iv-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7fbfd"/><stop offset="1" stopColor="#eaf3fa"/></linearGradient>{[...SWELLS,{id:'wind',color:'#347f78'}].map(s=><marker key={s.id} id={`iv-arrow-${s.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 Z" fill={s.color}/></marker>)}</defs>
      <rect width={width} height={height} fill="url(#iv-water)"/>
      <path d={land} fill="#fff"/>
      <path d={line} fill="none" stroke="#d0e0eb" strokeWidth="14" strokeLinejoin="round" opacity=".35"/>
      <path d={line} fill="none" stroke="#8ca6b8" strokeWidth="1.5" strokeLinejoin="round"/>
      <text className="iv-land-label" x={mapWidth*.52} y={anchorY-50} textAnchor="middle">ISLA VISTA</text>
      {!mobile && <text className="iv-ocean-label" x={mapWidth*.62} y={anchorY+220} textAnchor="middle">SANTA BARBARA CHANNEL</text>}
      {flows.map(flow => {
        const index=SWELLS.findIndex(s=>s.id===flow.id)
        const radians=flow.direction*Math.PI/180, dx=Math.sin(radians), dy=-Math.cos(radians)
        const maxX=Math.abs(dx)<.001?Infinity:(dx>0?width-12-target[0]:target[0]-12)/Math.abs(dx)
        const maxY=Math.abs(dy)<.001?Infinity:(dy>0?height-35-target[1]:target[1]-72)/Math.abs(dy)
        const length=Math.max(22,Math.min((mobile?112:185)-Math.max(0,index)*(mobile?26:38),maxX,maxY))
        const arrow=mobile?spacedArrow(target,flow.direction,Math.max(14,Math.min(112,maxX,maxY)),tails):incomingArrow(target,flow.direction,length,14)
        tails.push(arrow.start)
        const badgeY=arrow.start[1]
        return <g key={flow.id} className="iv-flow" data-component={flow.id} data-spot={spot.id} data-time={time} data-direction={flow.direction} role="img" aria-label={`${flow.name} from ${bearing(flow.direction)}, toward ${spot.name}`}>
          <defs><linearGradient id={`iv-trail-${flow.id}`} gradientUnits="userSpaceOnUse" x1={arrow.start[0]} y1={arrow.start[1]} x2={arrow.end[0]} y2={arrow.end[1]}><stop offset="0" stopColor={flow.color} stopOpacity=".12"/><stop offset=".6" stopColor={flow.color} stopOpacity=".75"/><stop offset="1" stopColor={flow.color}/></linearGradient></defs>
          {<line x1={arrow.start[0]} y1={arrow.start[1]} x2={arrow.end[0]} y2={arrow.end[1]} stroke={flow.color} strokeWidth={mobile?9:12} opacity=".08" strokeLinecap="round"/>}
          <line x1={arrow.start[0]} y1={arrow.start[1]} x2={arrow.end[0]} y2={arrow.end[1]} stroke={`url(#iv-trail-${flow.id})`} strokeWidth={mobile?3:4} strokeLinecap="round" markerEnd={`url(#iv-arrow-${flow.id})`}/>
          {<line className="iv-flow-current" x1={arrow.start[0]} y1={arrow.start[1]} x2={arrow.end[0]} y2={arrow.end[1]} stroke="white" strokeWidth="1.5" strokeLinecap="round"/>}
          <circle cx={arrow.start[0]} cy={badgeY} r="9" fill="white" stroke={flow.color} strokeWidth="1.5"/>
          <text x={arrow.start[0]} y={badgeY+3.5} textAnchor="middle" fill={flow.color} fontSize="10" fontWeight="700">{view==='Wind'?'W':index+1}</text>
        </g>
      })}
      {SPOTS.map((s,i) => {
        const [x,y]=project(s.lon,s.lat), selected=spot.id===s.id
        const labelY=selected?-23:(i===4?20:-17)
        return <g key={s.id} className={`iv-spot ${selected?'is-selected':''}`} role="button" tabIndex="0" aria-label={`Select ${s.name}`} aria-pressed={selected} onClick={()=>onSelect(s)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(s)}}} transform={`translate(${x},${y})`}>
          <circle r={mobile?9:20} fill="transparent"/>
          {selected && <circle r="12" fill="white" fillOpacity=".8" stroke="#397ba5" strokeWidth="1"/>}
          <circle r={selected?5:3.5} fill={selected?'#226fa5':'#536c7e'}/>
          {(!mobile || selected) && <text className="iv-pin-label" textAnchor="middle" y={labelY}>{s.name}</text>}
        </g>
      })}
    </svg>
    <div className="iv-map-tools"><label htmlFor="iv-spot">Spot</label><select id="iv-spot" value={spot.id} onChange={e=>onSelect(SPOTS.find(s=>s.id===Number(e.target.value)))}>{SPOTS.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
    <div className="iv-compass">
      <svg viewBox="0 0 120 120" role="img" aria-label="Compass rose. North is up.">
        <circle cx="60" cy="60" r="44" fill="#ffffff" fillOpacity=".72"/>
        <circle cx="60" cy="60" r="41" fill="none" stroke="#a6bdcc" strokeWidth=".65"/>
        <circle cx="60" cy="60" r="34" fill="none" stroke="#c5d6e1" strokeWidth=".5"/>
        {Array.from({length:32},(_,i)=><line key={i} x1="60" y1="19" x2="60" y2={i%4===0?24:21.5} stroke="#8ca6b8" strokeWidth={i%4===0?.85:.55} transform={`rotate(${i*11.25} 60 60)`}/>)}
        {[45,135,225,315,0,90,180,270].map(angle=><g key={angle} transform={`rotate(${angle} 60 60)`}><path d={`M60,${angle%90===0?25:33} L60,60 L53,53 Z`} fill={angle===0?'#226fa5':angle%90===0?'#536f83':'#93adbf'}/><path d={`M60,${angle%90===0?25:33} L67,53 L60,60 Z`} fill={angle===0?'#a9ccdf':'#e1ebf2'} stroke="#8ca6b8" strokeWidth=".45"/></g>)}
        <circle cx="60" cy="60" r="4" fill="#f7fbfd" stroke="#536f83" strokeWidth=".8"/>
        <circle cx="60" cy="60" r="1.5" fill="#226fa5"/>
        <g className="iv-compass-cardinals" textAnchor="middle"><text x="60" y="13" className="iv-compass-north">N</text><text x="111" y="64">E</text><text x="60" y="116">S</text><text x="9" y="64">W</text></g>
      </svg>
    </div>
    <div className="iv-map-caption"><span>{view==='Tide'?'Shared coastal tide':`${view==='Swell'?'Offshore swell':'Wind'} approach · ${hourLabel(time)} PT`}</span>{view!=='Tide' && !state?.loading && !flows.length && <small>{state?.error?'Direction data unavailable':view==='Swell'?'No active swell arrows at this hour':'Calm or direction unavailable'}</small>}</div>
  </div>
}

export default function SurfPage() {
  const [spot,setSpot]=useState(SPOTS[0]), [refresh,setRefresh]=useState(0)
  const [view,setView]=useState('Swell'), [metric,setMetric]=useState('height')
  const days=useMemo(()=>forecastDays(),[refresh]), [day,setDay]=useState(days[0])
  const [hidden,setHidden]=useState([]), [hourIndex,setHourIndex]=useState(()=>nearestHourIndex(hoursForDay(day)))
  useEffect(()=>{const timer=setInterval(()=>setRefresh(n=>n+1),20*60000);return()=>clearInterval(timer)},[])
  useEffect(()=>{if(!days.includes(day))setDay(days[0])},[days,day])
  const urls=sourceUrls(days), marine=useSource(urls.marine,refresh), windSource=useSource(urls.wind,refresh), tide=useSource(urls.tide,refresh), extremes=useSource(urls.tideExtremes,refresh)
  const hours=useMemo(()=>hoursForDay(day),[day]), selectedIndex=Math.min(hourIndex,hours.length-1), time=hours[selectedIndex]
  const components=swellComponents(marine.data,time), wind=windAt(windSource.data,time)
  const chooseView=next=>{setView(next);setMetric('height')}
  const state=view==='Swell'?marine:view==='Wind'?windSource:tide
  const series=view==='Swell'?SWELLS.filter(s=>!hidden.includes(s.id)).map(s=>({...s,rows:dailyRows(hourlyRows(marine.data,s.prefix+(metric==='period'?'_period':'_height'),metric==='period'?1:3.28084),day)})):view==='Wind'?[{id:'wind',name:'Wind',color:'#347f78',rows:dailyRows(hourlyRows(windSource.data,'wind_speed_10m'),day)},{id:'gusts',name:'Gusts',color:'#9ebcb5',rows:dailyRows(hourlyRows(windSource.data,'wind_gusts_10m'),day)}]:[{id:'tide',name:'Tide',color:'#226fa5',rows:dailyRows(tideRows(tide.data||{}),day)}]
  const events=tideEvents(extremes.data,day)
  const dayLabel=new Date(day+'T12:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})
  return <section className="iv-surf section">
    <div className="iv-workspace" data-view={view}>
      <CoastMap spot={spot} onSelect={setSpot} view={view} components={components} wind={wind} time={time} hidden={hidden} state={state}/>
      <aside className="iv-forecast-panel" data-side={spot.lon>-119.86?'left':'right'} aria-label="Shared coastal forecast">
        <div className="iv-hour"><label htmlFor="iv-hour">Time <strong>{hourLabel(time)} PT</strong></label><input id="iv-hour" type="range" min="0" max={hours.length-1} value={selectedIndex} aria-valuetext={`${dayLabel}, ${hourLabel(time)} Pacific`} onChange={e=>setHourIndex(Number(e.target.value))}/><div><span>{hourLabel(hours[0])}</span><span>{hourLabel(hours.at(-1))}</span></div></div>
        <div className="iv-panel-heading"><div><p className="iv-eyebrow">{dayLabel} · {hourLabel(time)} PT</p><h2>{view==='Tide'?'Coastal tide':spot.name}</h2></div><span className="iv-regional">Regional<br/>forecast</span></div>
        <div className="iv-view-tabs" role="group" aria-label="Forecast view">{['Swell','Wind','Tide'].map(v=><button key={v} aria-pressed={view===v} onClick={()=>chooseView(v)}>{v}</button>)}</div>
        <div className="iv-panel-content">
          {view==='Swell' && <div className="iv-swell-list" aria-label="Individual offshore swells">
            <div className="iv-swell-columns"><span>Component</span><span>Size</span><span>Period</span><span>From</span></div>
            {components.map((c,i)=><button className="iv-swell-row" key={c.id} aria-pressed={!hidden.includes(c.id)} aria-label={`${hidden.includes(c.id)?'Show':'Hide'} ${c.name.toLowerCase()} swell`} onClick={()=>setHidden(h=>h.includes(c.id)?h.filter(v=>v!==c.id):[...h,c.id])} style={{'--swell-color':c.color}}><span><b>{i+1}</b>{c.name}</span><span>{display(c.height)}<small> ft</small></span><span>{c.height===0?'—':display(c.period)}<small> s</small></span><span>{c.height>0 && Number.isFinite(c.direction)?`${Math.round(c.direction)}°`:'—'}<small>{c.height===0?'Inactive':compassName(c.direction)}</small></span></button>)}
            <p className="iv-note">Offshore components · tap a row to show / hide.</p>
          </div>}
          {view==='Wind' && <div className="iv-wind-summary"><div><span>Wind</span><strong>{display(wind.speed)} <small>mph</small></strong></div><div><span>Gusts</span><strong>{display(wind.gusts)} <small>mph</small></strong></div><div><span>From</span><strong>{Number.isFinite(wind.direction)?`${Math.round(wind.direction)}°`:'—'} <small>{compassName(wind.direction)}</small></strong></div></div>}
          {view==='Swell' && <div className="iv-metric-tabs" role="group" aria-label="Swell chart metric">{[['height','Size'],['period','Period']].map(([key,label])=><button key={key} aria-pressed={metric===key} onClick={()=>setMetric(key)}>{label}</button>)}</div>}
          <Chart title={view==='Swell'?(metric==='period'?'Swell periods':'Individual swells'):view==='Wind'?'Wind & gusts':'Santa Barbara tide'} unit={view==='Swell'?(metric==='period'?'seconds':'ft offshore'):view==='Wind'?'mph':'ft · MLLW'} series={series} state={state} time={time} showHourly={view!=='Tide'}/>
          {view==='Tide' && <section className="iv-tide-events" aria-label="Daily high and low tides"><h3>High &amp; low tides <span>Pacific time</span></h3>{extremes.loading?<p className="iv-note">Loading tide times…</p>:extremes.error?<p className="iv-note" role="status">High / low times temporarily unavailable.</p>:!events.length?<p className="iv-note">No high / low predictions available for this day.</p>:<ol>{events.map(e=><li key={e.time} data-type={e.type}><span className="iv-tide-kind">{e.type==='H'?'↑ High':'↓ Low'}</span><time dateTime={new Date(e.time*1000).toISOString()}>{new Intl.DateTimeFormat('en-US',{timeZone:ZONE,hour:'numeric',minute:'2-digit'}).format(new Date(e.time*1000))}</time><strong>{display(e.value)} <small>ft</small></strong></li>)}</ol>}</section>}
        </div>
      </aside>
      <nav className="iv-days" aria-label="Forecast day">{days.map((d,i)=><button key={d} onClick={()=>setDay(d)} aria-pressed={day===d}><span>{i===0?'Today':new Date(d+'T12:00:00').toLocaleDateString('en-US',{weekday:'short'})}</span><strong>{new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})}</strong></button>)}</nav>
    </div>
    <footer className="iv-footer"><span>All times Pacific{days.indexOf(day)>3?' · Long-range outlook':''}</span><details><summary>Sources & notes</summary><p>Shared regional inputs for Sands–Poles. Swell components use NOAA GFS Wave via Open-Meteo (~25 km grid); component ranks can change with time. Arrows point from the forecast source direction toward your selected spot, not a modeled nearshore path. They do not calculate island shadowing, refraction, or breaking height. Missing components are shown as —, not zero.</p><p>Wind: Open-Meteo coastal forecast. Tide: NOAA Santa Barbara, MLLW. Shoreline is a simplified vector from OpenStreetMap; not for navigation. Forecasts refresh every 20 minutes.</p><p><a href="https://open-meteo.com/en/docs/marine-weather-api">Open-Meteo / NOAA GFS</a> · <a href="https://tidesandcurrents.noaa.gov/stationhome.html?id=9411340">NOAA tides</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors · ODbL</a></p></details></footer>
  </section>
}

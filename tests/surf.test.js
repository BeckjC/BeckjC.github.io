import test from 'node:test'
import assert from 'node:assert/strict'
import { localDay, forecastDays, dailyRows, numberOrNull, tideRows } from '../src/lib/surf.js'
test('Pacific dates stay correct around UTC midnight and DST',()=>{
 assert.equal(localDay(new Date('2026-12-23T05:00:00Z')), '2026-12-22')
 assert.deepEqual(forecastDays(new Date('2026-03-08T09:00:00Z')).slice(0,3),['2026-03-08','2026-03-09','2026-03-10'])
})
test('missing observations are never zero and day filtering uses Pacific time',()=>{
 assert.equal(numberOrNull(null),null);assert.equal(numberOrNull('MM'),null);assert.equal(numberOrNull(''),null);assert.equal(numberOrNull('0'),0)
 assert.equal(dailyRows([{time:Date.parse('2026-12-23T07:00:00Z')/1000},{time:Date.parse('2026-12-23T09:00:00Z')/1000}], '2026-12-22').length,1)
})
test('NOAA GMT timestamps parsed as UTC and tide units preserved',()=>{
 const [r]=tideRows({predictions:[{t:'2026-12-23 08:00',v:'-0.5'}]})
 assert.equal(r.time,1798012800); assert.equal(r.value,-0.5)
})
import { parseLocation, getRoutePath } from '../src/lib/routes.js'
import { getMetadataForRoute } from '../src/lib/metadata.js'
import { SPOTS, sourceUrls, cachedFetch } from '../src/lib/surf.js'
test('surf deep link and metadata resolve independently of home',()=>{
 assert.equal(parseLocation({pathname:'/surf'}).page,'surf')
 assert.equal(getRoutePath({page:'surf'}),'/surf')
 assert.match(getMetadataForRoute({page:'surf',canonicalPath:'/surf'}).title,/Isla Vista Surf/)
})
test('data sources keep UTC tides and Pacific modeled timestamps explicit',()=>{
 const urls=sourceUrls(forecastDays(new Date('2026-12-23T05:00:00Z')))
 assert.equal('surf' in urls,false)
 assert.equal(new URL(urls.marine).searchParams.get('models'),'ncep_gfswave025')
 assert.equal(new URL(urls.tide).searchParams.get('time_zone'),'gmt')
 assert.equal(new URL(urls.marine).searchParams.get('timeformat'),'unixtime')
})
test('cached requests deduplicate, recover after failures, and do not cache errors',async()=>{
 const originalFetch=globalThis.fetch,originalStorage=globalThis.localStorage;const values=new Map();let calls=0
 globalThis.localStorage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)}
 try{
 globalThis.fetch=async()=>{calls++;return {ok:true,json:async()=>({value:1})}}
 const [a,b]=await Promise.all([cachedFetch('test-data'),cachedFetch('test-data')]);assert.deepEqual(a,b);assert.equal(calls,1)
 assert.equal((await cachedFetch('test-data')).cached,true)
 globalThis.fetch=async()=>({ok:false,status:503});await assert.rejects(cachedFetch('failure'));assert.equal(values.has('iv-surf-v1:failure'),false)
 globalThis.fetch=async()=>({ok:true,json:async()=>({value:2})});assert.equal((await cachedFetch('failure')).data.value,2)
 }finally{globalThis.fetch=originalFetch;globalThis.localStorage=originalStorage}
})

import { projectMap } from '../src/lib/surf.js'
test('regional source set is independent of selected map marker',()=>{
 const days=forecastDays(new Date('2026-12-23T12:00:00Z'))
 for(const spot of SPOTS) assert.deepEqual(sourceUrls(days,spot),sourceUrls(days))
 assert.equal('surf' in sourceUrls(days),false)
})
test('map projection puts geographic north up and east right',()=>{
 const [x,y]=projectMap(-119.86,34.4)
 assert.ok(projectMap(-119.86,34.41)[1]<y)
 assert.ok(projectMap(-119.85,34.4)[0]>x)
})

import { incomingArrow, swellComponents, windAt, hoursForDay } from '../src/lib/surf.js'
test('from-bearings draw incoming arrows toward the target, never outward',()=>{
 const target=[200,200]
 for(const [degrees,tail] of [[0,[200,100]],[90,[300,200]],[180,[200,300]],[270,[100,200]]]){
  const arrow=incomingArrow(target,degrees,100,10)
  assert.ok(Math.abs(arrow.start[0]-tail[0])<1e-8)
  assert.ok(Math.abs(arrow.start[1]-tail[1])<1e-8)
  assert.ok(Math.hypot(arrow.end[0]-200,arrow.end[1]-200)<11)
 }
 assert.equal(incomingArrow(target,null),null)
})
test('component selection uses exact hour and preserves missing, calm, and independent bearings',()=>{
 const data={hourly:{time:[100,200],swell_wave_height:[1,2],swell_wave_period:[10,11],swell_wave_direction:[270,280],secondary_swell_wave_height:[0,null],secondary_swell_wave_period:[15,null],secondary_swell_wave_direction:[180,null]}}
 const components=swellComponents(data,100)
 assert.equal(components.length,3)
 assert.equal(components[0].direction,270)
 assert.equal(components[0].period,10)
 assert.ok(Math.abs(components[0].height-3.28084)<1e-6)
 assert.equal(components[1].height,0)
 assert.equal(components[2].height,null)
 assert.equal(swellComponents(data,200)[0].direction,280)
 assert.equal(swellComponents(data,999)[0].height,null)
 assert.deepEqual(windAt({hourly:{time:[100],wind_speed_10m:[0],wind_direction_10m:[0],wind_gusts_10m:[2]}},100),{speed:0,direction:0,gusts:2})
})
test('hour selector uses Pacific date boundaries including DST 23/25 hour days',()=>{
 assert.equal(hoursForDay('2026-03-08').length,23)
 assert.equal(hoursForDay('2026-11-01').length,25)
 assert.equal(hoursForDay('2026-12-23').length,24)
 for(const time of hoursForDay('2026-12-23')) assert.equal(localDay(new Date(time*1000)),'2026-12-23')
})

import { tideEvents, spacedArrow } from '../src/lib/surf.js'
test('high/low predictions retain exact Pacific times, negative heights and day boundaries',()=>{
 const data={predictions:[{t:'2026-12-24 07:42',v:'-0.8',type:'L'},{t:'2026-12-23 07:59',v:'5',type:'H'},{t:'2026-12-23 16:23',v:'6.1',type:'H'},{t:'2026-12-24 08:01',v:'3',type:'H'},{t:'2026-12-23 18:00',v:'',type:'L'},{t:'2026-12-23 19:00',v:'1',type:'X'}]}
 const events=tideEvents(data,'2026-12-23');assert.equal(events.length,2);assert.deepEqual(events.map(e=>e.type),['H','L']);assert.equal(events[0].time,Date.parse('2026-12-23T16:23:00Z')/1000);assert.equal(events[1].value,-.8);assert.deepEqual(tideEvents({},'2026-12-23'),[])
 const urls=sourceUrls(['2026-12-23']);assert.equal(new URL(urls.tideExtremes).searchParams.get('interval'),'hilo');assert.equal(new URL(urls.tideExtremes).searchParams.get('time_zone'),'gmt')
})
test('mobile arrows spread tails along true bearings without moving their target',()=>{
 const tails=[];for(const direction of [272,263,230]){const a=spacedArrow([63,133],direction,51,tails);for(const b of tails)assert.ok(Math.hypot(a.start[0]-b[0],a.start[1]-b[1])>=19);tails.push(a.start);const v=[a.start[0]-63,a.start[1]-133];assert.ok(Math.abs(v[0]*Math.cos(direction*Math.PI/180)+v[1]*Math.sin(direction*Math.PI/180))<1e-8)}
})

import { nearestHourIndex } from '../src/lib/surf.js'
test('initial slider picks the nearest available Pacific hour, rounding ties forward',()=>{
 const hours=hoursForDay('2026-12-23')
 for(const [instant,index] of [['2026-12-23T18:29:59Z',10],['2026-12-23T18:30:00Z',11],['2026-12-23T18:45:00Z',11],['2026-12-23T08:00:00Z',0],['2026-12-24T07:59:00Z',23]]) assert.equal(nearestHourIndex(hours,new Date(instant)),index)
 assert.equal(nearestHourIndex([],new Date()),0)
})
test('nearest hour uses real timestamps through missing and repeated DST hours',()=>{
 for(const [day,instant,expected] of [['2026-03-08','2026-03-08T09:45:00Z','2026-03-08T10:00:00Z'],['2026-11-01','2026-11-01T08:45:00Z','2026-11-01T09:00:00Z'],['2026-11-01','2026-11-01T09:45:00Z','2026-11-01T10:00:00Z']]) {
  const hours=hoursForDay(day)
  assert.equal(hours[nearestHourIndex(hours,new Date(instant))],Date.parse(expected)/1000)
 }
})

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
import { latestMetric } from '../src/lib/surf.js'
test('observation metrics retain independent timestamps and nulls',()=>{
 const data={table:{columnNames:['time','wave','wind'],rows:[['2026-12-23T01:00:00Z',2,4],['2026-12-23T02:00:00Z',null,5]]}}
 assert.deepEqual(latestMetric(data,'wave'),{value:2,time:Date.parse('2026-12-23T01:00:00Z')})
 assert.equal(latestMetric(data,'wind').value,5)
 assert.equal(latestMetric(data,'missing'),null)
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
 assert.match(urls.surf,/182\/2026\/12\/22$/)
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
 assert.match(sourceUrls(days).surf,/182\/2026\/12\/23$/)
})
test('map projection puts geographic north up and east right',()=>{
 const [x,y]=projectMap(-119.86,34.4)
 assert.ok(projectMap(-119.86,34.41)[1]<y)
 assert.ok(projectMap(-119.85,34.4)[0]>x)
})

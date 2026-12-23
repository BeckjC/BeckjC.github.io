import test from 'node:test'
import assert from 'node:assert/strict'

import { getLegacyHash, getRoutePath, parseLocation, shouldNormalizeLegacyHash } from '../src/lib/routes.js'
import { pageKeys } from '../src/siteConfig.js'

test('parseLocation supports root path routes', () => {
  assert.deepEqual(parseLocation({ pathname: '/', hash: '' }), {
    page: pageKeys.home,
    source: 'path',
  })

  assert.deepEqual(parseLocation({ pathname: '/sites', hash: '' }), {
    page: pageKeys.surf,
    source: 'path',
  })

  assert.deepEqual(parseLocation({ pathname: '/sign-me-up', hash: '' }), {
    page: pageKeys.surf,
    source: 'path',
  })

  assert.deepEqual(parseLocation({ pathname: '/becks-adventures', hash: '' }), {
    page: pageKeys.adventures,
    source: 'path',
  })

  assert.deepEqual(parseLocation({ pathname: '/emails', hash: '' }), {
    page: pageKeys.emails,
    source: 'path',
  })
})

test('parseLocation supports detail routes', () => {
  assert.deepEqual(parseLocation({ pathname: '/becks-blog/hello-world', hash: '' }), {
    page: pageKeys.blog,
    slug: 'hello-world',
    source: 'path',
  })

  assert.deepEqual(parseLocation({ pathname: '/nans-recipes/stollen', hash: '' }), {
    page: pageKeys.recipes,
    slug: 'stollen',
    source: 'path',
  })

  assert.deepEqual(parseLocation({ pathname: '/emails/2026-07-25-sample-email', hash: '' }), {
    page: pageKeys.emails,
    slug: '2026-07-25-sample-email',
    source: 'path',
  })
})

test('legacy hashes still resolve and normalize', () => {
  assert.deepEqual(parseLocation({ pathname: '/', hash: '#contact' }), {
    page: pageKeys.about,
    source: 'hash',
  })

  assert.equal(shouldNormalizeLegacyHash({ pathname: '/', hash: '#contact' }), true)
  assert.equal(getRoutePath({ page: pageKeys.about }), '/about-me')
  assert.equal(getRoutePath({ page: 'sites' }), '/surf')
  assert.equal(getRoutePath({ page: 'sign-me-up' }), '/surf')
  assert.equal(getRoutePath({ page: pageKeys.emails }), '/emails')
  assert.equal(getRoutePath({ page: pageKeys.emails, slug: '2026-07-25-sample-email' }), '/emails/2026-07-25-sample-email')
  assert.equal(getLegacyHash({ page: pageKeys.about }), '#contact')
})

test('unknown routes fall back home', () => {
  assert.deepEqual(parseLocation({ pathname: '/totally-unknown', hash: '' }), {
    page: pageKeys.home,
    source: 'path',
    notFound: true,
  })
})

import { navItems, siteSections } from '../src/siteConfig.js'
test('IV Surf replaces retired Sites links and legacy routes',()=>{
 assert.deepEqual(navItems.slice(0,2).map(i=>i.key),['home','surf'])
 assert.equal(navItems.some(i=>i.key==='sites'),false)
 assert.equal(siteSections.some(i=>['sites','sign-me-up'].includes(i.key)),false)
 for(const path of ['/sites','/sites/','/sign-me-up']) assert.equal(parseLocation({pathname:path}).page,'surf')
 for(const hash of ['#sites','#sign-me-up']) assert.equal(parseLocation({pathname:'/',hash}).page,'surf')
})

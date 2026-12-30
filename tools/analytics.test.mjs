import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const code = readFileSync(new URL('../docs/analytics.js',import.meta.url),'utf8');
const live = 'https://loong0306.github.io/hgh-ufo-archive/';
function simulate(url = live, hidden = false) {
  const document = new EventTarget(), viewer = new EventTarget(), window = {};
  const scripts = [], hits = [];
  document.hidden = hidden;
  document.getElementById = id => id === 'viewer' ? viewer : null;
  document.createElement = () => Object.assign(new EventTarget(), {dataset:{}});
  document.head = {append: script => scripts.push(script)};
  runInNewContext(code, {document, window, location: new URL(url)});
  const fire = (type, target) => {
    const e = new Event(type);
    Object.defineProperty(e, 'target', {value:target});
    viewer.dispatchEvent(e);
  };
  return {document, scripts, hits, fire, ready() {
    window.goatcounter = {count: data => hits.push(data)};
    scripts[0].dispatchEvent(new Event('load'));
  }};
}
test('other hosts, projects and local copies do not load analytics', () => {
  for (const url of ['file:///docs/index.html', 'http://localhost:8000/hgh-ufo-archive/',
       'https://example.org/hgh-ufo-archive/', live+'other/']) {
    assert.equal(simulate(url).scripts.length,0);
  }
});
test('count one visible page load and keep starts before the async script loads', () => {
  const {document, scripts, ready, hits, fire} = simulate(live+'index.html?x=1#crew', true);
  assert.equal(scripts.length,1);
  assert.equal(scripts[0].dataset.goatcounter,'https://loong0306.goatcounter.com/count');
  const video = {tagName:'VIDEO'};
  fire('playing',video);
  ready();
  assert.equal(hits.length,0);
  document.hidden=false;
  document.dispatchEvent(new Event('visibilitychange'));
  document.dispatchEvent(new Event('visibilitychange'));
  fire('playing',video);
  assert.deepEqual(hits.map(e=>e.path),['hgh-pageview','hgh-video-play']);
  assert.ok(hits.every(e=>e.event && e.no_session));
});
test('playback, buffering, replay and reopening the dialog', () => {
  const {ready,hits,fire} = simulate();
  ready();
  const video = {tagName:'VIDEO'};
  fire('play',video);
  assert.equal(hits.length,1);
  fire('playing',video);
  fire('playing',video);
  assert.equal(hits.length,2);
  fire('ended',video);
  fire('playing',video);
  fire('playing',{tagName:'VIDEO'});
  assert.equal(hits.filter(e=>e.path==='hgh-video-play').length,3);
});

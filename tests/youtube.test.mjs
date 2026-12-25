import test from 'node:test';
import assert from 'node:assert/strict';
import { channel, parseUploads, recentUploads } from '../src/data/youtube.mjs';

function entry(n, owner = channel) {
  return `<entry><yt:channelId>${owner}</yt:channelId><yt:videoId>abcdefghij${n}</yt:videoId>
    <title>பாடல் &amp; Prayer</title><published>2026-10-0${n}T12:00:00Z</published>
    <media:group><media:title>Ignored</media:title></media:group></entry>`;
}

test('newest four distinct uploads with decoded multilingual titles', () => {
  const feed = [2, 5, 3, 1, 5, 4].map(n => entry(n)).join('');
  const videos = parseUploads('<feed>' + feed + '</feed>');
  assert.deepEqual(videos.map(v => v.id), [5, 4, 3, 2].map(n => 'abcdefghij' + n));
  assert.equal(videos[0].title, 'பாடல் & Prayer');
});

test('ignore foreign channels and invalid IDs', () => {
  assert.deepEqual(parseUploads('<feed>' + entry(1, 'other') + entry(2).replace('abcdefghij2', 'bad') + '</feed>'), []);
});

test('network, HTTP and XML failures preserve the static fallback', async () => {
  for (const request of [
    async () => { throw new Error('offline'); },
    async () => new Response('', { status: 503 }),
    async () => new Response('<feed><entry>'),
    async () => new Response('<feed/>'),
  ]) assert.deepEqual(await recentUploads(request), []);
});

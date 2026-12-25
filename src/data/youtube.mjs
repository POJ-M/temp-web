import sax from 'sax';

export const channel = 'UCwyS65D3OE5JgkhzRTj7Lhg';
export const playlist = 'UU' + channel.slice(2);

// Only accept direct Atom entry fields. Never render markup from the feed.
export function parseUploads(xml) {
  const parser = sax.parser(true);
  const videos = new Map();
  const stack = [];
  let entry;
  parser.onopentag = ({ name }) => {
    stack.push(name);
    if (stack.join('/') === 'feed/entry') entry = Object.create(null);
  };
  parser.ontext = parser.oncdata = text => {
    const field = stack.at(-1);
    if (entry && stack.length === 3 && ['yt:videoId', 'yt:channelId', 'title', 'published'].includes(field)) {
      entry[field] = (entry[field] || '') + text;
    }
  };
  parser.onclosetag = () => {
    if (stack.pop() !== 'entry' || stack.length !== 1 || !entry) return;
    const id = entry['yt:videoId']?.trim();
    const title = entry.title?.trim();
    const date = Date.parse(entry.published);
    if (entry['yt:channelId']?.trim() === channel && id && /^[\w-]{11}$/.test(id) && title && Number.isFinite(date)) {
      videos.set(id, { id, title, date });
    }
    entry = null;
  };
  parser.write(xml).close();
  return [...videos.values()].sort((a, b) => b.date - a.date).slice(0, 4);
}

export async function recentUploads(request = fetch) {
  try {
    const response = await request('https://www.youtube.com/feeds/videos.xml?channel_id=' + channel,
      { signal: AbortSignal.timeout(7000) });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const videos = parseUploads(await response.text());
    if (!videos.length) throw new Error('No valid entries');
    return videos;
  } catch (error) {
    console.warn('YouTube feed unavailable. Using playlist and featured sermons.', error.message);
    return [];
  }
}

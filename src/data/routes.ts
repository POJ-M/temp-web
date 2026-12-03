// Every page on the site: URL, SEO title/description and breadcrumb trail.
// Titles are kept around 60 characters; descriptions around 150.
export type Crumb = { name: string; path?: string };
export type RouteMeta = { path: string; title: string; description: string; crumbs: Crumb[] };

export const ministries = [
  { slug: 'church', label: 'Church Ministry', icon: 'fa-church', color: 'text-amber-700' },
  { slug: 'children', label: "Children's Ministry & VBS", icon: 'fa-child', color: 'text-blue-600' },
  { slug: 'youth', label: 'Youth Ministry', icon: 'fa-users', color: 'text-emerald-600' },
  { slug: 'mens-prayer', label: "Men's Prayer Fellowship", icon: 'fa-person', color: 'text-indigo-600' },
  { slug: 'womens-prayer', label: "Women's Revival Prayer", icon: 'fa-person-dress', color: 'text-rose-600' },
  { slug: 'village-gospel', label: 'Village Gospel Ministry', icon: 'fa-person-walking', color: 'text-amber-800' },
  { slug: 'good-news-festival', label: 'Good News Festival', icon: 'fa-bus', color: 'text-orange-600' },
  { slug: 'new-year-blessing', label: 'New Year Blessing Meeting', icon: 'fa-bell', color: 'text-yellow-600' },
  { slug: 'media', label: 'Media & Television Ministry', icon: 'fa-youtube', color: 'text-red-600', brands: true },
  { slug: 'missionary', label: 'Missionary Ministry', icon: 'fa-earth-asia', color: 'text-emerald-700' },
];

const home: Crumb = { name: 'Home', path: '/' };
const about: Crumb = { name: 'About', path: '/about/' };
const mins: Crumb = { name: 'Ministries', path: '/ministries/' };

export const routes: Record<string, RouteMeta> = {
  home: {
    path: '/',
    title: 'Presence of Jesus Ministry | இயேசுவின் பிரசன்னம் – Peikulam',
    description: 'Presence of Jesus Ministry, Peikulam, Thoothukudi — Sunday worship, healing and prayer services, village gospel outreach, prayer requests and online sermons.',
    crumbs: [],
  },
  about: {
    path: '/about/',
    title: 'About the Ministry & the 2003 Vision | Presence of Jesus',
    description: 'How Presence of Jesus Ministry began with the vision of April 12, 2003 and grew from Peikulam to over 70 villages and tribal mission fields.',
    crumbs: [home, { name: 'About the Ministry' }],
  },
  pastor: {
    path: '/about/pastor/',
    title: 'Pastor T. Inbakumar – Founder | Presence of Jesus Ministry',
    description: 'The story of Pastor T. Inbakumar of Meerankulam: healing, salvation in 2003, the heavenly vision and a life of faithful gospel ministry in Thoothukudi.',
    crumbs: [home, about, { name: 'About Pastor' }],
  },
  ministries: {
    path: '/ministries/',
    title: 'Our Ministries | Presence of Jesus Ministry, Peikulam',
    description: 'Church, children, youth, men and women prayer, village gospel, festivals, media and missionary ministries of Presence of Jesus Ministry.',
    crumbs: [home, { name: 'Ministries' }],
  },
  church: {
    path: '/ministries/church/',
    title: 'Church Ministry & Weekly Services | Presence of Jesus',
    description: 'Weekly worship, healing, fasting and all-night prayer services at the Peikulam sanctuary, Thoothukudi: days, times and what to expect.',
    crumbs: [home, mins, { name: 'Church Ministry' }],
  },
  children: {
    path: '/ministries/children/',
    title: "Children's Ministry & VBS | Presence of Jesus Ministry",
    description: 'Sunday School every week and an annual Vacation Bible School for children from Peikulam and the surrounding villages.',
    crumbs: [home, mins, { name: "Children's Ministry & VBS" }],
  },
  youth: {
    path: '/ministries/youth/',
    title: 'Youth Ministry | Presence of Jesus Ministry, Peikulam',
    description: 'Fellowship, worship and discipleship for young people at Presence of Jesus Ministry in Peikulam, Thoothukudi.',
    crumbs: [home, mins, { name: 'Youth Ministry' }],
  },
  'mens-prayer': {
    path: '/ministries/mens-prayer/',
    title: "Men's Prayer Fellowship | Presence of Jesus Ministry",
    description: "Men's prayer fellowship every Thursday night at Presence of Jesus Ministry, Peikulam: praying for families, the church and the nation.",
    crumbs: [home, mins, { name: "Men's Prayer Fellowship" }],
  },
  'womens-prayer': {
    path: '/ministries/womens-prayer/',
    title: "Women's Revival Prayer | Presence of Jesus Ministry",
    description: "Thursday women's revival prayer and intercession at Presence of Jesus Ministry, Peikulam, Thoothukudi.",
    crumbs: [home, mins, { name: "Women's Revival Prayer" }],
  },
  'village-gospel': {
    path: '/ministries/village-gospel/',
    title: 'Village Gospel Ministry | Presence of Jesus Ministry',
    description: 'Gospel outreach in more than 70 villages around Sathankulam and Thoothukudi: free Tamil Bibles, tracts and prayer.',
    crumbs: [home, mins, { name: 'Village Gospel Ministry' }],
  },
  'good-news-festival': {
    path: '/ministries/good-news-festival/',
    title: 'Good News Festival | Presence of Jesus Ministry',
    description: 'The annual Good News Festival: gospel preaching, mass prayer and deliverance for villages across Thoothukudi district.',
    crumbs: [home, mins, { name: 'Good News Festival' }],
  },
  'new-year-blessing': {
    path: '/ministries/new-year-blessing/',
    title: 'New Year Blessing Meeting | Presence of Jesus Ministry',
    description: 'Welcome the New Year in prayer and with a prophetic word at the Presence of Jesus Ministry Blessing Meeting, Peikulam.',
    crumbs: [home, mins, { name: 'New Year Blessing Meeting' }],
  },
  media: {
    path: '/ministries/media/',
    title: 'Media & Television Ministry | Presence of Jesus Ministry',
    description: 'Watch Sunday worship and sermons from Peikulam on YouTube and Christian television.',
    crumbs: [home, mins, { name: 'Media & TV Ministry' }],
  },
  missionary: {
    path: '/ministries/missionary/',
    title: 'Missionary Ministry | Presence of Jesus Ministry',
    description: 'Supporting native missionaries who carry the gospel to unreached tribal communities in northern India.',
    crumbs: [home, mins, { name: 'Missionary Ministry' }],
  },
  'prayer-request': {
    path: '/prayer-request/',
    title: 'Send a Prayer Request | Presence of Jesus Ministry',
    description: 'Share your prayer need for healing, family, salvation, debts or a child with Pastor T. Inbakumar and the intercessors of Presence of Jesus Ministry.',
    crumbs: [home, { name: 'Prayer Request' }],
  },
  give: {
    path: '/give/',
    title: 'Give & Support the Mission | Presence of Jesus Ministry',
    description: 'Support village gospel outreach and tribal missionaries through bank transfer or UPI to Presence of Jesus Ministry.',
    crumbs: [home, { name: 'Give' }],
  },
  contact: {
    path: '/contact/',
    title: 'Service Times, Address & Contact | Presence of Jesus',
    description: 'Service times, address, phone numbers and map for Presence of Jesus Ministry, Carmel Mount, Peikulam, Thoothukudi, Tamil Nadu 628 613.',
    crumbs: [home, { name: 'Service Times & Contact' }],
  },
  'not-found': {
    path: '/404.html',
    title: 'Page not found | Presence of Jesus Ministry',
    description: 'This page could not be found.',
    crumbs: [],
  },
};

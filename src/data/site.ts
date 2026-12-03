// Single source of truth for contact details, used by the footer, JSON-LD and (soon) other pages.
export const site = {
  name: 'Presence of Jesus Ministry',
  nameTa: 'இயேசுவின் பிரசன்னம் ஊழியங்கள்',
  phones: [
    { display: '+91 94863 73603', tel: '+919486373603' },
    { display: '+91 73731 33190', tel: '+917373133190' },
  ],
  whatsapp: '919486373603',
  email: 'presenceofjesusministry@gmail.com',
  address: {
    street: 'Carmel Mount, Peikulam, Asirvathapuram (via)',
    locality: 'Thoothukudi (Tuticorin)',
    region: 'Tamil Nadu',
    postalCode: '628613',
    country: 'IN',
  },
  geo: { lat: 8.5154778, lng: 77.8587591 },
  social: {
    youtube: 'https://www.youtube.com/@presenceofjesus',
    facebook: 'https://www.facebook.com/Presence-Of-Jesus-Ministries',
    instagram: 'https://www.instagram.com/presenceofjesus_ministry',
  },
  footerTimes: [
    { label: 'Sunday Service', when: 'Sunday 9:30 AM – 12:00 PM' },
    { label: 'Healing Service', when: 'Tuesday 10:00 AM – 12:00 PM' },
    { label: 'Fasting Prayer', when: 'Friday 10:00 AM – 1:00 PM' },
    { label: 'All Night Prayer', when: '3rd Friday 10:00 PM – 2:00 AM' },
    { label: 'Bible Study', when: 'Saturday 5:00 AM – 6:00 AM' },
  ],
};

/** The test.* hostname is treated as staging: noindex + robots Disallow. */
export const isStaging = (site?: URL) => !!site && site.hostname.startsWith('test.');

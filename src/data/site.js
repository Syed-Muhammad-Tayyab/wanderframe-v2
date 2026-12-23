// Global site settings. Leave a value empty ('') to hide it from the site —
// nothing is shown to visitors until real details are filled in.
export const site = {
  name: 'Wanderframe',
  tagline: 'Travel by landscape',
  developer: 'Developed by Syed Muhammad Tayyab',
  developerName: 'Syed Muhammad Tayyab',
  developerUrl: 'https://syed-m-tayyab-portfolio.netlify.app/',
  contact: {
    email: '',      // e.g. 'hello@yourdomain.com'
    phone: '',      // e.g. '+92 300 0000000'
    address: '',    // studio / office address
  },
  // Only add profiles that actually exist.
  social: [
    { label: 'GitHub', href: 'https://github.com/Syed-Muhammad-Tayyab' },
  ],
}

export const nav = [
  { to: '/destinations', label: 'Destinations' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/guide', label: 'Travel guide' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

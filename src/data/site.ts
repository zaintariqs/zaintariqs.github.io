// Site-wide settings. Edit these, not the page code.
export const SITE = {
  name: 'Zain Tariq',
  domain: 'zaintariqs.com',
  // Leave empty to hide the contact form until you choose an address.
  email: '',
  // false: the homepage is the coming-soon page, the full site lives at
  // /draft/ and nothing but the homepage is shown to search engines.
  // Set to true (and swap the two index pages) when the memoir launches.
  launched: false,
  // Where the coming-soon sign-up form sends each email (via FormSubmit).
  // FormSubmit's private alias for the form. It forwards sign-ups to the
  // inbox chosen at activation, without the address appearing anywhere here.
  notifyTarget: '757431fa8560454bb9a028cd6a4236ba',
  terminal: [
    '$ whoami',
    'zain tariq: builder, founder, early to bitcoin',
    '$ uptime',
    'building since 2005, across 3 countries',
  ],
  links: [
    { label: 'BlockDevLabs', href: 'https://blockdevlabs.com' },
    { label: 'Bagpack', href: 'https://bagpack.world' },
  ],
};

// The mempool: what you are working on now. Not confirmed yet.
export const MEMPOOL = [
  'Growing BlockDevLabs',
  "Bagpack's first group tours from Pakistan",
  'Writing these chapters properly',
];

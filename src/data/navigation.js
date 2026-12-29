// Tek kaynak: hem desktop hem mobil menü buradan beslenir.
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop', hasDropdown: true },
  { label: 'About', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
  { label: 'Pages', to: '/pages' },
]

export const footerColumns = [
  {
    title: 'Company Info',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Carrier', to: '/pages' },
      { label: 'We are hiring', to: '/pages' },
      { label: 'Blog', to: '/blog' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Carrier', to: '/pages' },
      { label: 'We are hiring', to: '/pages' },
      { label: 'Blog', to: '/blog' },
    ],
  },
  {
    title: 'Features',
    links: [
      { label: 'Business Marketing', to: '/pages' },
      { label: 'User Analytic', to: '/pages' },
      { label: 'Live Chat', to: '/contact' },
      { label: 'Unlimited Support', to: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'IOS & Android', to: '/pages' },
      { label: 'Watch a Demo', to: '/pages' },
      { label: 'Customers', to: '/pages' },
      { label: 'API', to: '/pages' },
    ],
  },
]

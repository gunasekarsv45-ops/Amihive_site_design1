// ============================================================
//  ALL WEBSITE CONTENT LIVES HERE.
//  Change text, phone, email and images in this one file.
//
//  IMAGES: every picture on the site comes from the "images" list below.
//  They are loaded online (no download needed). To use your own photo,
//  put it in /public/images and write e.g.  web: '/images/web.jpg'
//  If a picture ever fails to load, a clean placeholder shows instead.
// ============================================================

const u = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const images = {
  dash: u('photo-1551288049-bebda4e38f71'), // analytics dashboard
  chat: u('photo-1531746790731-6c087fecd65a'), // AI / chatbot
  mobile: u('photo-1512941937669-90a1b58e7e9c'), // mobile app
  store: u('photo-1563013544-824ae1b704d3'), // online shopping
  brand: u('photo-1561070791-2526d30994b5'), // brand and graphic design
  web: u('photo-1461749280684-dccba630e2f6'), // developer coding
  layout: u('photo-1507238691740-187a5b1d37b8'), // web design on laptop
  market: u('photo-1533750349088-cd871a92f312'), // digital marketing
  shield: u('photo-1550751827-4bd374c3f58b'), // cybersecurity
  seo: u('photo-1460925895917-afdab827c52f'), // SEO analytics
  cpu: u('photo-1677442136019-21780ecad995'), // AI automation
  team: u('photo-1522071820081-009f0129c71c'), // team at work
  code: u('photo-1498050108023-c5249f4df085'), // code on laptop
  server: u('photo-1558494949-ef010cbdcc31'), // servers / cloud
  // extra pictures used only in the Projects gallery
  g1: u('photo-1485827404703-89b55fcc595e'),
  g2: u('photo-1504868584819-f8e8b4b6d7e3'),
  g3: u('photo-1551650975-87deedd944c3'),
  g4: u('photo-1556742049-0cfed4f6a45d'),
  g5: u('photo-1558655146-9f40138edfeb'),
  g6: u('photo-1547658719-da2b51169166'),
  g7: u('photo-1518770660439-4636190af475'),
}

export const site = {
  name: 'AmiHive',
  fullName: 'AmiHive Software Solutions',
  logo: '', // example: '/logo.png' (put the file in /public)
  email: 'info@amihive.com',
  phone: '+91 83006 11720',
  whatsapp: '918300611720',
  address: 'Marthandam, Kanyakumari Dt, Tamil Nadu, India',
  founded: '2025',
  copyright: '© 2026 AmiHive Software Solutions. All rights reserved.',
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Our Innovations' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

// two rows of the scrolling strip under the hero
export const stackRows = [
  [
    { icon: 'spark', label: 'AI Automation' },
    { icon: 'globe', label: 'Web Apps' },
    { icon: 'mobile', label: 'Mobile Apps' },
    { icon: 'cart', label: 'E-commerce' },
    { icon: 'layout', label: 'UI / UX Design' },
    { icon: 'cloud', label: 'Cloud Ready' },
    { icon: 'database', label: 'Data & APIs' },
  ],
  [
    { icon: 'lock', label: 'Cybersecurity' },
    { icon: 'shield', label: 'Data Protection' },
    { icon: 'search', label: 'SEO Growth' },
    { icon: 'megaphone', label: 'Digital Marketing' },
    { icon: 'palette', label: 'Brand Identity' },
    { icon: 'chart', label: 'Analytics' },
    { icon: 'users', label: 'Ongoing Support' },
  ],
]

export const services = [
  { icon: 'cpu', title: 'AI Automation', text: 'Automate workflows and remove repetitive tasks using powerful, AI-driven automation.', image: images.cpu },
  { icon: 'cart', title: 'E-commerce Application', text: 'Build scalable and secure e-commerce platforms to boost your online business.', image: images.store },
  { icon: 'code', title: 'Web Development', text: 'High-performance websites built for speed, security and a modern user experience.', image: images.web },
  { icon: 'palette', title: 'Logo & Graphic Design', text: 'Creative logos and brand graphics designed to make your brand stand out.', image: images.brand },
  { icon: 'layout', title: 'Static / Dynamic Web Design', text: 'Visually stunning static and dynamic website designs tailored to your brand.', image: images.layout },
  { icon: 'megaphone', title: 'Digital Marketing', text: 'Expand your digital reach with high-converting marketing strategies.', image: images.market },
  { icon: 'lock', title: 'Cybersecurity & Protection', text: 'Protect your digital assets with advanced cybersecurity solutions.', image: images.shield },
  { icon: 'search', title: 'Search Engine Optimization', text: 'Boost your search rankings and grow your online visibility with advanced SEO.', image: images.seo },
]

export const approach = [
  { icon: 'users', title: 'Understand', text: 'We begin by understanding your business goals, audience and challenges, then create a data-driven strategy for success.', image: images.team },
  { icon: 'code', title: 'Design and build', text: 'We craft intuitive UI/UX and build robust digital experiences using modern frameworks and clean engineering.', image: images.code },
  { icon: 'shield', title: 'Launch and support', text: 'We deploy your solution and provide ongoing support, with an emphasis on scalability and future-ready performance.', image: images.server },
]

export const why = [
  { icon: 'shield', title: 'Reliable and enterprise-grade security', text: 'We implement advanced security standards to keep your data, applications and infrastructure fully protected.' },
  { icon: 'users', title: 'Customer-focused collaboration', text: 'We work closely with you so every solution aligns perfectly with your goals.' },
  { icon: 'bolt', title: 'Cutting-edge, innovative solutions', text: 'We deliver modern, scalable and future-ready digital solutions for your growth.' },
  { icon: 'clock', title: 'On-time and efficient delivery', text: 'Every project is executed with precision to ensure timely delivery.' },
]

export const projects = [
  { icon: 'chat', title: 'AI-Powered Chatbot Platform', tag: 'AI', text: 'A smart chatbot that uses NLP to assist users with instant responses.', image: images.chat },
  { icon: 'chart', title: 'E-Commerce Intelligence Dashboard', tag: 'Analytics', text: 'A complete analytics dashboard for managing sales and inventory.', image: images.dash },
  { icon: 'mobile', title: 'Modern Mobile App UI/UX', tag: 'Mobile', text: 'A sleek and modern mobile app interface with dark mode support.', image: images.mobile },
]

// 7 tiles, laid out as a bento grid on the Projects page
export const gallery = [
  { icon: 'chat', title: 'Chatbot platform', image: images.g1 },
  { icon: 'chart', title: 'Analytics dashboard', image: images.g2 },
  { icon: 'mobile', title: 'Mobile app UI', image: images.g3 },
  { icon: 'cart', title: 'E-commerce store', image: images.g4 },
  { icon: 'palette', title: 'Brand identity', image: images.g5 },
  { icon: 'layout', title: 'Marketing site', image: images.g6 },
  { icon: 'cpu', title: 'Automation tool', image: images.g7 },
]

// These answers are drafts. Replace with the client's real answers.
export const faqs = [
  { q: 'What is included in your services?', a: 'We cover custom software, web and mobile apps, e-commerce, AI automation, UI/UX and graphic design, digital marketing, SEO and cybersecurity. Each project is scoped around your business goals.' },
  { q: 'What type of companies do you work with?', a: 'We work with startups, small businesses and growing companies that want reliable software and a strong online presence.' },
  { q: 'How long will it take to complete a project?', a: 'It depends on the size of the project. After we understand your requirements we share a clear timeline before work begins.' },
  { q: 'Do you provide ongoing support after project completion?', a: 'Yes. After launch we provide support and maintenance so your solution keeps running smoothly as your business grows.' },
  { q: 'Can I customize my project based on my business needs?', a: 'Yes. Every solution is built around your goals, so features, design and workflows can be tailored to how your business works.' },
  { q: 'Do you work with international clients?', a: 'Yes. We collaborate with clients remotely and keep communication clear through the whole project.' },
]

// Add real testimonials here. The section hides itself while this list is empty.
export const testimonials = [
  // { name: 'Client name', role: 'Company', quote: 'What they said about working with AmiHive.' },
]
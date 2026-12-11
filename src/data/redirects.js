// Legacy and restructured route 301 permanent redirects
const redirects = [
  { source: '/home', destination: '/en/home', statusCode: 301 },
  { source: '/our-product', destination: '/en/products', statusCode: 301 },
  { source: '/about-us', destination: '/en/about', statusCode: 301 },
  { source: '/contact-us', destination: '/en/contact', statusCode: 301 },
  { source: '/contact', destination: '/en/contact', statusCode: 301 },
  { source: '/shop', destination: '/en/products', statusCode: 301 },
  { source: '/shop-2', destination: '/en/products', statusCode: 301 },
  { source: '/my-account', destination: '/en/contact', statusCode: 301 },
  { source: '/blog', destination: '/en', statusCode: 301 },
  // Removed Glass Products route redirects
  { source: '/glass', destination: '/en/products', statusCode: 301 },
  { source: '/en/glass', destination: '/en/products', statusCode: 301 },
  { source: '/hi/glass', destination: '/hi/products', statusCode: 301 },
  // Parent / Child Rosette restructure redirects
  { source: '/candles', destination: '/en/products/rosette/candles', statusCode: 301 },
  { source: '/en/candles', destination: '/en/products/rosette/candles', statusCode: 301 },
  { source: '/hi/candles', destination: '/hi/products/rosette/candles', statusCode: 301 },
  { source: '/soaps', destination: '/en/products/rosette/soaps', statusCode: 301 },
  { source: '/en/soaps', destination: '/en/products/rosette/soaps', statusCode: 301 },
  { source: '/hi/soaps', destination: '/hi/products/rosette/soaps', statusCode: 301 },
  // Legacy query-based category filter redirects
  {
    source: '/products',
    has: [{ type: 'query', key: 'category', value: 'decor' }],
    destination: '/en/products/rosette/home-decor',
    statusCode: 301,
  },
  {
    source: '/products',
    has: [{ type: 'query', key: 'category', value: 'cups' }],
    destination: '/en/products/paper-cups',
    statusCode: 301,
  },
  {
    source: '/products',
    has: [{ type: 'query', key: 'category', value: 'candles' }],
    destination: '/en/products/rosette/candles',
    statusCode: 301,
  },
  {
    source: '/en/products',
    has: [{ type: 'query', key: 'category', value: 'decor' }],
    destination: '/en/products/rosette/home-decor',
    statusCode: 301,
  },
  {
    source: '/hi/products',
    has: [{ type: 'query', key: 'category', value: 'decor' }],
    destination: '/hi/products/rosette/home-decor',
    statusCode: 301,
  },
  {
    source: '/en/products',
    has: [{ type: 'query', key: 'category', value: 'cups' }],
    destination: '/en/products/paper-cups',
    statusCode: 301,
  },
  {
    source: '/hi/products',
    has: [{ type: 'query', key: 'category', value: 'cups' }],
    destination: '/hi/products/paper-cups',
    statusCode: 301,
  },
  {
    source: '/en/products',
    has: [{ type: 'query', key: 'category', value: 'candles' }],
    destination: '/en/products/rosette/candles',
    statusCode: 301,
  },
  {
    source: '/hi/products',
    has: [{ type: 'query', key: 'category', value: 'candles' }],
    destination: '/hi/products/rosette/candles',
    statusCode: 301,
  },
  {
    source: '/en/products',
    has: [{ type: 'query', key: 'category', value: 'soaps' }],
    destination: '/en/products/rosette/soaps',
    statusCode: 301,
  },
  {
    source: '/hi/products',
    has: [{ type: 'query', key: 'category', value: 'soaps' }],
    destination: '/hi/products/rosette/soaps',
    statusCode: 301,
  },
  {
    source: '/en/products',
    has: [{ type: 'query', key: 'category', value: 'home-decor' }],
    destination: '/en/products/rosette/home-decor',
    statusCode: 301,
  },
  {
    source: '/hi/products',
    has: [{ type: 'query', key: 'category', value: 'home-decor' }],
    destination: '/hi/products/rosette/home-decor',
    statusCode: 301,
  },
  {
    source: '/en/products',
    has: [{ type: 'query', key: 'category', value: 'paper-cups' }],
    destination: '/en/products/paper-cups',
    statusCode: 301,
  },
  {
    source: '/hi/products',
    has: [{ type: 'query', key: 'category', value: 'paper-cups' }],
    destination: '/hi/products/paper-cups',
    statusCode: 301,
  },
  // Removed candle SKUs -> Candles category
  { source: '/en/products/floral-candles-assorted', destination: '/en/products/rosette/candles', statusCode: 301 },
  { source: '/hi/products/floral-candles-assorted', destination: '/hi/products/rosette/candles', statusCode: 301 },
  { source: '/en/products/pillar-and-cross-candles', destination: '/en/products/rosette/candles', statusCode: 301 },
  { source: '/hi/products/pillar-and-cross-candles', destination: '/hi/products/rosette/candles', statusCode: 301 },
];

module.exports = redirects;

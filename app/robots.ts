export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
      },
    ],
    sitemap: 'https://taylorlarson.com/sitemap.xml',
    host: 'https://taylorlarson.com',
  }
}

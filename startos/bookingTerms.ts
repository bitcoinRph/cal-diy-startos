/**
 * The booking form says "By proceeding, you agree to Cal.com's Terms and Privacy
 * Policy" and links to cal.com. Upstream reads the links from NEXT_PUBLIC_* vars,
 * which Next.js inlines when the image is built, so setting them at run time does
 * nothing. This rewrites the built assets instead, before the app starts.
 *
 * Only this sentence and its two links change. Upstream's NEXT_PUBLIC_APP_NAME
 * would also rename it, but APP_NAME is part of every calendar event's iCalUID.
 *
 * A miss is logged, never thrown: a wording change upstream must not stop bookings.
 */
export const bookingTermsScript = `
const fs = require('fs'), path = require('path')
const { TERMS_NAME: name, TERMS_URL: terms, PRIVACY_URL: privacy } = process.env
const root = process.env.TERMS_ROOT || '/calcom/apps/web/.next'
const count = { sentence: 0, terms: 0, privacy: 0 }
const link = (key, url, k) => [
  new RegExp('("' + key + '",0,)"[^"]*"', 'g'),
  (_, head) => (count[k]++, head + JSON.stringify(url)),
]
const rules = [
  link('WEBSITE_TERMS_URL', terms, 'terms'),
  link('WEBSITE_PRIVACY_POLICY_URL', privacy, 'privacy'),
  [
    /("signing_up_terms":"[^"]*?)\\{\\{appName\\}\\}(\\\\?'s)?/g,
    (_, head, s = '') => (count.sentence++, head + name + (/s$/i.test(name) ? s.slice(0, -1) : s)),
  ],
]
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, e.name)
    if (e.isDirectory()) walk(file)
    else if (e.name.endsWith('.js')) {
      const before = fs.readFileSync(file, 'utf8')
      const after = rules.reduce((text, [from, to]) => text.replace(from, to), before)
      if (after !== before) fs.writeFileSync(file, after)
    }
  }
}
try {
  walk(path.join(root, 'static/chunks'))
  walk(path.join(root, 'server/chunks'))
} catch (e) {
  console.error('Booking page terms: ' + e.message)
}
const missed = Object.keys(count).filter((k) => !count[k])
if (missed.length) console.error('Booking page terms NOT fully applied, not found: ' + missed.join(', '))
else console.log('Booking page terms applied: ' + JSON.stringify(count))
`

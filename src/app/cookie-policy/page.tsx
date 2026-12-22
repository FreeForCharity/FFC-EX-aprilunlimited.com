import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}`,
  path: '/cookie-policy',
})

// The page sets one cookie, from the notice in public/index.html. If a tag that
// sets others is ever added, list it here first.
export default function CookiePolicy() {
  return (
    <main id="main-content" className="ffc-container py-16">
      <div className="max-w-4xl mx-auto space-y-4">
        <h1>
          <strong>Cookie Policy</strong>
        </h1>
        <p>
          <em>Last Updated: December 22, 2026</em>
        </p>

        <h2>What Are Cookies?</h2>
        <p>Cookies are small text files that a website stores on your device.</p>

        <h2>The Cookie This Site Uses</h2>
        <table>
          <thead>
            <tr>
              <th>Cookie Name</th>
              <th>Purpose</th>
              <th>Duration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>cookie-consent</td>
              <td>Remembers your answer to the cookie notice</td>
              <td>12 months</td>
            </tr>
          </tbody>
        </table>
        <p>
          This site does not currently load any analytics or advertising service, so it sets no
          other cookies, whichever answer you give. If that changes, this page will say so first,
          and the notice will ask you.
        </p>

        <h2>Your Choices</h2>
        <p>
          You can change your answer at any time with the Cookie settings link at the bottom of
          every page, and you can delete or block cookies in your browser&apos;s settings. The site
          works without them.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about cookies on the {siteConfig.name} website, please contact us.
          Our <Link href="/privacy-policy">Privacy Policy</Link> covers everything else.
        </p>
        <ContactDetails />
      </div>
    </main>
  )
}

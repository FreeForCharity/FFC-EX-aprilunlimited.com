import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, siteUrl } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'
import ContactEmail from '@/components/policy/ContactEmail'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}`,
  path: '/privacy-policy',
})

// Describes what this static site really does: no accounts, comments, forms
// that post anywhere, analytics or donations. Update it if that changes.
export default function PrivacyPolicy() {
  const { name, supportedBy } = siteConfig

  return (
    <main id="main-content" className="ffc-container py-16">
      <div className="max-w-4xl mx-auto space-y-4">
        <h1>
          <strong>Privacy Policy</strong>
        </h1>
        <p>
          <em>Effective Date: December 22, 2026</em>
        </p>

        <h2>Introduction</h2>
        <p>
          At {name}, accessible from <a href={siteUrl('/')}>{siteUrl('/')}</a>, we collect as little
          about you as we can. This policy explains what this website collects and what happens when
          you write to us. It covers {name} and this website only.
        </p>

        <h2>What This Website Collects</h2>
        <ul>
          <li>
            The site has no accounts, comments or payments, and it does not load any analytics or
            advertising service.
          </li>
          <li>
            It stores one cookie, which remembers your answer to the cookie notice. See our{' '}
            <Link href="/cookie-policy">Cookie Policy</Link>.
          </li>
          <li>The search box looks for words on the page in your own browser. Nothing is sent.</li>
        </ul>

        <h2>When You Contact Us</h2>
        <p>
          The Subscribe button and the email link open a message in your own email app. If you send
          it, we receive your email address and whatever you write, and we use them to answer you or
          to send you the newsletter you asked for. Write to <ContactEmail className="underline" />{' '}
          to stop the newsletter, or to ask us to show, correct or delete what we hold about you.
        </p>

        <h2>How This Site Is Hosted</h2>
        <p>
          This website is built and hosted by{' '}
          <a href={supportedBy.url} target="_blank" rel="noopener noreferrer">
            {supportedBy.name}
          </a>{' '}
          as a set of static files. {name} is responsible for its content and for answering you
          about your personal data.
        </p>
        <p>
          The hosting and network providers record the requests they serve, typically IP address,
          time, page and browser, to run and secure the service. Those records follow the
          providers&apos; own schedules, and {name} cannot delete an individual entry from them.
        </p>

        <h2>Sharing</h2>
        <p>
          We do not sell or rent personal information. We share it only if the law requires it.
          Links to other websites lead to sites with their own policies.
        </p>

        <h2>Changes to This Policy</h2>
        <p>The current version is always on this page, with its effective date.</p>

        <h2>Contact</h2>
        <ContactDetails />
      </div>
    </main>
  )
}

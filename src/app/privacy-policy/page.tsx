import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy | The Dialogue Thing",
  description:
    "Privacy policy for The Dialogue Thing, including consent-gated Google Analytics and Contentsquare processing.",
}

const contentsquareCookieNames = [
  "_cs_id",
  "_cs_s",
  "_cs_c",
  "_cs_s_ctx",
  "_cs_i",
  "_cs_cvars",
  "_cs_ep",
  "_cs_ex",
  "_cs_optout",
  "_cs_t",
  "_cs_same_site",
  "_cs_root-domain",
  "_cs_debug",
]

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-24 md:px-8">
      <header className="mb-10 space-y-4">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-black/70">
          Last updated: 25 November 2026
        </p>
        <h1 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
          Privacy Policy
        </h1>
        <p className="max-w-3xl text-base leading-7 text-black/75">
          This page describes the privacy behavior of The Dialogue Thing and the
          optional Google Analytics and Contentsquare analytics. Analytics scripts
          are only loaded after explicit consent.
        </p>
      </header>

      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-bold uppercase">Controller and contact</h2>
        <p className="leading-7 text-black/75">
          Controller: Lidia Kovac
        </p>
        <p className="leading-7 text-black/75">
          Contact email: lidiakovacdev@gmail.com
        </p>
      </section>

      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-bold uppercase">Processor and recipient</h2>
        <p className="leading-7 text-black/75">
          We use Google Analytics 4 and Contentsquare as third-party analytics
          providers. When consent is given, they may receive pseudonymous browsing,
          device, and interaction data so we can understand how the site is used.
        </p>
        <p className="leading-7 text-black/75">
          We do not intentionally send names, email addresses, writing contents,
          account identifiers, or other direct identifiers to either provider. Do not
          enter personal data into URLs or other fields that analytics can observe.
        </p>
      </section>

      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-bold uppercase">What changes after consent</h2>
        <p className="leading-7 text-black/75">
          Before consent, both analytics providers are blocked and no analytics
          scripts are loaded. After consent, the site may load both tags and send
          pageview and limited interaction data for analytics.
        </p>
        <p className="leading-7 text-black/75">
          If a visitor later withdraws consent, the site stops future analytics,
          sends Google&apos;s analytics consent state as denied, and removes known
          analytics cookies from this browser. Withdrawal does not make earlier
          lawful processing retroactively unlawful.
        </p>
      </section>

      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-bold uppercase">Legal basis</h2>
        <p className="leading-7 text-black/75">
          The legal basis for loading analytics cookies and sending analytics data is
          consent under Article 6(1)(a) GDPR and the applicable ePrivacy rules.
          Consent is voluntary, specific, informed, and given by a clear affirmative
          action; refusing it does not prevent use of the site. You can withdraw
          consent at any time through Cookie settings.
        </p>
      </section>

      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-bold uppercase">Data that may be collected</h2>
        <p className="leading-7 text-black/75">
          Depending on the provider and enabled features, analytics may collect
          approximate technical and usage information such as browser and device
          characteristics, screen size, page URL, referrer, page views, clicks,
          scroll activity, and pseudonymous session identifiers.
        </p>
        <ul className="space-y-3 text-black/75">
          <li>Page URLs and path changes, including SPA navigation.</li>
          <li>Session identifiers and technical cookie values created by Contentsquare.</li>
          <li>Analytics session and consent state needed for measurement.</li>
          <li>Local storage or similar browser storage used to remember your cookie choice.</li>
          <li>Browser and device data such as user agent and screen resolution.</li>
        </ul>
      </section>

      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-bold uppercase">Cookies and storage</h2>
        <p className="leading-7 text-black/75">
          The cookie list includes the provider cookies listed in the Cookie Policy.
          The consent banner also stores your
          choice in local browser storage so the site can remember whether analytics
          should stay blocked or may be enabled.
        </p>
        <p className="leading-7 text-black/75">
          Contentsquare cookies currently configured include: {contentsquareCookieNames.join(", ")}.
          Google Analytics cookies may include _ga, _ga_*, _gid, and _gat.
        </p>
      </section>

      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-bold uppercase">Minimisation</h2>
        <p className="leading-7 text-black/75">
          We limit analytics to consented measurement, disable Google advertising
          features, and avoid intentional transmission of direct identifiers,
          custom properties, or form-field content.
        </p>
      </section>

      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-bold uppercase">Retention</h2>
        <p className="leading-7 text-black/75">
          Provider cookies are kept for the durations in the Cookie Policy and the
          providers&apos; current documentation. Browser storage used for the banner
          preference remains until you clear it or change your consent choice.
        </p>
      </section>

      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-bold uppercase">International transfers</h2>
        <p className="leading-7 text-black/75">
          Google and Contentsquare may process data outside the EEA. Any transfer is
          made under the safeguards and transfer mechanism applicable to the provider,
          such as an adequacy decision or standard contractual clauses. Consult each
          provider&apos;s current privacy documentation for its subprocessors and
          transfer details.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold uppercase">Your rights</h2>
        <p className="leading-7 text-black/75">
          Under GDPR, visitors can ask to access, rectify, erase, restrict, or object
          to the processing of their personal data, and can withdraw consent at any
          time without affecting the lawfulness of processing that happened before
          withdrawal.
        </p>
        <p className="leading-7 text-black/75">
          If you need to exercise those rights, contact the person or entity listed in
          the controller section above.
        </p>
        <p className="leading-7 text-black/75">
          You also have the right to lodge a complaint with your local supervisory
          authority if you believe our processing of your personal data is unlawful.
        </p>
        <p className="leading-7 text-black/75">
          We retain consent records in the browser so that we can respect your
          choice. Requests can be sent to lidiakovacdev@gmail.com; we will respond
          within the period required by applicable data-protection law.
        </p>
        <p className="leading-7 text-black/75">
          See the <Link className="underline" href="/cookie-policy">Cookie Policy</Link> for the cookie list and consent details.
        </p>
      </section>
    </main>
  )
}

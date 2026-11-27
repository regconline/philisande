import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy (POPIA)",
  description: "How Philasande Medicare collects, uses and protects personal information in line with the Protection of Personal Information Act (POPIA).",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Privacy Policy" title="Privacy Policy" updated="27 November 2026">
      <p>
        {site.name} ({site.legalName}) respects your privacy. This policy explains how we process personal information collected through this website, in line with the Protection of Personal Information Act 4 of 2013 (POPIA) and the ethical rules of the Health Professions Council of South Africa (HPCSA) on patient confidentiality.
      </p>

      <h2>1. Responsible party</h2>
      <p>
        {site.name}, {fullAddress}. Telephone {site.contact.phoneDisplay}, email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
        Information Officer: {site.doctor.name} (or a person duly delegated by the practice).
      </p>

      <h2>2. Information we collect through this website</h2>
      <ul>
        <li><strong>Contact form:</strong> your name, telephone number, email address, subject and message.</li>
        <li><strong>WhatsApp, phone and email:</strong> information you choose to send us through those services.</li>
        <li><strong>Technical information:</strong> our hosting provider automatically processes basic technical data (such as IP address and browser type) to deliver and secure the website.</li>
      </ul>
      <p>
        This website does <strong>not</strong> store medical records. Please do not send detailed health information through the contact form, email or WhatsApp; the doctor will discuss your health with you in person.
      </p>

      <h2>3. Online booking (Navitas)</h2>
      <p>
        Online appointment booking is provided through the practice’s authorised Navitas patient management system. When live, you will sign in on the Navitas platform, and your information will be processed by Navitas on behalf of the practice under appropriate operator agreements. The booking demonstration currently shown on this website does not collect, store or transmit any information.
      </p>

      <h2>4. Why we use your information</h2>
      <ul>
        <li>To respond to your enquiry or appointment request.</li>
        <li>To provide and administer healthcare services you request.</li>
        <li>To keep this website secure and working properly.</li>
        <li>To comply with legal and regulatory obligations.</li>
      </ul>
      <p>We do not sell your personal information or use it for unsolicited direct marketing.</p>

      <h2>5. Sharing and operators</h2>
      <p>
        We share information only where necessary, with service providers (“operators”) who process it on our behalf under confidentiality obligations — for example our website hosting provider, our email delivery provider and Navitas. Some of these providers may store data on servers outside South Africa; where this happens we take reasonable steps to ensure an adequate level of protection, as required by section 72 of POPIA.
      </p>

      <h2>6. Security</h2>
      <p>
        The website is served over encrypted HTTPS connections. Contact form messages are relayed by email and are not stored in a website database. We apply reasonable technical and organisational measures to protect personal information against loss, misuse or unauthorised access.
      </p>

      <h2>7. Retention</h2>
      <p>We keep personal information only for as long as needed for the purpose it was collected, or as required by law (including health record retention requirements).</p>

      <h2>8. Your rights</h2>
      <p>Under POPIA you may request access to, correction of or deletion of your personal information, object to its processing, and withdraw consent where processing is based on consent. To exercise these rights, contact us using the details above.</p>
      <p>
        If you are unhappy with how we handled your information, you may lodge a complaint with the Information Regulator (South Africa): <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">inforegulator.org.za</a>.
      </p>

      <h2 id="cookies">9. Cookies</h2>
      <p>
        This website does not use advertising or analytics tracking cookies. We use your browser’s local storage only to remember that you have dismissed the cookie notice. The embedded Google Map is provided by Google and may set its own cookies when it loads; Google’s privacy policy applies to that content.
      </p>

      <h2>10. Children</h2>
      <p>Information about children should be submitted by a parent or legal guardian.</p>

      <h2>11. Changes</h2>
      <p>We may update this policy from time to time. The latest version will always be available on this page.</p>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Website Terms and Conditions",
  description: "Terms and conditions for using the Philasande Medicare website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Terms" title="Website Terms and Conditions" updated="27 November 2026">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the website.</p>

      <h2>1. Not medical advice</h2>
      <p>
        Content on this website, including the health blog, is general information only. It is not a substitute for a consultation, diagnosis or treatment by a qualified healthcare professional. Never ignore professional medical advice or delay seeking it because of something you read here.
      </p>

      <h2>2. Emergencies</h2>
      <p>
        This website, the contact form, email and WhatsApp are <strong>not</strong> monitored for emergencies. In an emergency call 10177 (ambulance) or 112 from a mobile phone, or go to your nearest emergency unit.
      </p>

      <h2>3. Appointments</h2>
      <p>
        Appointment requests are subject to availability and confirmation by the practice. The online booking demonstration on this website does not create real appointments. Please contact the practice on {site.contact.phoneDisplay} if you need to cancel or change a booking.
      </p>

      <h2>4. Accuracy of information</h2>
      <p>We take care to keep information accurate and up to date, but we do not guarantee that all content is complete or current. Services, hours and other details may change.</p>

      <h2>5. Intellectual property</h2>
      <p>The {site.name} name, logo, photographs and website content belong to the practice or are used with permission, and may not be reproduced without written consent.</p>

      <h2>6. External links</h2>
      <p>Links to third-party websites (such as Google Maps, WhatsApp and Navitas) are provided for convenience. We are not responsible for their content or privacy practices.</p>

      <h2>7. Limitation of liability</h2>
      <p>To the extent permitted by law, {site.name} is not liable for any loss arising from the use of, or inability to use, this website or reliance on its general information.</p>

      <h2>8. Privacy</h2>
      <p>Our use of personal information is described in our <a href="/privacy-policy">Privacy Policy</a>.</p>

      <h2>9. Governing law</h2>
      <p>These terms are governed by the laws of the Republic of South Africa.</p>
    </LegalPage>
  );
}

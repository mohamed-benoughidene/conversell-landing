import LegalPage from './LegalPage';

const sectionStyle: React.CSSProperties = {
  marginBottom: 32,
};

const headingStyle: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 'var(--weight-semibold)',
  lineHeight: 'var(--leading-relaxed)',
  marginBottom: 12,
  color: 'var(--text-primary)',
};

const subheadingStyle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 'var(--weight-semibold)',
  lineHeight: 'var(--leading-relaxed)',
  marginBottom: 8,
  marginTop: 20,
  color: 'var(--text-primary)',
};

const bodyStyle: React.CSSProperties = {
  fontSize: 'var(--text-body)',
  lineHeight: 'var(--leading-body)',
  color: 'var(--text-primary)',
  marginBottom: 12,
};

const listStyle: React.CSSProperties = {
  paddingLeft: 24,
  marginBottom: 12,
  lineHeight: 'var(--leading-body)',
  color: 'var(--text-primary)',
};

const listItemStyle: React.CSSProperties = {
  marginBottom: 6,
  fontSize: 'var(--text-body)',
};

const signalSignals = [
  'Dwell time tracking (how long a visitor lingers on a page or section)',
  'Exit intent detection (mouse movement toward browser chrome)',
  'Scroll confusion (erratic or hesitant scrolling patterns)',
  'Product comparison activity (navigating between multiple product pages)',
  'Add-to-cart followed by removal (addThenRemove)',
  'Pricing page revisit (returning to pricing or checkout pages)',
  'Review tab switching (toggling between reviews and product description)',
  'Empty cart browsing (viewing cart with no items added)',
  'Cart dwell (hovering or lingering on the cart page)',
  'Search without click (submitting a search but not selecting any result)',
  'Image zoom interaction (activating product image zoom/magnification)',
  'Collection stagnation (browsing a category page without selecting items)',
  'Page inactivity (idle time on a page without interactions)',
  'Cart toggle behavior (repeatedly opening and closing the cart drawer)',
  'Section dwell (scrolling and pausing at specific sections of a page)',
  'Product revisit (returning to a previously viewed product page)',
  'Content dwell (focusing on blog or informational content)',
  'Scroll smoothness analysis (jerky vs smooth scrolling)',
  'Mouse idle burst (rapid micro-movements after stillness)',
  'Rage click detection (rapid, repeated clicking on unresponsive elements)',
  'Device fingerprint (browser and device characteristics for session identification)',
];

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="June 10, 2026">
      <p style={bodyStyle}>
        Conversell ("we", "our", "us") is committed to protecting your privacy and the
        privacy of your store visitors. This Privacy Policy explains how we collect, use,
        disclose, and safeguard information when you install and use the Conversell plugin
        and associated services.
      </p>
      <p style={bodyStyle}>
        By installing Conversell on your WooCommerce store and using the Service, you agree
        to the data practices described in this policy. If you do not agree, please do not
        use the Service.
      </p>

      {/* 1. Information Collected */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>1. Information We Collect</h2>
        <p style={bodyStyle}>
          We collect information in the following categories:
        </p>

        <p style={subheadingStyle}>1.1 Store Owner Information</p>
        <p style={bodyStyle}>
          When you register for a Conversell account, we collect:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>Your email address;</li>
          <li style={listItemStyle}>Your WooCommerce store URL;</li>
          <li style={listItemStyle}>Your billing information (processed and stored by Polar, our payment processor — we do not store full payment card details);</li>
          <li style={listItemStyle}>Account preferences and configuration settings.</li>
        </ul>

        <p style={subheadingStyle}>1.2 Product Catalog Data</p>
        <p style={bodyStyle}>
          To power AI conversations, we sync the following data from your WooCommerce store:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>Product names, descriptions, prices, and SKUs;</li>
          <li style={listItemStyle}>Product categories and tags;</li>
          <li style={listItemStyle}>Product images and URLs;</li>
          <li style={listItemStyle}>Stock availability and inventory status;</li>
          <li style={listItemStyle}>Product variants and attributes.</li>
        </ul>

        <p style={subheadingStyle}>1.3 Visitor Behavioral Data</p>
        <p style={bodyStyle}>
          Conversell detects and records the following 21 behavioral signals from your store
          visitors to determine when and how to engage them through chat:
        </p>
        <ul style={listStyle}>
          {signalSignals.map((s, i) => (
            <li key={i} style={listItemStyle}>{s};</li>
          ))}
        </ul>
        <p style={bodyStyle}>
          These signals are collected through the Conversell widget embedded on your store
          and are transmitted to our backend on Convex cloud infrastructure for processing.
        </p>

        <p style={subheadingStyle}>1.4 Chat Conversation Data</p>
        <p style={bodyStyle}>
          When a visitor engages with the AI chat widget, we collect and store:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>The full conversation transcript (messages between the visitor and the AI);</li>
          <li style={listItemStyle}>Timestamps and session metadata;</li>
          <li style={listItemStyle}>The visitor's current page URL at the time of conversation;</li>
          <li style={listItemStyle}>Any information the visitor voluntarily provides during the chat (e.g., questions about products, requests for assistance).</li>
        </ul>

        <p style={subheadingStyle}>1.5 Device and Browser Information</p>
        <p style={bodyStyle}>
          Through the device fingerprint signal, we collect non-personal technical information
          including:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>Browser type and version;</li>
          <li style={listItemStyle}>Operating system;</li>
          <li style={listItemStyle}>Screen resolution and color depth;</li>
          <li style={listItemStyle}>Time zone and language preferences;</li>
          <li style={listItemStyle}>A hashed, non-reversible identifier derived from browser characteristics (used solely for session continuity, not for cross-site tracking).</li>
        </ul>
      </div>

      {/* 2. How Data Is Used */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>2. How We Use Your Information</h2>
        <p style={bodyStyle}>
          We use the collected information for the following purposes:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            <strong>Providing the Service:</strong> To power AI chat conversations, detect
            visitor behavior signals, and deliver appropriate engagement prompts;
          </li>
          <li style={listItemStyle}>
            <strong>Improving the Service:</strong> To analyze usage patterns and conversation
            outcomes to improve AI response accuracy, signal detection, and overall product
            quality;
          </li>
          <li style={listItemStyle}>
            <strong>Product synchronization:</strong> To keep the AI model informed of your
            current product catalog so it can answer visitor questions accurately;
          </li>
          <li style={listItemStyle}>
            <strong>Billing and account management:</strong> To manage subscriptions, process
            payments (via Polar), and communicate account-related notices;
          </li>
          <li style={listItemStyle}>
            <strong>Customer support:</strong> To respond to your inquiries and troubleshoot
            issues;
          </li>
          <li style={listItemStyle}>
            <strong>Compliance and safety:</strong> To enforce our Terms of Service, detect
            and prevent abuse, and comply with legal obligations.
          </li>
        </ul>
      </div>

      {/* 3. Data Storage */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>3. Data Storage and Processing</h2>
        <p style={bodyStyle}>
          Your data is stored and processed on Convex cloud infrastructure, with servers
          located in the European Union (eu-west-1 region, Ireland). We implement appropriate
          technical and organizational measures to protect your data, including encryption
          in transit (TLS 1.3) and at rest.
        </p>
        <p style={bodyStyle}>
          We retain Customer Data for the duration of your active subscription plus ninety
          (90) days following termination, after which it is securely deleted unless retention
          is required by applicable law.
        </p>
      </div>

      {/* 4. Third-Party Services */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>4. Third-Party Services</h2>
        <p style={bodyStyle}>
          Conversell integrates with the following third-party services:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            <strong>OpenRouter:</strong> Our AI inference provider. When a conversation occurs,
            relevant context and the visitor's message are sent to OpenRouter for AI response
            generation. OpenRouter does not receive behavioral signal data or personally
            identifiable information beyond what is included in the chat message. OpenRouter's
            privacy policy applies to data processed through their service.
          </li>
          <li style={listItemStyle}>
            <strong>Polar:</strong> Our subscription billing and payment processing partner.
            Polar handles all payment transactions and stores billing information. We do not
            store or process payment card details directly. Polar's privacy policy applies
            to data processed through their service.
          </li>
          <li style={listItemStyle}>
            <strong>Convex:</strong> Our cloud backend provider. All application data is stored
            on Convex infrastructure in the EU region. Convex's privacy policy and data
            processing agreement apply.
          </li>
        </ul>
      </div>

      {/* 5. Cookies and Tracking */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>5. Cookies and Tracking Technologies</h2>
        <p style={bodyStyle}>
          Conversell does not use marketing cookies, advertising trackers, or cross-site
          tracking technologies. The behavioral signals we collect are strictly functional
          — they operate within your store's domain to detect visitor engagement patterns
          and are not used to build cross-site browsing profiles.
        </p>
        <p style={bodyStyle}>
          The device fingerprint signal generates a locally computed, hashed identifier based
          on browser characteristics. This identifier is used solely to maintain session
          continuity within your store and cannot be used to identify a visitor across
          different websites or to reconstruct personal identity.
        </p>
        <p style={bodyStyle}>
          We do not respond to Do Not Track (DNT) signals at this time, as no uniform
          standard for DNT has been adopted.
        </p>
      </div>

      {/* 6. Data Retention */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>6. Data Retention</h2>
        <p style={bodyStyle}>
          We retain your account information for as long as your account is active. Visitor
          behavioral signals and conversation data are retained for the duration of your
          subscription and may be retained in anonymized form after deletion for analytical
          purposes. You may request deletion of your data at any time by contacting us at
          support@notifications.conversell.tech.
        </p>
      </div>

      {/* 7. Data Security */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>7. Data Security</h2>
        <p style={bodyStyle}>
          We implement industry-standard security measures to protect your data, including:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>Encryption of data in transit using TLS 1.3;</li>
          <li style={listItemStyle}>Encryption of data at rest using AES-256;</li>
          <li style={listItemStyle}>Access controls and authentication for administrative access;</li>
          <li style={listItemStyle}>Regular security assessments and updates.</li>
        </ul>
        <p style={bodyStyle}>
          Despite these measures, no method of electronic storage or transmission is 100%
          secure. We cannot guarantee absolute security of your data.
        </p>
      </div>

      {/* 8. GDPR */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>8. GDPR Compliance and Your Rights</h2>
        <p style={bodyStyle}>
          For individuals in the European Economic Area (EEA), the United Kingdom, and
          Switzerland, we process your data in accordance with the General Data Protection
          Regulation (GDPR). Conversell acts as a data processor for Customer Data, and you
          (the store owner) act as the data controller for your visitors' data.
        </p>
        <p style={bodyStyle}>
          As a data controller, you are responsible for:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            Informing your visitors about the data collected through Conversell via your
            privacy policy;
          </li>
          <li style={listItemStyle}>
            Obtaining any necessary consents for data collection under applicable law;
          </li>
          <li style={listItemStyle}>
            Responding to data subject requests from your visitors.
          </li>
        </ul>
        <p style={bodyStyle}>
          If you are a data subject (visitor) and wish to exercise your rights under GDPR,
          including the right to access, rectification, erasure ("right to be forgotten"),
          restriction of processing, data portability, or to object to processing, please
          contact the store on which you encountered the Conversell widget. Alternatively,
          you may contact us at support@notifications.conversell.tech, and we will forward your request to
          the relevant store owner.
        </p>
        <p style={bodyStyle}>
          You have the right to lodge a complaint with your local data protection authority
          if you believe your data protection rights have been violated.
        </p>
        <p style={subheadingStyle}>Lawful Basis for Processing</p>
        <p style={bodyStyle}>
          Our lawful bases for processing personal data are:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            <strong>Contractual necessity:</strong> Processing store owner data is necessary
            to provide the Service under our Terms of Service;
          </li>
          <li style={listItemStyle}>
            <strong>Legitimate interests:</strong> Processing visitor behavioral signals and
            conversation data is necessary for our legitimate interest in operating and
            improving the Service, provided it does not outweigh the rights and freedoms of
            data subjects;
          </li>
          <li style={listItemStyle}>
            <strong>Consent:</strong> Where required by applicable law, we process certain
            data based on consent obtained by the store owner.
          </li>
        </ul>
      </div>

      {/* 9. Children */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>9. Children's Privacy</h2>
        <p style={bodyStyle}>
          Conversell is not intended for use by children under the age of 16 (or the
          applicable age of digital consent in your jurisdiction). We do not knowingly
          collect personal information from children. If you believe a child has provided
          us with personal data, please contact us at support@notifications.conversell.tech, and we will
          take steps to delete that information promptly.
        </p>
      </div>

      {/* 10. Changes */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>10. Changes to This Privacy Policy</h2>
        <p style={bodyStyle}>
          We may update this Privacy Policy from time to time. If we make material changes,
          we will notify you by email and/or through a notice on our website. We encourage
          you to review this Privacy Policy periodically. Your continued use of the Service
          after the effective date of any changes constitutes your acceptance of the updated
          policy.
        </p>
      </div>

      {/* 11. Contact */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>11. Contact Information</h2>
        <p style={bodyStyle}>
          If you have any questions, concerns, or requests regarding this Privacy Policy or
          our data practices, please contact us:
        </p>
        <p style={{ ...bodyStyle, marginTop: 8 }}>
          <strong>Conversell</strong>
          <br />
          Email: support@notifications.conversell.tech
        </p>
      </div>
    </LegalPage>
  );
}

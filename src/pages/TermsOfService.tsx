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

export default function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="June 10, 2026">
      <p style={bodyStyle}>
        Please read these Terms of Service ("Terms", "ToS") carefully before using the
        Conversell plugin and associated services operated by Conversell ("Company", "we",
        "our", or "us").
      </p>
      <p style={bodyStyle}>
        By installing, accessing, or using the Conversell plugin, you ("Customer", "you",
        "your") agree to be bound by these Terms. If you do not agree to all of these Terms,
        do not install or use the Conversell plugin.
      </p>

      {/* 1. Acceptance */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>1. Acceptance of Terms</h2>
        <p style={bodyStyle}>
          By installing the Conversell plugin on your WooCommerce store, creating an account,
          or otherwise accessing the Service, you acknowledge that you have read, understood,
          and agree to be bound by these Terms. If you are entering into these Terms on behalf
          of a legal entity, you represent that you have the authority to bind that entity to
          these Terms.
        </p>
      </div>

      {/* 2. Description */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>2. Description of Service</h2>
        <p style={bodyStyle}>
          Conversell is an AI-powered chat agent plugin for WooCommerce that monitors visitor
          behavior on your store and engages shoppers through intelligent conversations. The
          Service includes:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            An embeddable chat widget installed on your WooCommerce storefront;
          </li>
          <li style={listItemStyle}>
            An AI conversation engine powered by third-party large language models (currently
            DeepSeek via OpenRouter);
          </li>
          <li style={listItemStyle}>
            Behavioral signal detection across 21 visitor signals including dwell time, exit
            intent, scroll confusion, product comparison, and similar engagement metrics;
          </li>
          <li style={listItemStyle}>
            An admin dashboard for configuring chat behavior, reviewing transcripts, and
            managing settings;
          </li>
          <li style={listItemStyle}>
            Automated product catalog synchronization from your WooCommerce store.
          </li>
        </ul>
        <p style={bodyStyle}>
          The Service is hosted on Convex cloud infrastructure (EU-west region) and uses
          OpenRouter as its AI inference provider.
        </p>
      </div>

      {/* 3. Registration & Billing */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>3. Account Registration and Subscription Billing</h2>
        <p style={bodyStyle}>
          To use Conversell, you must create an account by providing your email address and
          store URL. You are responsible for maintaining the confidentiality of your account
          credentials and for all activities that occur under your account.
        </p>
        <p style={bodyStyle}>
          Conversell operates on a subscription basis. All billing and payment processing is
          handled through Polar, our third-party subscription management and billing partner.
          By subscribing, you agree to Polar's terms of service and authorize Polar to charge
          your chosen payment method on a recurring basis according to the billing cycle
          selected at the time of purchase.
        </p>
        <p style={bodyStyle}>
          Subscription fees are billed in advance on a monthly or annual basis, as selected
          during sign-up. Prices are denominated in United States Dollars (USD) and are
          exclusive of any applicable taxes, which will be added at checkout where required
          by law.
        </p>
        <p style={subheadingStyle}>3.1 Free Trial</p>
        <p style={bodyStyle}>
          We may offer free trials for a specified period. At the end of the trial period,
          your subscription will automatically convert to a paid plan unless you cancel before
          the trial ends. We will send a reminder email prior to conversion.
        </p>
        <p style={subheadingStyle}>3.2 Cancellation and Refunds</p>
        <p style={bodyStyle}>
          You may cancel your subscription at any time through your account dashboard.
          Cancellation takes effect at the end of the current billing period. No partial
          refunds are provided for unused portions of a billing period, except as required
          by applicable consumer protection laws.
        </p>
        <p style={subheadingStyle}>3.3 Payment Failures</p>
        <p style={bodyStyle}>
          If Polar is unable to process a payment, we will attempt to notify you and retry
          the charge. Continued non-payment may result in suspension or termination of access
          to the Service. We are not liable for any loss or damage arising from service
          suspension due to payment failure.
        </p>
      </div>

      {/* 4. User Obligations */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>4. User Obligations</h2>
        <p style={bodyStyle}>
          As a condition of using the Service, you represent and warrant that:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            You own or lawfully operate the WooCommerce store on which Conversell is installed;
          </li>
          <li style={listItemStyle}>
            You have the legal authority to install third-party plugins and transmit store data
            to the Service;
          </li>
          <li style={listItemStyle}>
            You will not use the Service for any unlawful purpose or in violation of any
            applicable local, national, or international law;
          </li>
          <li style={listItemStyle}>
            You will not use the Service to engage in deceptive, abusive, or fraudulent
            activities, including impersonating any person or entity;
          </li>
          <li style={listItemStyle}>
            You will not attempt to reverse engineer, decompile, or extract the source code of
            the Conversell plugin or any associated software;
          </li>
          <li style={listItemStyle}>
            You will not use the Service to collect sensitive personal information from store
            visitors (including health data, financial account numbers, or government
            identifiers) through chat conversations;
          </li>
          <li style={listItemStyle}>
            You will maintain an accurate and up-to-date privacy policy on your store that
            discloses your use of Conversell and similar analytics/chat tools.
          </li>
        </ul>
      </div>

      {/* 5. IP */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>5. Intellectual Property</h2>
        <p style={bodyStyle}>
          The Conversell plugin, dashboard, widget, backend software, documentation, and all
          associated intellectual property rights are and remain the exclusive property of
          Conversell and its licensors. These Terms do not grant you any ownership interest in
          the Service, and you receive only a limited, revocable, non-transferable license to
          use the Service in accordance with these Terms.
        </p>
        <p style={bodyStyle}>
          You retain all right, title, and interest in and to your store data, product catalog,
          customer information, and any content you generate through your use of the Service
          ("Customer Data"). Conversell does not claim ownership of Customer Data. You grant
          Conversell a worldwide, royalty-free license to access, use, process, and store
          Customer Data solely as necessary to provide, maintain, and improve the Service.
        </p>
        <p style={bodyStyle}>
          Conversell may aggregate and anonymize usage data across all customers to improve
          the Service, publish benchmarks, or generate insights. Such anonymized data cannot
          be used to identify you or your customers.
        </p>
      </div>

      {/* 6. Payment Terms */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>6. Payment Terms</h2>
        <p style={bodyStyle}>
          All fees are due and payable in advance in accordance with the billing cycle selected.
          Payments are processed securely through Polar. You agree to provide accurate and
          complete billing information and to keep that information current. We do not store
          or process payment card details directly; all payment processing is handled by Polar.
        </p>
        <p style={bodyStyle}>
          Prices are subject to change upon 30 days' prior notice. Price changes will take
          effect at the start of the next billing period following the notice period. Continued
          use of the Service after a price change constitutes acceptance of the new pricing.
        </p>
      </div>

      {/* 7. Limitation of Liability */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>7. Limitation of Liability</h2>
        <p style={bodyStyle}>
          To the maximum extent permitted by applicable law, in no event shall Conversell, its
          officers, directors, employees, or agents be liable for any indirect, punitive,
          incidental, special, consequential, or exemplary damages, including without
          limitation damages for loss of profits, goodwill, use, data, or other intangible
          losses, arising out of or relating to the use of, or inability to use, the Service.
        </p>
        <p style={bodyStyle}>
          Our total liability to you for any claim arising out of or relating to these Terms
          or the Service shall not exceed the total amount paid by you to Conversell in the
          twelve (12) months immediately preceding the event giving rise to the claim.
        </p>
      </div>

      {/* 8. Disclaimer */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>8. Disclaimer of Warranties</h2>
        <p style={bodyStyle}>
          THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND,
          EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY,
          FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.
        </p>
        <p style={bodyStyle}>
          Conversell uses AI language models to generate chat responses. While we employ
          safety filters, prohibition enforcement, and prompt engineering to improve accuracy,
          AI-generated responses may not always be accurate, complete, or appropriate. You
          acknowledge that:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            AI responses are generated algorithmically and may contain errors, omissions, or
            inappropriate content;
          </li>
          <li style={listItemStyle}>
            You are solely responsible for reviewing and moderating AI conversations with
            your store visitors;
          </li>
          <li style={listItemStyle}>
            Conversell does not guarantee that AI responses will result in increased sales,
            conversions, or any specific business outcome;
          </li>
          <li style={listItemStyle}>
            The behavioral signal detection system is a statistical tool and may produce
            false positives or miss certain visitor behaviors.
          </li>
        </ul>
        <p style={bodyStyle}>
          We do not warrant that the Service will be uninterrupted, error-free, secure, or
          free from viruses or other harmful components. We may temporarily suspend the
          Service for maintenance, upgrades, or emergency repairs.
        </p>
      </div>

      {/* 9. Termination */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>9. Termination</h2>
        <p style={bodyStyle}>
          Either party may terminate these Terms at any time. You may terminate by ceasing
          use of the Service and canceling your subscription through your account dashboard.
          We may terminate or suspend your access to the Service immediately, without prior
          notice or liability, for any reason, including but not limited to a breach of these
          Terms.
        </p>
        <p style={bodyStyle}>
          Upon termination:
        </p>
        <ul style={listStyle}>
          <li style={listItemStyle}>
            Your license to use the Service immediately ceases;
          </li>
          <li style={listItemStyle}>
            You must uninstall and cease using the Conversell plugin;
          </li>
          <li style={listItemStyle}>
            We will delete your Customer Data within 90 days of termination, unless retention
            is required by applicable law;
          </li>
          <li style={listItemStyle}>
            Sections 5 (Intellectual Property), 7 (Limitation of Liability), 8 (Disclaimer of
            Warranties), and 10 (Governing Law) shall survive termination.
          </li>
        </ul>
      </div>

      {/* 10. Governing Law */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>10. Governing Law</h2>
        <p style={bodyStyle}>
          These Terms shall be governed by and construed in accordance with the laws of
          France, without regard to its conflict of law provisions. Any disputes arising out
          of or relating to these Terms shall be resolved exclusively in the courts located
          in Paris, France.
        </p>
        <p style={bodyStyle}>
          The United Nations Convention on Contracts for the International Sale of Goods
          (CISG) does not apply to these Terms.
        </p>
      </div>

      {/* 11. Changes */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>11. Changes to Terms</h2>
        <p style={bodyStyle}>
          We reserve the right to modify these Terms at any time. If we make material changes,
          we will notify you by email (to the address associated with your account) and/or
          through a notice on our website. Your continued use of the Service after the
          effective date of any modified Terms constitutes your acceptance of the revised
          Terms. If you do not agree to the modified Terms, you must stop using the Service
          and cancel your subscription.
        </p>
      </div>

      {/* 12. Contact */}
      <div style={sectionStyle}>
        <h2 style={headingStyle}>12. Contact Information</h2>
        <p style={bodyStyle}>
          If you have any questions about these Terms, please contact us at:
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

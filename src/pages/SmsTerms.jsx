import ProtectedEmail from '../components/ProtectedEmail'
import React from 'react'
import './SmsTerms.css'

export default function SmsTerms() {
  return (
    <div className="sms-terms-container">
      <section className="sms-terms-hero">
        <div className="hero-content">
          <h1 className="hero-title">SMS Terms of Service</h1>
          <p className="hero-subtitle">
            Last Updated: January 8, 2026
          </p>
        </div>
      </section>

      <section className="sms-terms-content">
        <div className="section-container">
          <div className="terms-body">
            <h2>SMS/Text Messaging Program</h2>
            <p>
              Innovative 360 AI uses SMS (Short Message Service) text messaging to communicate with customers regarding appointment scheduling, confirmations, reminders, service updates, and customer care. By providing your mobile phone number and opting in to receive text messages from Innovative 360 AI, you agree to these SMS Terms of Service.
            </p>

            <h2>Opt-In and Consent</h2>
            <p>
              You may opt in to receive SMS messages from Innovative 360 AI in the following ways:
            </p>
            <ul>
              <li>
                <strong>Website Opt-In:</strong> By submitting your mobile number via our booking, contact, or registration forms and actively checking the consent checkbox, you agree to receive SMS messages for appointment confirmations, reminders, reschedule requests, and service/ticket status updates.
              </li>
              <li>
                <strong>Verbal Opt-In:</strong> When you request text updates during a phone call with our team, we will read the consent disclosure and confirm your agreement before sending messages.
              </li>
            </ul>
            <p>
              By opting in, you expressly consent to receive SMS messages from Innovative 360 AI at the mobile number you provided. Message and data rates may apply. We do not use purchased lists or send SMS without express opt-in consent.
            </p>

            <h2>Message Types and Frequency</h2>
            <p>
              You may receive the following types of messages from Innovative 360 AI:
            </p>
            <ul>
              <li>Appointment confirmations</li>
              <li>Appointment reminders</li>
              <li>Reschedule requests and links</li>
              <li>Service intake and follow-up instructions</li>
              <li>Ticket and service status updates</li>
              <li>Customer care communications</li>
            </ul>
            <p>
              Message frequency varies depending on your interactions with our services. You may receive up to 5 messages per month, though frequency may be higher during active service periods.
            </p>

            <h2>Opt-Out Instructions</h2>
            <p>
              You may opt out of receiving SMS messages from Innovative 360 AI at any time by:
            </p>
            <ul>
              <li>Replying <strong>STOP</strong>, <strong>END</strong>, <strong>CANCEL</strong>, <strong>UNSUBSCRIBE</strong>, or <strong>QUIT</strong> to any message</li>
              <li>Contacting us by email. <ProtectedEmail /></li>
              <li>Calling us at +1-415-532-2679</li>
            </ul>
            <p>
              After you opt out, you will receive a final confirmation message, and no further messages will be sent unless you opt in again.
            </p>

            <h2>Help and Support</h2>
            <p>
              For help or questions about our SMS program, you may:
            </p>
            <ul>
              <li>Reply <strong>HELP</strong> to any message to receive assistance</li>
              <li>Email us. <ProtectedEmail /></li>
              <li>Call us at +1-415-532-2679</li>
            </ul>

            <h2>Supported Carriers</h2>
            <p>
              Our SMS service is available on major U.S. carriers including AT&T, Verizon Wireless, T-Mobile, Sprint, and others. Coverage and availability may vary by carrier.
            </p>

            <h2>Message and Data Rates</h2>
            <p>
              Message and data rates may apply based on your mobile carrier's plan. Please contact your mobile carrier for details about your specific plan and any applicable charges.
            </p>

            <h2>Privacy and Data Protection</h2>
            <p>
              We collect and store your mobile phone number, consent records (date, time, opt-in source), and message history in accordance with our <a href="/privacy">Privacy Policy</a>. We do not share your mobile number with third parties for marketing purposes. Your information is used solely to provide our SMS services and customer care.
            </p>

            <h2>Links in Messages</h2>
            <p>
              Our SMS messages may include links to secure pages on our website (innovative360ai.com) for appointment management, ticket tracking, and service information. We use our own branded domain and do not use generic URL shorteners.
            </p>

            <h2>Age Restrictions</h2>
            <p>
              You must be 18 years of age or older to opt in to our SMS program. By opting in, you represent that you are at least 18 years old.
            </p>

            <h2>Modifications to Terms</h2>
            <p>
              We reserve the right to modify these SMS Terms at any time. Changes will be effective immediately upon posting to this page. Your continued participation in our SMS program after changes are posted constitutes acceptance of the modified terms.
            </p>

            <h2>Termination</h2>
            <p>
              We reserve the right to terminate or suspend our SMS program or your participation at any time without notice for any reason, including violation of these terms.
            </p>

            <h2>No Warranties</h2>
            <p>
              Our SMS service is provided "as is" without warranties of any kind. We do not guarantee that messages will be delivered without delay or that the service will be uninterrupted or error-free. We are not liable for any delays, failures, or errors in message delivery.
            </p>

            <h2>Contact Information</h2>
            <p>
              <strong>Innovative 360 AI</strong><br />
              Email: <ProtectedEmail /><br />
              Phone: +1-415-532-2679<br />
              Website: <a href="https://innovative360ai.com">https://innovative360ai.com</a>
            </p>

            <div className="terms-footer">
              <p>
                By participating in our SMS program, you acknowledge that you have read, understood, and agree to these SMS Terms of Service.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

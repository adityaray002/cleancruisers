import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Privacy policy for the website and the CleanCruisers app (Play Store and
// App Store need a public link). Keep it in step with what the app and the
// server really collect.

const UPDATED = "9 December 2026";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-xl font-bold text-gray-900 mb-3">{title}</h2>
    <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Privacy Policy | CleanCruisers</title>
        <meta
          name="description"
          content="What the CleanCruisers app and website collect, why, who we share it with, how long we keep it and how to delete your account."
        />
        <link rel="canonical" href="https://cleancruisers.in/privacy-policy" />
      </Helmet>
      <Header />
      <main className="max-w-3xl mx-auto px-5 pt-28 pb-16">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: {UPDATED}</p>

        <Section title="Who we are">
          <p>
            CleanCruisers provides doorstep car washing and car care in Delhi NCR. This policy covers the
            CleanCruisers app (Android and iPhone) and the website cleancruisers.in. "We" means CleanCruisers,
            Plot No. 66, Upper Ground Floor A-Block, Bhagwati Garden Road, Uttam Nagar, New Delhi - 110059.
          </p>
          <p>
            Questions about your data: email <a className="text-green-700 underline" href="mailto:cleancruisers.in@gmail.com">cleancruisers.in@gmail.com</a> or
            WhatsApp <a className="text-green-700 underline" href="https://wa.me/918920230357">+91 89202 30357</a>.
          </p>
        </Section>

        <Section title="What we collect">
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Mobile number</strong>, to log you in with a one-time password (OTP) and to send you booking updates on WhatsApp.</li>
            <li><strong>Your name</strong>, and the name of the person at the car if you book for someone else.</li>
            <li><strong>Your car</strong>: its size (hatchback, sedan, SUV, luxury) and, if you add them, its model and colour.</li>
            <li><strong>Where your car is parked</strong>: the addresses you save, parking notes and the area, so our expert can find the car and we can check that we serve your area.</li>
            <li><strong>Your location</strong>, only when you tap "Use current location" in the app, to fill in the address. The app doesn't track you in the background.</li>
            <li><strong>Your bookings</strong>: service, extras, date and time, bill, how you paid (cash or UPI), status, and the GST invoice. We don't collect card or bank details.</li>
            <li><strong>CleanCredit and offers</strong>: your credit, the offers you used, your invite code and the friends who joined with it.</li>
            <li><strong>Messages</strong>: the WhatsApp updates we send you, and what you write to us for support.</li>
            <li><strong>Website bookings</strong>: if you book on this website, the details you type are sent to us on WhatsApp.</li>
          </ul>
        </Section>

        <Section title="Why we use it">
          <ul className="list-disc pl-6 space-y-2">
            <li>To give you the service: confirm your slot, send the expert to your car, and tell you when they are on the way.</li>
            <li>To bill you and keep GST invoices, as the law requires.</li>
            <li>To give you CleanCredit, cashback and invite rewards, and to stop one-time offers being used more than once.</li>
            <li>To help you when you contact us, and to keep the service safe and working.</li>
          </ul>
          <p>We don't sell your data and we don't show ads in the app.</p>
        </Section>

        <Section title="Who sees it">
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Our team</strong>: the expert who washes your car sees your name, car, address and slot. Our admins see your bookings to run the service.</li>
            <li><strong>Google Firebase</strong> handles the OTP login.</li>
            <li><strong>WhatsApp (Meta)</strong> delivers our messages to you.</li>
            <li><strong>Our hosting and database providers</strong> run the servers that store your account.</li>
            <li><strong>Authorities</strong>, only when the law requires it.</li>
          </ul>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep your account until you delete it. When you delete it, your name, car, saved addresses,
            CleanCredit, invite code, plans and login are deleted.
          </p>
          <p>
            We keep the bills of your past washes (GST invoices) for as long as Indian tax law requires,
            and a record of which offers your number has used, so a one-time offer stays one-time.
          </p>
        </Section>

        <Section title="Deleting your account">
          <p>
            In the app: <strong>Profile → Delete account</strong>. Without the app, see{" "}
            <a className="text-green-700 underline" href="/delete-account">cleancruisers.in/delete-account</a>.
          </p>
        </Section>

        <Section title="Your choices">
          <ul className="list-disc pl-6 space-y-2">
            <li>You can change your name, car and addresses in the app at any time.</li>
            <li>You can say no to location access; type your address instead.</li>
            <li>You can ask us for a copy of your data or to correct it.</li>
          </ul>
        </Section>

        <Section title="Security">
          <p>
            Your data travels over encrypted connections (HTTPS) and is stored on access-controlled servers.
            Only the people who need it to run the service can see it.
          </p>
        </Section>

        <Section title="Children">
          <p>The app is meant for adults (18+). We don't knowingly collect data from children.</p>
        </Section>

        <Section title="Changes">
          <p>If we change this policy, we update the date at the top of this page.</p>
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// How to delete a CleanCruisers app account, for people who don't have the
// app any more (Play Store needs this web link).

const DeleteAccount = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsapp = `https://wa.me/918920230357?text=${encodeURIComponent(
    "Please delete my CleanCruisers account."
  )}`;

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Delete your account | CleanCruisers</title>
        <meta name="description" content="How to delete your CleanCruisers app account, what is deleted and what is kept." />
        <link rel="canonical" href="https://cleancruisers.in/delete-account" />
      </Helmet>
      <Header />
      <main className="max-w-3xl mx-auto px-5 pt-28 pb-16 text-gray-700 leading-relaxed">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">Delete your CleanCruisers account</h1>

        <h2 className="text-xl font-bold text-gray-900 mb-3">In the app</h2>
        <ol className="list-decimal pl-6 space-y-1 mb-8">
          <li>Open the CleanCruisers app and log in.</li>
          <li>Go to <strong>Profile</strong> and tap <strong>Delete account</strong> (below Log out).</li>
          <li>Read what will be deleted and tap <strong>Delete my account</strong>.</li>
        </ol>
        <p className="mb-8">
          If a booking is coming up or a monthly plan is running, cancel it first, then delete your account.
        </p>

        <h2 className="text-xl font-bold text-gray-900 mb-3">Without the app</h2>
        <p className="mb-3">
          Message us from the mobile number you log in with, and we'll delete the account within 30 days:
        </p>
        <ul className="list-disc pl-6 space-y-1 mb-8">
          <li>
            WhatsApp: <a className="text-green-700 underline" href={whatsapp}>+91 89202 30357</a>
          </li>
          <li>
            Email: <a className="text-green-700 underline" href="mailto:cleancruisers.in@gmail.com?subject=Delete%20my%20account">cleancruisers.in@gmail.com</a>{" "}
            (write the mobile number of the account)
          </li>
        </ul>

        <h2 className="text-xl font-bold text-gray-900 mb-3">What is deleted</h2>
        <p className="mb-8">
          Your name, car, saved addresses, CleanCredit, invite code, monthly plans and your login.
        </p>

        <h2 className="text-xl font-bold text-gray-900 mb-3">What we keep</h2>
        <ul className="list-disc pl-6 space-y-1 mb-8">
          <li>Bills of past washes (GST invoices), for as long as Indian tax law requires.</li>
          <li>Which offers your number has used, so a one-time offer stays one-time.</li>
        </ul>

        <p>
          More in our <a className="text-green-700 underline" href="/privacy-policy">Privacy Policy</a>.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default DeleteAccount;

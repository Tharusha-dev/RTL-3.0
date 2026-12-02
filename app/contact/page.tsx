import type { Metadata } from "next";
import Link from "next/link";
import BinaryField from "@/components/BinaryField";
import ContactPeople from "@/components/ContactPeople";
import FooterReveal from "@/components/FooterReveal";
import Nav from "@/components/Nav";
import Toast from "@/components/Toast";
import { BrushWord } from "@/components/sections/Head";
import { Footer } from "@/components/sections/Connect";

const CONTACT_DESCRIPTION =
  "Contact persons for Road to Legacy 3.0 from USJ, UCSC, UoM and UoK: phone, email and LinkedIn for registration and event questions.";

export const metadata: Metadata = {
  title: "Contact persons",
  description: CONTACT_DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", siteName: "Road to Legacy 3.0", locale: "en_LK", title: "Contact persons | Road to Legacy 3.0", description: CONTACT_DESCRIPTION, url: "/contact" },
  twitter: { title: "Contact persons | Road to Legacy 3.0", description: CONTACT_DESCRIPTION },
};

export default function ContactPage() {
  return (
    <>
      <BinaryField />
      <Toast />
      <Nav />
      <div className="page-content">
        <main>
          <section className="reg-page ct-page">
            <div className="w">
              <Link className="reg-back" href="/">
                <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M13 8H3M7 4l-4 4 4 4" />
                </svg>
                Back to home
              </Link>

              <p className="label">
                <b>01</b>Contact persons
              </p>
              <h1 className="reg-h1">
                Talk to the people on the <BrushWord tone="coral">road</BrushWord>
              </h1>
              <p className="lead">
                Questions about delegate registration, the sessions or the day itself? Call, email or message any of the RTL 3.0 contact persons below.
              </p>

              <ContactPeople />

              <div className="cp-sub">
                <div>
                  <h3>Delegate registration</h3>
                  <p>Registration is coming soon. Follow our official channels for updates.</p>
                </div>
                <button type="button" className="bt p soon" disabled>
                  Registration coming soon
                </button>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
      <FooterReveal />
    </>
  );
}

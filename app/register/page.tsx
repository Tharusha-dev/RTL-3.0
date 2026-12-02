import type { Metadata } from "next";
import Link from "next/link";
import BinaryField from "@/components/BinaryField";
import FooterReveal from "@/components/FooterReveal";
import Nav from "@/components/Nav";
import RegisterForm from "@/components/RegisterForm";
import Toast from "@/components/Toast";
import { BrushWord } from "@/components/sections/Head";
import { Footer } from "@/components/sections/Connect";
import { REGISTRATION_OPEN, WHATSAPP } from "@/lib/content";

const REGISTER_DESCRIPTION =
  "Delegate registration for Road to Legacy 3.0, organised by the IEEE Student Branch of the University of Sri Jayewardenepura.";

export const metadata: Metadata = {
  title: "Delegate registration",
  description: REGISTER_DESCRIPTION,
  alternates: { canonical: "/register" },
  openGraph: { type: "website", siteName: "Road to Legacy 3.0", locale: "en_LK", title: "Delegate registration | Road to Legacy 3.0", description: REGISTER_DESCRIPTION, url: "/register" },
  twitter: { title: "Delegate registration | Road to Legacy 3.0", description: REGISTER_DESCRIPTION },
};

export default function RegisterPage() {
  return (
    <>
      <BinaryField />
      <Toast />
      <Nav />
      <div className="page-content">
        <main>
          <section className="reg-page">
            <div className="w">
              <Link className="reg-back" href="/">
                <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M13 8H3M7 4l-4 4 4 4" />
                </svg>
                Back to home
              </Link>

              <div className="reg-grid">
                <div className="reg-intro">
                  <p className="label">
                    <b>01</b>Delegate registration
                  </p>
                  <h1 className="reg-h1">
                    Secure your place on the <BrushWord tone="coral">road</BrushWord>
                  </h1>
                  <p className="lead">
                    Join undergraduates from USJ, UoC, UoM, and UoK for industry-led sessions, mentorship, and networking at Road to Legacy 3.0.
                  </p>

                  <div className="reg-meta">
                    <div>
                      <span>Organised by</span>
                      <b>IEEE Student Branch, USJ</b>
                    </div>
                    <div>
                      <span>In collaboration with</span>
                      <b>AIESEC UoM · ACM UCSC · IEEE SB UoK</b>
                    </div>
                    <div>
                      <span>{REGISTRATION_OPEN ? "Confirmation" : "Status"}</span>
                      <b>{REGISTRATION_OPEN ? "Sent immediately via email" : "Coming soon"}</b>
                    </div>
                    <div>
                      <span>Need help?</span>
                      <b>
                        <Link href="/contact">Talk to a contact person</Link>
                      </b>
                    </div>
                  </div>
                </div>

                {REGISTRATION_OPEN ? (
                  <RegisterForm />
                ) : (
                  <div className="reg-card reg-done">
                    <p className="label">
                      <b>02</b>Coming soon
                    </p>
                    <h3>Delegate registration is coming soon</h3>
                    <p className="reg-done-copy">
                      We&apos;re putting the final touches on delegate registration for Road to Legacy 3.0. Join the delegate WhatsApp group or reach out to our organizing committee for updates.
                    </p>
                    <div className="reg-done-actions">
                      <a className="bt p" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                        Join the delegate group
                        <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </a>
                      <Link className="bt g" href="/contact">
                        Talk to a contact person
                      </Link>
                    </div>
                  </div>
                )}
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

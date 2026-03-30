"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Shield, Code2 } from "lucide-react";
import Image from "next/image";
import contactInfo from "@/app/contactInfo";

export default function PrivacyPolicy() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Outfit', 'Space Grotesk', sans-serif",
        background: "#FAFAF8",
        color: "#0A0A0F",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        .btn-ghost {
          display: inline-flex; align-items: center; gap: 10px;
          background: transparent; color: rgba(10,10,15,0.65);
          border: 1px solid rgba(10,10,15,0.14); border-radius: 8px;
          padding: 11px 22px; font-family: 'Outfit', sans-serif; font-size: 13px;
          font-weight: 700; cursor: pointer; transition: all 0.3s; text-decoration: none;
        }
        .btn-ghost:hover { border-color: rgba(255,107,53,0.4); color: #0A0A0F; background: rgba(255,107,53,0.05); }
        .content-section { max-width: 800px; margin: 0 auto; padding: 80px 24px; }
        .policy-title { font-family: 'Outfit', sans-serif; font-size: clamp(32px, 5vw, 56px); font-weight: 900; line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 20px; }
        .policy-subtitle { font-family: 'Space Grotesk', sans-serif; font-size: 16px; color: rgba(10,10,15,0.45); margin-bottom: 48px; }
        .policy-h2 { font-family: 'Outfit', sans-serif; font-size: 22px; font-weight: 800; margin: 40px 0 16px; color: #FF6B35; }
        .policy-p { font-family: 'Space Grotesk', sans-serif; font-size: 15px; line-height: 1.85; color: rgba(10,10,15,0.65); margin-bottom: 18px; }
        .divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(10,10,15,0.08), transparent); }
        .policy-list { color: rgba(10,10,15,0.65); font-family: 'Space Grotesk', sans-serif; font-size: 15px; line-height: 1.9; margin-bottom: 20px; padding-left: 20px; }
        .policy-list li { margin-bottom: 6px; }
        .policy-list strong { color: rgba(10,10,15,0.85); }
        .nav-link { font-size: 13px; font-weight: 600; text-transform: uppercase; color: rgba(10,10,15,0.5); text-decoration: none; transition: color 0.2s; }
        .nav-link:hover { color: #0A0A0F; }
      `}</style>

      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: isScrolled ? "rgba(250,250,248,0.92)" : "transparent",
          backdropFilter: isScrolled ? "blur(24px)" : "none",
          borderBottom: isScrolled
            ? "1px solid rgba(10,10,15,0.06)"
            : "none",
          transition: "all 0.3s",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              textDecoration: "none",
            }}
          >
            <Image
              src="/logo.png"
              alt={`${contactInfo.companyName} Logo`}
              width={28}
              height={28}
              style={{ objectFit: "contain" }}
              className="h-12 w-auto rounded-2xl"

            />

          </Link>
          <Link href="/" className="btn-ghost">
            <ArrowLeft size={15} /> Back to Home
          </Link>
        </div>
      </header>

      <main className="content-section">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 16,
            color: "#FF6B35",
          }}
        >
          <Shield size={18} />
          <span
            style={{
              fontFamily: "Outfit",
              fontWeight: 800,
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Legal
          </span>
        </div>
        <h1 className="policy-title">
          Privacy
          <br />
          Policy
        </h1>
        <p className="policy-subtitle">Last Updated: March 2025</p>

        <div className="divider" style={{ margin: "36px 0" }} />

        <section>
          <h2 className="policy-h2">1. Introduction</h2>
          <p className="policy-p">
            Welcome to {contactInfo.companyName}. We are a web solutions agency operated by
            {contactInfo.contactPerson}, based in {contactInfo.address.split(',')[1]?.trim() || ''}, {contactInfo.address.split(',')[2]?.split(' ')[1] || ''}. We respect your privacy
            and are committed to protecting your personal data. This policy
            explains how we collect, use, and safeguard your information when
            you visit our website or engage our services.
          </p>

          <h2 className="policy-h2">2. Data We Collect</h2>
          <p className="policy-p">
            We may collect, use, store, and transfer different kinds of personal
            data about you, including:
          </p>
          <ul className="policy-list">
            <li>
              <strong>
                Identity Data:
              </strong>{" "}
              First name, last name, company name.
            </li>
            <li>
              <strong>
                Contact Data:
              </strong>{" "}
              Email address, phone numbers, and billing address.
            </li>
            <li>
              <strong>
                Technical Data:
              </strong>{" "}
              IP address, browser type and version, time zone, operating system.
            </li>
            <li>
              <strong>
                Usage Data:
              </strong>{" "}
              Information about how you use our website and services.
            </li>
            <li>
              <strong>
                Project Data:
              </strong>{" "}
              Information you share with us during scoping and project delivery.
            </li>
          </ul>

          <h2 className="policy-h2">3. How We Use Your Data</h2>
          <p className="policy-p">
            We use your personal data only as the law allows. This includes:
          </p>
          <p className="policy-p">
            — To deliver and manage web development and design services.
            <br />
            — To communicate with you about your project and proposals.
            <br />
            — To send relevant updates about our services (you can opt out at
            any time).
            <br />
            — To improve our website, service quality, and client experience.
            <br />— To comply with legal and regulatory obligations.
          </p>

          <h2 className="policy-h2">4. Data Sharing</h2>
          <p className="policy-p">
            We do not sell, trade, or rent your personal information to third
            parties. We may share data with trusted service providers (e.g.,
            hosting providers, payment processors) strictly to deliver our
            services, subject to confidentiality obligations.
          </p>

          <h2 className="policy-h2">5. Data Security</h2>
          <p className="policy-p">
            We implement appropriate technical and organizational measures to
            protect your personal data from unauthorized access, alteration,
            disclosure, or destruction. However, no method of transmission over
            the internet is 100% secure.
          </p>

          <h2 className="policy-h2">6. Your Rights</h2>
          <p className="policy-p">
            You have the right to request access to, correction of, or deletion
            of your personal data at any time. To exercise these rights, contact
            us at the address below.
          </p>

          <h2 className="policy-h2">7. Contact Us</h2>
          <p className="policy-p">
            For any questions about this Privacy Policy or how we handle your
            data, please contact us:
          </p>
          <div
            style={{ background: '#fff', border: '1px solid rgba(10,10,15,0.08)', borderRadius: 20, padding: '24px', display: 'flex', alignItems: 'center', gap: 16, boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                background: "rgba(255,107,53,0.06)",
                border: "1px solid rgba(255,107,53,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Mail size={17} color="#FF6B35" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: "Outfit",
                  fontWeight: 700,
                  fontSize: 12,
                  color: "rgba(10,10,15,0.5)",
                  marginBottom: 3,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Email
              </div>
              <a
                href={`mailto:${contactInfo.email}`}
                style={{
                  color: "#0A0A0F",
                  textDecoration: "none",
                  fontFamily: "Space Grotesk",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {contactInfo.email}
              </a>
            </div>
            <div
              style={{
                width: 1,
                height: 36,
                background: "rgba(10,10,15,0.07)",
                margin: "0 8px",
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: "Outfit",
                  fontWeight: 700,
                  fontSize: 12,
                  color: "rgba(10,10,15,0.5)",
                  marginBottom: 3,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Address
              </div>
              <span
                style={{
                  color: "#0A0A0F",
                  fontFamily: "Space Grotesk",
                  fontSize: 13,
                }}
              >
                {contactInfo.address}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer
        style={{ padding: '40px 24px', textAlign: 'center', borderTop: '1px solid rgba(10,10,15,0.08)' }}
      >
        <p
          style={{
            fontFamily: "Space Grotesk",
            fontSize: 12,
            color: "rgba(10,10,15,0.4)",
          }}
        >
          © {new Date().getFullYear()} {contactInfo.companyName}. All rights reserved. · {contactInfo.address.split(',')[1]?.trim() || ''}, {contactInfo.address.split(',')[2]?.split(' ')[1] || ''}
        </p>
      </footer>
    </div >
  );
}

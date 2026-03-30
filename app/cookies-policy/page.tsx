"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Cookie, Code2 } from "lucide-react";
import Image from "next/image";
import contactInfo from "@/app/contactInfo";

export default function CookiesPolicy() {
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
        .cookie-type-card { background: #fff; border: 1px solid rgba(10,10,15,0.08); border-radius: 16px; padding: 24px; margin-bottom: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.02); }
        .cookie-type-title { font-family: 'Outfit', sans-serif; font-size: 17px; font-weight: 700; color: #0A0A0F; margin-bottom: 6px; }
        .cookie-type-desc { font-family: 'Space Grotesk', sans-serif; font-size: 14px; color: rgba(10,10,15,0.5); line-height: 1.7; margin: 0; }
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
          <Cookie size={18} />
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
          Cookies
          <br />
          Policy
        </h1>
        <p className="policy-subtitle">Last Updated: March 2025</p>

        <div className="divider" style={{ margin: "36px 0" }} />

        <section>
          <h2 className="policy-h2">1. What Are Cookies?</h2>
          <p className="policy-p">
            Cookies are small text files placed on your device when you visit a
            website. They help websites remember your preferences, understand
            how you use the site, and deliver a better, more personalized
            experience. {contactInfo.companyName} uses cookies to improve website
            functionality and analyze performance.
          </p>

          <h2 className="policy-h2">2. How We Use Cookies</h2>
          <p className="policy-p">
            We use cookies to ensure our website functions correctly, to
            understand how visitors interact with our content, and to improve
            the overall experience. Some cookies are essential for the site to
            operate; others help us optimize our services.
          </p>

          <h2 className="policy-h2">3. Types of Cookies We Use</h2>

          <div
            className="cookie-type-card"
            style={{ borderLeftColor: "#FF6B35", borderLeftWidth: 3 }}
          >
            <div className="cookie-type-title">Essential Cookies</div>
            <p className="cookie-type-desc">
              Required for the website to function correctly. They enable core
              features such as navigation and form submissions. These cannot be
              disabled.
            </p>
          </div>
          <div
            className="cookie-type-card"
            style={{ borderLeftColor: "#3ECFF4", borderLeftWidth: 3 }}
          >
            <div className="cookie-type-title">Analytics Cookies</div>
            <p className="cookie-type-desc">
              Help us understand how visitors use our site — which pages are
              visited most, how long users stay, and where they come from. This
              data is aggregated and anonymous.
            </p>
          </div>
          <div
            className="cookie-type-card"
            style={{ borderLeftColor: "#50F4A0", borderLeftWidth: 3 }}
          >
            <div className="cookie-type-title">Preference Cookies</div>
            <p className="cookie-type-desc">
              Remember your settings and preferences (such as language or
              display settings) to provide a more personalized experience on
              return visits.
            </p>
          </div>
          <div
            className="cookie-type-card"
            style={{ borderLeftColor: "#F4A93E", borderLeftWidth: 3 }}
          >
            <div className="cookie-type-title">Marketing Cookies</div>
            <p className="cookie-type-desc">
              Used to track visitors across websites to display relevant
              advertisements. These are set by third-party advertising partners
              and may be opted out at any time.
            </p>
          </div>

          <h2 className="policy-h2">4. Controlling Cookies</h2>
          <p className="policy-p">
            You have the right to accept or reject cookies. Most browsers allow
            you to control cookie settings through their preferences. Disabling
            certain cookies may affect the functionality of our website. To
            manage your cookie preferences, consult your browser's help
            documentation.
          </p>

          <h2 className="policy-h2">5. Third-Party Cookies</h2>
          <p className="policy-p">
            Some cookies on our site are set by third-party services (e.g.,
            Google Analytics). We do not control these cookies. Please refer to
            the respective third-party privacy policies for more information on
            how they use data collected via cookies.
          </p>

          <h2 className="policy-h2">6. Updates to this Policy</h2>
          <p className="policy-p">
            We may update this Cookies Policy from time to time to reflect
            changes in technology, legislation, or our business practices. We
            encourage you to review this page periodically. Your continued use
            of our website after any changes constitutes acceptance of the
            updated policy.
          </p>

          <h2 className="policy-h2">7. Contact Us</h2>
          <p className="policy-p">
            If you have any questions about our use of cookies, please contact
            us:
          </p>
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid rgba(10,10,15,0.08)",
              borderRadius: 16,
              padding: "22px",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                background: "rgba(108,62,244,0.1)",
                border: "1px solid rgba(108,62,244,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Mail size={17} color="#6C3EF4" />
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
                background: "rgba(10,10,15,0.08)",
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
        style={{
          padding: '40px 24px',
          textAlign: 'center',
          borderTop: '1px solid rgba(10,10,15,0.08)'
        }}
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
    </div>
  );
}

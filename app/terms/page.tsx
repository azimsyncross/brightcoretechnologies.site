"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, FileText, Code2 } from "lucide-react";
import Image from "next/image";
import contactInfo from "@/app/contactInfo";

export default function TermsAndConditions() {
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
      `}</style>

      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: isScrolled ? "rgba(255,255,255,0.92)" : "transparent",
          backdropFilter: isScrolled ? "blur(24px)" : "none",
          borderBottom: isScrolled
            ? "1px solid rgba(10,10,15,0.08)"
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
          <FileText size={18} />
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
          Terms &<br />
          Conditions
        </h1>
        <p className="policy-subtitle">Last Updated: March 2025</p>

        <div className="divider" style={{ margin: "36px 0" }} />

        <section>
          <h2 className="policy-h2">1. Agreement to Terms</h2>
          <p className="policy-p">
            These Terms and Conditions constitute a legally binding agreement
            made between you, whether personally or on behalf of an entity
            ("you") and {contactInfo.companyName} ("we," "us" or "our"), a {contactInfo.businessEntityType.toLowerCase()}
            owned and operated by {contactInfo.contactPerson}, concerning
            your access to and use of our website and services.
          </p>

          <h2 className="policy-h2">2. Intellectual Property Rights</h2>
          <p className="policy-p">
            Unless otherwise indicated, the website is our proprietary property
            and all source code, databases, functionality, software, website
            designs, audio, video, text, photographs, and graphics on the
            website (collectively, the "Content") and the trademarks, service
            marks, and logos contained therein (the "Marks") are owned or
            controlled by us or licensed to us.
          </p>

          <h2 className="policy-h2">3. Services & Deliverables</h2>
          <p className="policy-p">
            All web development, design, and digital services provided by {contactInfo.companyNameShort}
            are subject to a separate project agreement or statement of
            work. Ownership of final deliverables transfers to the client upon
            receipt of full payment. We retain the right to showcase completed
            work in our portfolio unless otherwise agreed in writing.
          </p>

          <h2 className="policy-h2">4. User Representations</h2>
          <p className="policy-p">
            By using the website or engaging our services, you represent and
            warrant that: (1) all information you submit will be true, accurate,
            current, and complete; (2) you will maintain the accuracy of such
            information and promptly update it as necessary; (3) you have the
            legal authority to enter into these terms on behalf of yourself or
            your organization.
          </p>

          <h2 className="policy-h2">5. Prohibited Activities</h2>
          <p className="policy-p">
            You may not access or use the website for any purpose other than
            that for which we make it available. You may not use our services to
            build competing products, engage in unlawful activity, or
            misrepresent your identity or business purpose.
          </p>

          <h2 className="policy-h2">6. Limitation of Liability</h2>
          <p className="policy-p">
            To the maximum extent permitted by applicable law, {contactInfo.companyName}
            shall not be liable for any indirect, incidental, special,
            consequential, or punitive damages resulting from your use of or
            inability to use our services. Our total liability shall not exceed
            the amount paid by you for the specific service giving rise to the
            claim.
          </p>

          <h2 className="policy-h2">7. Governing Law</h2>
          <p className="policy-p">
            These Terms and Conditions and your use of our services are governed
            by and construed in accordance with the laws of the State of Texas,
            without regard to its conflict of law principles. Any disputes shall
            be resolved in the courts of Harris County, Texas.
          </p>

          <h2 className="policy-h2">8. Contact Us</h2>
          <p className="policy-p">
            To resolve a complaint or receive further information, please
            contact us at:
          </p>
          <div
            style={{
              background: "#fff",
              border: "1px solid rgba(10,10,15,0.08)",
              borderRadius: 16,
              padding: "22px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
            }}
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
          padding: "36px 24px",
          textAlign: "center",
          borderTop: "1px solid rgba(10,10,15,0.08)",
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

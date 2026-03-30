"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if the user has already consented
    const hasConsented = localStorage.getItem("cookieConsent");
    if (!hasConsented) {
      // Delay showing the banner slightly for better UX
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "true");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        width: "calc(100% - 48px)",
        maxWidth: 480,
        zIndex: 9999,
        background: "#0A0A0F",
        color: "#FAFAF8",
        padding: "24px",
        borderRadius: "8px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        fontFamily: "'DM Sans', sans-serif",
        border: "1px solid rgba(250,250,248,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, margin: 0 }}>
          We value your privacy
        </h3>
        <button 
          onClick={handleDecline}
          style={{ 
            background: "transparent", 
            border: "none", 
            color: "rgba(250,250,248,0.5)", 
            cursor: "pointer",
            padding: 4
          }}
        >
          <X size={16} />
        </button>
      </div>
      
      <p style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(250,250,248,0.7)", margin: 0 }}>
        We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies as described in our{" "}
        <Link href="/cookies-policy" style={{ color: "#FF6B35", textDecoration: "none" }}>
          Cookie Policy
        </Link>.
      </p>
      
      <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
        <button
          onClick={handleAccept}
          style={{
            flex: 1,
            background: "#FF6B35",
            color: "#FAFAF8",
            border: "none",
            borderRadius: "4px",
            padding: "10px 16px",
            fontFamily: "'Syne', sans-serif",
            fontSize: 12,
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          Accept All
        </button>
        <button
          onClick={handleDecline}
          style={{
            flex: 1,
            background: "transparent",
            color: "rgba(250,250,248,0.7)",
            border: "1px solid rgba(250,250,248,0.2)",
            borderRadius: "4px",
            padding: "10px 16px",
            fontFamily: "'Syne', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s"
          }}
        >
          Reject All
        </button>
      </div>
    </div>
  );
}

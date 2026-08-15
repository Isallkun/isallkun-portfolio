"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      setStatus("success");
      formRef.current.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div style={{ padding: "34px 40px", borderRadius: 30, backgroundColor: "#fff", textAlign: "center" }}>
        <div style={{ padding: "60px 0" }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>✓</div>
          <h3 style={{ fontSize: 24, fontWeight: 500, marginBottom: 8 }}>Message sent!</h3>
          <p style={{ color: "#575756" }}>Thanks for reaching out. I&apos;ll get back to you soon.</p>
          <button onClick={() => setStatus("idle")} style={{ marginTop: 24, ...btnBase, width: "auto", display: "inline-flex" }}>
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          column-gap: 40px;
          row-gap: 16px;
        }
        @media (max-width: 1024px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div style={{ padding: "34px 40px", borderRadius: 30, backgroundColor: "#fff" }}>
        <form ref={formRef} onSubmit={handleSubmit} className="contact-grid">
          {/* Col 1 */}
          <div>
            <label style={labelStyle}>Name:</label>
            <input name="from_name" type="text" placeholder="Your name" required style={inputStyle} />
            <label style={labelStyle}>Website / GitHub:</label>
            <input name="website" type="text" placeholder="github.com/yourname" style={inputStyle} />
            <label style={labelStyle}>Topic:</label>
            <input name="topic" type="text" placeholder="Collaboration / Hiring / Other" style={inputStyle} />
          </div>

          {/* Col 2 */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={labelStyle}>Email:</label>
            <input name="reply_to" type="email" placeholder="your@email.com" required style={inputStyle} />
            <label style={labelStyle}>Tell me about your project or idea:</label>
            <textarea
              name="message"
              placeholder="What are you building?"
              required
              style={{
                flex: 1,
                border: "1px solid #000",
                borderRadius: 11,
                padding: "16px 22px",
                fontSize: 14,
                fontFamily: "'Inconsolata', sans-serif",
                resize: "vertical",
                minHeight: 120,
                marginBottom: 30,
              }}
            />
          </div>

          {/* Col 3 */}
          <div>
            <label style={labelStyle}>Project / Company name:</label>
            <input name="company" type="text" placeholder="Acme Corp" style={inputStyle} />

            {status === "error" && <p style={{ color: "#e53e3e", fontSize: 13, marginBottom: 12 }}>Failed to send. Try again or email me directly at isallkuntestnet@gmail.com</p>}

            <div style={{ marginTop: 16, maxWidth: 240 }}>
              <button
                type="submit"
                disabled={status === "sending"}
                style={{
                  ...btnBase,
                  opacity: status === "sending" ? 0.6 : 1,
                  cursor: status === "sending" ? "not-allowed" : "pointer",
                }}
                onMouseEnter={(e) => {
                  if (status === "sending") return;
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#06d6a0";
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#06d6a0";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#000";
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                }}
              >
                {status === "sending" ? "Sending…" : "Send"}
                {status !== "sending" && <img src="https://cdn.prod.website-files.com/618abe97960ba0fd418b7490/618abe97960ba09f2a8b74b6_arrow_open_black.svg" alt="" />}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

const inputStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  height: 55,
  marginBottom: 30,
  padding: "16px 22px",
  border: "1px solid #000",
  borderRadius: 11,
  letterSpacing: "1.05px",
  fontSize: 14,
  fontFamily: "'Inconsolata', sans-serif",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: 5,
  fontWeight: 400,
};

const btnBase: React.CSSProperties = {
  display: "flex",
  width: "100%",
  padding: "16px 22px",
  justifyContent: "space-between",
  alignItems: "center",
  border: "1px solid #000",
  borderRadius: 11,
  backgroundColor: "transparent",
  color: "#000",
  letterSpacing: "2.5px",
  textTransform: "uppercase",
  fontFamily: "'Inconsolata', sans-serif",
  transition: "all 350ms ease",
};

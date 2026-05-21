import React from "react";

export default function VirtualAssistantCard() {
  const callNumber = "+19384003984";

  return (
    <div
      style={{
        background: "#1e1e1e",
        color: "white",
        padding: "24px",
        borderRadius: "20px",
        marginTop: "40px",
        textAlign: "center",
        boxShadow: "0 0 20px rgba(0,0,0,0.3)"
      }}
    >
      <h2
        style={{
          fontSize: "28px",
          marginBottom: "12px"
        }}
      >
        ✨ AI Salon Assistant
      </h2>

      <p
        style={{
          opacity: 0.8,
          marginBottom: "20px"
        }}
      >
        Talk with our AI assistant for salon services,
        pricing, appointments, beauty consultations
        and bookings.
      </p>

      <a
        href={`tel:${callNumber}`}
        style={{
          background: "#c89b63",
          color: "white",
          padding: "14px 28px",
          borderRadius: "12px",
          textDecoration: "none",
          fontWeight: "bold",
          display: "inline-block",
          marginRight: "12px"
        }}
      >
        📞 Call AI Assistant
      </a>

      <button
  onClick={() => {
    const event = new CustomEvent("open-ai-chat");
    window.dispatchEvent(event);
  }}
  style={{
    border: "1px solid #c89b63",
    color: "#c89b63",
    padding: "14px 28px",
    borderRadius: "12px",
    background: "transparent",
    fontWeight: "bold",
    display: "inline-block",
    cursor: "pointer"
  }}
>
  💬 Message AI
</button>
    </div>
  );
}
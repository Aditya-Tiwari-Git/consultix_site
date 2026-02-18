import { useEffect, useState } from "react";

const cookieKey = "consultix_cookie_accepted";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [showCookie, setShowCookie] = useState(() => !localStorage.getItem(cookieKey));

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 320);
    }

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function acceptCookie() {
    localStorage.setItem(cookieKey, "yes");
    setShowCookie(false);
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open chat"
        className="floating-btn chat-btn"
        onClick={() => setChatOpen((prev) => !prev)}
      >
        <i className="fa-regular fa-comments"></i>
      </button>

      <a
        href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || "YOURNUMBER"}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="floating-btn whatsapp-btn"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>

      <button
        type="button"
        aria-label="Back to top"
        className={`floating-btn top-btn${showTop ? " show" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="fa-solid fa-arrow-up"></i>
      </button>

      <aside className={`chat-panel${chatOpen ? " open" : ""}`}>
        <div className="chat-head">Live Chat Mockup</div>
        <div className="chat-body">
          <p>Hi, welcome to Consultix Technologies.</p>
          <p>Share your requirements and our team will connect shortly.</p>
        </div>
      </aside>

      <div className={`cookie-banner${showCookie ? " show" : ""}`}>
        <p>We use cookies to improve user experience and analytics.</p>
        <button className="btn btn-brand" type="button" onClick={acceptCookie}>
          Accept
        </button>
      </div>
    </>
  );
}

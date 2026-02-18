(function () {
  function getSectionLink(sectionId) {
    const page = document.body.dataset.page;
    return page === "home" ? `#${sectionId}` : `index.html#${sectionId}`;
  }

  function navIsActive(pageName) {
    return document.body.dataset.page === pageName ? "active" : "";
  }

  function injectHeader() {
    const headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    headerEl.innerHTML = `
      <nav class="navbar navbar-expand-lg site-navbar sticky-top" aria-label="Main navigation">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center gap-2" href="index.html">
            <span class="brand-mark">CT</span>
            <span>Consultix <small class="d-block fw-normal text-secondary">Technologies</small></span>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#siteNav" aria-controls="siteNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="siteNav">
            <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li class="nav-item"><a class="nav-link" href="${getSectionLink("home")}">Home</a></li>
              <li class="nav-item"><a class="nav-link" href="${getSectionLink("about")}">About</a></li>
              <li class="nav-item"><a class="nav-link" href="${getSectionLink("services")}">Services</a></li>
              <li class="nav-item"><a class="nav-link" href="${getSectionLink("products")}">Products</a></li>
              <li class="nav-item"><a class="nav-link" href="${getSectionLink("blog")}">Blog</a></li>
              <li class="nav-item"><a class="nav-link ${navIsActive("careers")}" href="career.html">Careers</a></li>
              <li class="nav-item"><a class="nav-link ${navIsActive("contact")}" href="contact.html">Contact</a></li>
              <li class="nav-item">
                <button id="themeToggle" class="btn btn-sm btn-outline-secondary" type="button" aria-label="Toggle dark mode">
                  <i class="fa-solid fa-moon"></i>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    `;
  }

  function injectFooter() {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    footerEl.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <h3 class="h4">Consultix Technologies</h3>
              <p>Smart, scalable IT solutions that improve security, efficiency, and business outcomes.</p>
            </div>
            <div class="col-lg-3">
              <h4 class="h6">Quick Links</h4>
              <ul class="list-unstyled footer-links">
                <li><a href="index.html#services">Services</a></li>
                <li><a href="index.html#products">Products</a></li>
                <li><a href="career.html">Career Page UI</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>
            <div class="col-lg-3">
              <h4 class="h6">Contact</h4>
              <p class="mb-1">consultixtech@gmail.com</p>
              <p class="mb-1">1-800-TECH-HELP</p>
              <p class="mb-0">123 Enterprise Avenue, Your City</p>
            </div>
            <div class="col-lg-2">
              <h4 class="h6">Social</h4>
              <div class="footer-social">
                <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
                <a href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
              </div>
            </div>
          </div>
          <div class="footer-bottom">Copyright &copy; Consultix Technologies</div>
        </div>
      </footer>
    `;
  }

  function injectUtilities() {
    if (!document.querySelector(".whatsapp-btn")) {
      const wa = document.createElement("a");
      const number = (window.ENV && window.ENV.WHATSAPP_NUMBER) || "YOURNUMBER";
      wa.href = `https://wa.me/${number}`;
      wa.target = "_blank";
      wa.rel = "noopener noreferrer";
      wa.className = "floating-btn whatsapp-btn";
      wa.setAttribute("aria-label", "Open WhatsApp chat");
      wa.innerHTML = '<i class="fa-brands fa-whatsapp fa-lg"></i>';
      document.body.appendChild(wa);
    }

    if (!document.getElementById("backToTop")) {
      const topBtn = document.createElement("button");
      topBtn.id = "backToTop";
      topBtn.className = "floating-btn back-to-top";
      topBtn.type = "button";
      topBtn.setAttribute("aria-label", "Back to top");
      topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
      document.body.appendChild(topBtn);
    }

    if (!document.getElementById("chatToggle")) {
      const chatToggle = document.createElement("button");
      chatToggle.id = "chatToggle";
      chatToggle.className = "chat-toggle";
      chatToggle.type = "button";
      chatToggle.setAttribute("aria-label", "Open live chat mockup");
      chatToggle.innerHTML = '<i class="fa-regular fa-comments"></i>';

      const chatWidget = document.createElement("aside");
      chatWidget.id = "chatWidget";
      chatWidget.className = "chat-widget";
      chatWidget.innerHTML = `
        <div class="chat-head">Live Chat Mockup</div>
        <div class="chat-body">
          <div class="chat-msg">Hi, welcome to Consultix Technologies.</div>
          <div class="chat-msg">Share your requirements and our team will connect shortly.</div>
          <a class="btn btn-sm btn-brand mt-2" href="contact.html">Start Conversation</a>
        </div>
      `;

      document.body.appendChild(chatToggle);
      document.body.appendChild(chatWidget);
    }

    if (!document.getElementById("cookieBanner")) {
      const cookie = document.createElement("div");
      cookie.id = "cookieBanner";
      cookie.className = "cookie-banner";
      cookie.innerHTML = `
        <p class="mb-0">We use cookies to improve your browsing experience and analytics.</p>
        <button id="cookieAccept" class="btn btn-sm btn-brand" type="button">Accept</button>
      `;
      document.body.appendChild(cookie);
    }

    if (!document.getElementById("globalToast")) {
      const toast = document.createElement("div");
      toast.id = "globalToast";
      toast.className = "toast-msg";
      document.body.appendChild(toast);
    }
  }

  function initTheme() {
    const themeKey = "consultix_theme";
    const savedTheme = localStorage.getItem(themeKey);
    if (savedTheme === "dark") {
      document.body.classList.add("dark");
    }

    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;

    function refreshIcon() {
      const icon = document.body.classList.contains("dark") ? "sun" : "moon";
      toggle.innerHTML = `<i class="fa-solid fa-${icon}"></i>`;
    }

    toggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem(themeKey, document.body.classList.contains("dark") ? "dark" : "light");
      refreshIcon();
    });

    refreshIcon();
  }

  function initScrollBehavior() {
    const navbar = document.querySelector(".site-navbar");
    const backToTop = document.getElementById("backToTop");

    function updateOnScroll() {
      if (window.scrollY > 10) {
        navbar && navbar.classList.add("scrolled");
      } else {
        navbar && navbar.classList.remove("scrolled");
      }

      if (window.scrollY > 340) {
        backToTop && backToTop.classList.add("show");
      } else {
        backToTop && backToTop.classList.remove("show");
      }
    }

    window.addEventListener("scroll", updateOnScroll);
    updateOnScroll();

    backToTop && backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const target = document.querySelector(targetId);
        if (!target) return;
        event.preventDefault();
        const offset = 78;
        const topPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: topPos, behavior: "smooth" });
      });
    });
  }

  function initCookieBanner() {
    const cookieKey = "consultix_cookie_accepted";
    const banner = document.getElementById("cookieBanner");
    const acceptBtn = document.getElementById("cookieAccept");
    if (!banner || !acceptBtn) return;

    if (!localStorage.getItem(cookieKey)) {
      banner.classList.add("show");
    }

    acceptBtn.addEventListener("click", () => {
      localStorage.setItem(cookieKey, "yes");
      banner.classList.remove("show");
    });
  }

  function initChatMockup() {
    const toggle = document.getElementById("chatToggle");
    const widget = document.getElementById("chatWidget");
    if (!toggle || !widget) return;

    toggle.addEventListener("click", () => {
      widget.classList.toggle("open");
    });
  }

  function showToast(message) {
    const toast = document.getElementById("globalToast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  }

  async function sendFormPayload(payload) {
    const apiUrl = window.ENV && window.ENV.CONTACT_API_URL;
    const apiKey = window.ENV && window.ENV.CONTACT_API_KEY;

    if (!apiUrl) {
      return { ok: true, mode: "local" };
    }

    const headers = {
      "Content-Type": "application/json"
    };

    if (apiKey) {
      headers["x-api-key"] = apiKey;
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    });

    return { ok: response.ok, status: response.status, mode: "api" };
  }

  function initAOSSafe() {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 700,
        once: true,
        easing: "ease-out-cubic"
      });
    }
  }

  function initSharedUI() {
    injectHeader();
    injectFooter();
    injectUtilities();
    initTheme();
    initScrollBehavior();
    initCookieBanner();
    initChatMockup();
    initAOSSafe();
  }

  window.initSharedUI = initSharedUI;
  window.showToast = showToast;
  window.sendFormPayload = sendFormPayload;
})();

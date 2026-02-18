document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.initSharedUI === "function") {
    window.initSharedUI();
  }

  const data = window.siteData || {};

  renderFocusCards(data.focusAreas || []);
  renderServiceGrid("coreServicesGrid", data.coreServices || [], "fa-solid fa-briefcase");
  renderServiceGrid("appSolutionsGrid", data.applicationSolutions || [], "fa-solid fa-layer-group");
  renderServiceGrid("infraSolutionsGrid", data.infrastructureSolutions || [], "fa-solid fa-server");
  renderPackages(data.servicePackages || []);
  renderPartners(data.partners || []);
  renderProducts(data.products || []);
  renderTeam(data.team || []);
  renderCaseStudies(data.caseStudies || []);
  renderTechStack(data.techStack || []);
  renderTestimonials(data.testimonials || []);
  renderBlogs(data.blogs || []);
  renderFaq(data.faqs || []);

  if (typeof AOS !== "undefined") {
    AOS.refreshHard();
  }

  initSwipers();
  initNewsletterForm();
  initHomeContactForm();
  initRequestDemoButtons();
  initHashScroll();
});

function renderFocusCards(items) {
  const container = document.getElementById("focusCards");
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <div class="col-md-6 col-lg-4" data-aos="fade-up">
        <article class="focus-card">
          <div class="icon-chip"><i class="${item.icon}"></i></div>
          <h3 class="h5">${item.title}</h3>
          <p class="mb-0">${item.description}</p>
        </article>
      </div>
    `
    )
    .join("");
}

function renderServiceGrid(containerId, items, iconClass) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <div class="col-md-6 col-xl-4">
        <article class="service-card">
          <div class="icon-chip"><i class="${iconClass}"></i></div>
          <h3 class="h6 mb-2">${item}</h3>
          <p class="service-meta mb-0">Enterprise-ready implementation with strong governance and measurable outcomes.</p>
        </article>
      </div>
    `
    )
    .join("");
}

function renderPackages(items) {
  const container = document.getElementById("packageCards");
  if (!container) return;

  container.innerHTML = items
    .map(
      (pack) => `
      <div class="col-lg-4" data-aos="zoom-in">
        <article class="package-card ${pack.featured ? "featured" : ""}">
          <p class="plan-label">${pack.name}</p>
          <h3 class="h4">${pack.users}</h3>
          <ul>
            ${pack.features.map((feature) => `<li>${feature}</li>`).join("")}
          </ul>
        </article>
      </div>
    `
    )
    .join("");
}

function renderPartners(items) {
  const container = document.getElementById("partnerSliderWrapper");
  if (!container) return;

  const repeated = [...items, ...items];
  container.innerHTML = repeated
    .map(
      (name) => `
      <div class="swiper-slide">
        <div class="partner-logo">${name}</div>
      </div>
    `
    )
    .join("");
}

function renderProducts(items) {
  const container = document.getElementById("productCards");
  if (!container) return;

  container.innerHTML = items
    .map(
      (product) => `
      <div class="col-lg-6" data-aos="fade-up">
        <article class="product-card">
          <div class="video-wrap">
            <iframe src="${product.video}" title="${product.title} demo video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
          </div>
          <h3 class="h5">${product.title}</h3>
          <p>${product.description}</p>
          <button class="btn btn-outline-brand btn-sm request-demo-btn" type="button" data-product="${product.title}">Request Demo</button>
        </article>
      </div>
    `
    )
    .join("");
}

function renderTeam(items) {
  const container = document.getElementById("teamCards");
  if (!container) return;

  container.innerHTML = items
    .map(
      (member) => `
      <div class="col-md-6 col-lg-4 col-xl-3" data-aos="fade-up">
        <article class="team-card text-center">
          <img src="${member.image}" alt="${member.name}" loading="lazy" />
          <h3 class="h5 mb-1">${member.name}</h3>
          <p class="team-role">${member.role}</p>
          <p class="mb-0">${member.bio}</p>
        </article>
      </div>
    `
    )
    .join("");
}

function renderCaseStudies(items) {
  const container = document.getElementById("caseStudyCards");
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <div class="col-lg-4" data-aos="fade-up">
        <article class="case-card">
          <p class="meta mb-2">${item.impact}</p>
          <h3 class="h5">${item.title}</h3>
          <p class="mb-0">${item.description}</p>
        </article>
      </div>
    `
    )
    .join("");
}

function renderTechStack(items) {
  const container = document.getElementById("techStackWrap");
  if (!container) return;

  container.innerHTML = items.map((item) => `<span class="tech-pill">${item}</span>`).join("");
}

function renderTestimonials(items) {
  const container = document.getElementById("testimonialWrapper");
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <div class="swiper-slide">
        <article class="testimonial-card">
          <p class="mb-3">"${item.quote}"</p>
          <h3 class="h6 mb-0">${item.name}</h3>
          <small>${item.designation}</small>
        </article>
      </div>
    `
    )
    .join("");
}

function renderBlogs(items) {
  const container = document.getElementById("blogCards");
  if (!container) return;

  container.innerHTML = items
    .map(
      (item) => `
      <div class="col-lg-4" data-aos="fade-up">
        <article class="blog-card">
          <p class="meta mb-2">${item.category} | ${item.date}</p>
          <h3 class="h5">${item.title}</h3>
          <a href="#" class="btn btn-link px-0">Read more</a>
        </article>
      </div>
    `
    )
    .join("");
}

function renderFaq(items) {
  const container = document.getElementById("faqAccordion");
  if (!container) return;

  container.innerHTML = items
    .map(
      (faq, index) => `
      <div class="accordion-item" data-aos="fade-up">
        <h2 class="accordion-header" id="faqHeading${index}">
          <button class="accordion-button ${index === 0 ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#faqCollapse${index}" aria-expanded="${index === 0 ? "true" : "false"}" aria-controls="faqCollapse${index}">
            ${faq.question}
          </button>
        </h2>
        <div id="faqCollapse${index}" class="accordion-collapse collapse ${index === 0 ? "show" : ""}" aria-labelledby="faqHeading${index}" data-bs-parent="#faqAccordion">
          <div class="accordion-body">${faq.answer}</div>
        </div>
      </div>
    `
    )
    .join("");
}

function initSwipers() {
  if (typeof Swiper === "undefined") return;

  if (document.querySelector(".partners-swiper")) {
    new Swiper(".partners-swiper", {
      slidesPerView: 2,
      spaceBetween: 14,
      loop: true,
      autoplay: {
        delay: 2200,
        disableOnInteraction: false
      },
      breakpoints: {
        768: {
          slidesPerView: 4
        },
        1200: {
          slidesPerView: 6
        }
      }
    });
  }

  if (document.querySelector(".testimonial-swiper")) {
    new Swiper(".testimonial-swiper", {
      slidesPerView: 1,
      spaceBetween: 14,
      loop: true,
      autoplay: {
        delay: 4600,
        disableOnInteraction: false
      },
      pagination: {
        el: ".testimonial-swiper .swiper-pagination",
        clickable: true
      },
      breakpoints: {
        768: {
          slidesPerView: 2
        },
        1200: {
          slidesPerView: 3
        }
      }
    });
  }
}

function initNewsletterForm() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    form.reset();
    window.showToast && window.showToast("Subscribed successfully.");
  });
}

function initHomeContactForm() {
  const form = document.getElementById("homeContactForm");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const payload = {
      source: "home-page",
      createdAt: new Date().toISOString(),
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      company: form.company.value.trim(),
      subject: form.subject.value.trim(),
      message: form.message.value.trim()
    };

    try {
      const result = await window.sendFormPayload(payload);
      if (!result.ok) {
        throw new Error("API request failed");
      }
      form.reset();
      alert(result.mode === "api" ? "Message sent successfully." : "Form submitted. Add CONTACT_API_URL in env.js to send to API.");
    } catch (error) {
      console.error(error);
      alert("Unable to submit right now. Please try again.");
    }
  });
}

function initRequestDemoButtons() {
  document.querySelectorAll(".request-demo-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const product = button.dataset.product || "product";
      window.showToast && window.showToast(`Demo request started for ${product}.`);
      const target = document.getElementById("contact");
      if (target) {
        const topPos = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: topPos, behavior: "smooth" });
      }
    });
  });
}

function initHashScroll() {
  if (!window.location.hash) return;
  const target = document.querySelector(window.location.hash);
  if (!target) return;

  setTimeout(() => {
    const topPos = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top: topPos, behavior: "smooth" });
  }, 250);
}

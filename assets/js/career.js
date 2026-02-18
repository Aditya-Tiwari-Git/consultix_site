document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.initSharedUI === "function") {
    window.initSharedUI();
  }

  renderJobs();
  if (typeof AOS !== "undefined") {
    AOS.refreshHard();
  }
  initCareerForm();
});

function renderJobs() {
  const jobs = (window.siteData && window.siteData.careerOpenings) || [];
  const container = document.getElementById("jobCards");
  if (!container) return;

  container.innerHTML = jobs
    .map(
      (job) => `
      <div class="col-md-6" data-aos="fade-up">
        <article class="job-card">
          <p class="meta mb-2">${job.location} | ${job.type}</p>
          <h3 class="h5">${job.title}</h3>
          <p>${job.summary}</p>
          <p class="mb-0"><strong>Skills:</strong> ${job.skills.join(", ")}</p>
        </article>
      </div>
    `
    )
    .join("");
}

function initCareerForm() {
  const form = document.getElementById("careerForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    form.reset();
    alert("Application submitted. Our hiring team will review and contact you.");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.initSharedUI === "function") {
    window.initSharedUI();
  }

  const form = document.getElementById("contactPageForm");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const payload = {
      source: "contact-page",
      createdAt: new Date().toISOString(),
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      company: form.company.value.trim(),
      phone: form.phone.value.trim(),
      message: form.message.value.trim()
    };

    try {
      const result = await window.sendFormPayload(payload);
      if (!result.ok) {
        throw new Error("API request failed");
      }

      form.reset();
      alert(result.mode === "api" ? "Inquiry submitted successfully." : "Inquiry captured. Add CONTACT_API_URL in env.js for API delivery.");
    } catch (error) {
      console.error(error);
      alert("Submission failed. Please try again in a moment.");
    }
  });
});

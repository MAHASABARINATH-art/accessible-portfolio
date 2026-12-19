// Shared navigation, footer year, and accessible demo contact form.
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      navigation.classList.toggle("is-open", !isExpanded);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }
    });
  }

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const form = document.querySelector("#contact-form");
  if (!form) return;

  const fields = [
    { id: "full-name", errorId: "name-error", message: "Please enter your name." },
    { id: "email", errorId: "email-error", message: "Please enter a valid email address." },
    { id: "subject", errorId: "subject-error", message: "Please enter a subject." },
    { id: "message", errorId: "message-error", message: "Please enter a message." }
  ];
  const status = document.querySelector("#form-status");

  function showFieldError(field, message) {
    const input = document.getElementById(field.id);
    const error = document.getElementById(field.errorId);
    input.setAttribute("aria-invalid", message ? "true" : "false");
    error.textContent = message;
  }

  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    input.addEventListener("input", () => showFieldError(field, ""));
    input.addEventListener("blur", () => {
      let message = "";
      if (!input.value.trim()) message = field.message;
      else if (field.id === "email" && !input.validity.valid) message = field.message;
      showFieldError(field, message);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;

    fields.forEach((field) => {
      const input = document.getElementById(field.id);
      let message = "";
      if (!input.value.trim()) message = field.message;
      else if (field.id === "email" && !input.validity.valid) message = field.message;
      showFieldError(field, message);
      if (message && !firstInvalid) firstInvalid = input;
    });

    status.className = "form-status";
    if (firstInvalid) {
      status.textContent = "Please correct the highlighted fields and try again.";
      status.classList.add("error");
      firstInvalid.focus();
      return;
    }

    status.textContent = "All fields are valid. This demonstration form is not connected to a server, so your message has not been sent.";
    status.classList.add("success");
    status.focus();
  });
});

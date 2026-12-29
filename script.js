document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const orderForm = document.getElementById("orderForm");
  const formStatus = document.getElementById("formStatus");

  if (orderForm && formStatus) {
    orderForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const pickup = document.getElementById("pickup").value.trim();
      const dropoff = document.getElementById("dropoff").value.trim();
      const tripTime = document.getElementById("tripTime").value.trim() || "Якнайшвидше";
      const passengers = document.getElementById("passengers").value.trim() || "1";
      const comment = document.getElementById("comment").value.trim();

      const lines = [
        "Замовлення таксі (Сколе):",
        `Звідки: ${pickup}`,
        `Куди: ${dropoff}`,
        `Час: ${tripTime}`,
        `Пасажирів: ${passengers}`,
      ];
      if (comment) {
        lines.push(`Коментар: ${comment}`);
      }
      const message = lines.join("\n");

      try {
        await navigator.clipboard.writeText(message);
        formStatus.textContent = "Текст заявки скопійовано в буфер обміну. Вставте його у Viber/Telegram або SMS:\n\n" + message;
      } catch {
        formStatus.textContent = "Скопіюйте текст заявки вручну:\n\n" + message;
      }
    });
  }
});

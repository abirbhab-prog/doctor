document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const backToTop = document.getElementById("backToTop");
  const yearNow = document.getElementById("yearNow");

  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

  // Mobile Menu Toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll Effects: Header shadow & Back to Top
  const handleScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", y > 16);
    }
    if (backToTop) {
      backToTop.classList.toggle("visible", y > 480);
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Treatment Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const treatmentCards = document.querySelectorAll(".treatment-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      treatmentCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Booking Modal
  const modal = document.getElementById("bookingModal");
  const modalClose = document.getElementById("modalClose");
  const modalChamber = document.getElementById("modalChamber");
  const openBookingButtons = document.querySelectorAll("[data-open-booking]");

  const openModal = (chamberName) => {
    if (!modal) return;
    if (chamberName && modalChamber) {
      const match = Array.from(modalChamber.options).find((opt) => opt.value === chamberName);
      if (match) modalChamber.value = chamberName;
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = modal.querySelector("input");
    if (firstInput) firstInput.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  openBookingButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (navLinks && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
      }
      openModal(btn.dataset.chamber);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  // Appointment Request Helpers
  const composeMailto = (name, phone, chamber, reason) => {
    const subject = encodeURIComponent(`Appointment Request - ${name}`);
    const body = encodeURIComponent(
      `Hello Dr. Rini Ghosh Pal's Clinic,\n\n` +
      `I would like to request an appointment.\n` +
      `Patient Name: ${name}\n` +
      `Phone Number: ${phone}\n` +
      `Preferred Chamber: ${chamber}\n` +
      (reason ? `Reason for Visit: ${reason}\n` : "") +
      `\nThank you.`
    );
    return `mailto:rinighoshpal2015@gmail.com?subject=${subject}&body=${body}`;
  };

  const quickForm = document.getElementById("quickBookingForm");
  const formFeedback = document.getElementById("formFeedback");

  if (quickForm && formFeedback) {
    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("patientName").value.trim();
      const phone = document.getElementById("patientPhone").value.trim();
      const chamber = document.getElementById("chamberSelect").value;
      const reason = document.getElementById("visitReason").value.trim();

      if (!name || !phone) return;
      window.location.href = composeMailto(name, phone, chamber, reason);
      formFeedback.textContent =
        "Your email draft is ready. For immediate confirmation, please call +91 98041 83943 (Mon–Sat, 9 AM – 4 PM).";
    });
  }

  const modalForm = document.getElementById("modalBookingForm");
  const modalFeedback = document.getElementById("modalFeedback");

  if (modalForm && modalFeedback) {
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("modalName").value.trim();
      const phone = document.getElementById("modalPhone").value.trim();
      const chamber = modalChamber ? modalChamber.value : "";

      if (!name || !phone) return;
      window.location.href = composeMailto(name, phone, chamber, "");
      modalFeedback.textContent =
        "Email draft opened. You can also call +91 98041 83943 directly.";
    });
  }
});

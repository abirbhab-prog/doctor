document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const backToTop = document.getElementById("backToTop");
  const yearNow = document.getElementById("yearNow");

  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

  // English / Bengali (EN / বাংলা) Language Toggle
  const translations = {
    en: {
      nav_about: "About",
      nav_treatments: "Treatments",
      nav_chambers: "Chambers",
      nav_faq: "FAQ",
      nav_contact: "Contact",
      nav_book: "Book Appointment",
      hero_title: "Compassionate Women’s Healthcare Across Every Stage of Life",
      hero_lead:
        "Providing diagnostic, therapeutic, and preventive gynaecological and obstetric care in Kolkata — from adolescent wellness and prenatal care to high-risk pregnancy management, minimally invasive surgery, and menopausal health.",
      hero_book: "Book Chamber Visit",
      hero_whatsapp: "WhatsApp Booking",
      chambers_eyebrow: "Visit in Kolkata",
      chambers_title: "Doctor’s Chambers & Consultation Schedule",
      faq_eyebrow: "Patient Guide",
      faq_title: "Frequently Asked Questions",
    },
    bn: {
      nav_about: "পরিচিতি",
      nav_treatments: "চিকিৎসা",
      nav_chambers: "চেম্বার",
      nav_faq: "প্রশ্নোত্তর",
      nav_contact: "যোগাযোগ",
      nav_book: "অ্যাপয়েন্টমেন্ট নিন",
      hero_title: "জীবনের প্রতিটি ধাপে নারীর যত্নে বিশ্বস্ত ও সহানুভূতিশীল চিকিৎসা",
      hero_lead:
        "কলকাতায় কিশোরী স্বাস্থ্য, গর্ভাবস্থার যত্ন, উচ্চ-ঝুঁকিপূর্ণ গর্ভধারণ, ল্যাপারোস্কোপিক সার্জারি এবং মেনোপজ পরবর্তী চিকিৎসার সম্পূর্ণ গাইনি ও প্রসূতি সেবা।",
      hero_book: "চেম্বার বুক করুন",
      hero_whatsapp: "হোয়াটসঅ্যাপ বুকিং",
      chambers_eyebrow: "কলকাতার চেম্বার",
      chambers_title: "ডাক্তারবাবুর চেম্বার ও সময়সূচী",
      faq_eyebrow: "রোগীদের সহায়িকা",
      faq_title: "সচরাচর জিজ্ঞাসিত প্রশ্ন",
    },
  };

  const langButtons = document.querySelectorAll(".lang-btn");
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      const dict = translations[lang];
      if (!dict) return;

      langButtons.forEach((b) => b.classList.toggle("active", b === btn));
      document.documentElement.lang = lang === "bn" ? "bn" : "en";
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });
    });
  });

  // Lightweight Analytics Hook (compatible with Vercel Analytics / GA4 if added)
  const trackEvent = (name, props = {}) => {
    try {
      if (typeof window.va === "function") {
        window.va("event", { name, data: props });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", name, props);
      }
    } catch (_) {
      // No-op if analytics is blocked or not loaded
    }
  };

  document.querySelectorAll("[data-track]").forEach((el) => {
    el.addEventListener("click", () => {
      trackEvent(el.dataset.track, { label: el.textContent.trim().slice(0, 40) });
    });
  });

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

  // WhatsApp & Email Booking Helpers
  const buildAppointmentMessage = (name, phone, chamber, reason) => {
    return (
      `Hello Dr. Rini Ghosh Pal's Clinic,\n\n` +
      `I would like to request an appointment.\n` +
      `Patient Name: ${name}\n` +
      `Phone Number: ${phone}\n` +
      `Preferred Chamber: ${chamber}\n` +
      (reason ? `Reason for Visit: ${reason}\n` : "") +
      `\nThank you.`
    );
  };

  const submitLeadToServer = async (name, phone, chamber, reason) => {
    try {
      await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, chamber, reason }),
      });
    } catch (_) {
      // Static preview fallback: WhatsApp still opens cleanly
    }
  };

  const openWhatsAppBooking = (name, phone, chamber, reason) => {
    const text = encodeURIComponent(buildAppointmentMessage(name, phone, chamber, reason));
    const url = `https://wa.me/919804183943?text=${text}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const openEmailBooking = (name, phone, chamber, reason) => {
    const subject = encodeURIComponent(`Appointment Request - ${name}`);
    const body = encodeURIComponent(buildAppointmentMessage(name, phone, chamber, reason));
    window.location.href = `mailto:rinighoshpal2015@gmail.com?subject=${subject}&body=${body}`;
  };

  // Inline Quick Booking Form
  const quickForm = document.getElementById("quickBookingForm");
  const quickEmailBtn = document.getElementById("quickEmailBtn");
  const formFeedback = document.getElementById("formFeedback");

  const getQuickFormValues = () => ({
    name: document.getElementById("patientName").value.trim(),
    phone: document.getElementById("patientPhone").value.trim(),
    chamber: document.getElementById("chamberSelect").value,
    reason: document.getElementById("visitReason").value.trim(),
  });

  if (quickForm && formFeedback) {
    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { name, phone, chamber, reason } = getQuickFormValues();
      if (!name || !phone) return;
      submitLeadToServer(name, phone, chamber, reason);
      openWhatsAppBooking(name, phone, chamber, reason);
      trackEvent("whatsapp_booking_submitted", { chamber });
      formFeedback.textContent =
        "Request logged and WhatsApp opened. For immediate confirmation, call +91 98041 83943 (Mon–Sat, 9 AM – 4 PM).";
    });
  }

  if (quickEmailBtn && formFeedback) {
    quickEmailBtn.addEventListener("click", () => {
      const { name, phone, chamber, reason } = getQuickFormValues();
      if (!name || !phone) {
        formFeedback.textContent = "Please enter your name and phone number first.";
        return;
      }
      openEmailBooking(name, phone, chamber, reason);
      formFeedback.textContent = "Email draft opened. You can also call +91 98041 83943 directly.";
    });
  }

  // Modal Booking Form
  const modalForm = document.getElementById("modalBookingForm");
  const modalEmailBtn = document.getElementById("modalEmailBtn");
  const modalFeedback = document.getElementById("modalFeedback");

  const getModalFormValues = () => ({
    name: document.getElementById("modalName").value.trim(),
    phone: document.getElementById("modalPhone").value.trim(),
    chamber: modalChamber ? modalChamber.value : "",
  });

  if (modalForm && modalFeedback) {
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { name, phone, chamber } = getModalFormValues();
      if (!name || !phone) return;
      submitLeadToServer(name, phone, chamber, "");
      openWhatsAppBooking(name, phone, chamber, "");
      trackEvent("modal_whatsapp_submitted", { chamber });
      modalFeedback.textContent =
        "Request logged and WhatsApp opened. You can also call +91 98041 83943 directly.";
    });
  }

  if (modalEmailBtn && modalFeedback) {
    modalEmailBtn.addEventListener("click", () => {
      const { name, phone, chamber } = getModalFormValues();
      if (!name || !phone) {
        modalFeedback.textContent = "Please enter your name and phone number first.";
        return;
      }
      openEmailBooking(name, phone, chamber, "");
      modalFeedback.textContent = "Email draft opened. You can also call +91 98041 83943 directly.";
    });
  }
});

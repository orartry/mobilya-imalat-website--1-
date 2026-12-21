document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  const yearSpan = document.getElementById("year");

  // Güncel yıl
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Kaydırma sonrası üst menü görünümü
  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", onScroll);
  onScroll();

  // Mobil menü aç/kapat
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // Kategori filtreleme
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      productCards.forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Ürün detay modalı
  const modal = document.getElementById("product-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalMaterial = document.getElementById("modal-material");
  const modalDimensions = document.getElementById("modal-dimensions");
  const modalLeadtime = document.getElementById("modal-leadtime");
  const modalQuoteBtn = document.getElementById("modal-quote-btn");
  const messageInput = document.getElementById("message");

  let selectedProductTitle = "";

  const openModal = (card) => {
    selectedProductTitle = card.dataset.title;
    modalImg.src = card.dataset.img;
    modalImg.alt = card.dataset.title;
    modalCategory.textContent = card.dataset.categoryLabel;
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;
    modalMaterial.textContent = card.dataset.material;
    modalDimensions.textContent = card.dataset.dimensions;
    modalLeadtime.textContent = card.dataset.leadtime;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  productCards.forEach((card) => {
    const btn = card.querySelector(".open-modal-btn");
    if (btn) {
      btn.addEventListener("click", () => openModal(card));
    }
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  modalQuoteBtn.addEventListener("click", () => {
    closeModal();
    if (messageInput && selectedProductTitle) {
      messageInput.value = `Merhaba, "${selectedProductTitle}" ürünü için özel ölçü / toptan fiyat teklifi almak istiyorum.`;
    }
    document.getElementById("iletisim").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("name").focus(), 500);
  });

  // Teklif formu gönderimi (Demo / Front-end)
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !message) {
      formStatus.style.color = "#b42318";
      formStatus.textContent = "Lütfen zorunlu alanları doldurunuz.";
      return;
    }

    formStatus.style.color = "#1f6f43";
    formStatus.textContent = `Teşekkürler ${name}! Talebiniz alındı (Demo modunda çalışıyor; gerçek e-posta gönderimi için Formspree veya Google Apps Script bağlayabilirsiniz).`;
    form.reset();
  });
});

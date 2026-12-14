document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(
    document.querySelectorAll(".kartu-peristiwa, .kartu-tokoh")
  );

  cards.forEach((card, index) => {
    const heading = card.querySelector("h3");
    const paragraphs = Array.from(card.querySelectorAll("p")).filter(
      (p) =>
        !p.classList.contains("gelar") &&
        !p.classList.contains("lokasi-tempat") &&
        !p.classList.contains("baca-selengkapnya")
    );

    if (!heading || paragraphs.length === 0) return;

    const mainParagraph = paragraphs[paragraphs.length - 1];
    const extraParagraphs = paragraphs.slice(0, -1);

    // Pisahkan kalimat pertama (ringkasan singkat) dengan sisanya (isi lengkap)
    const fullText = mainParagraph.textContent.trim();
    const sentenceMatch = fullText.match(/^.*?[.!?](?:\s|$)/);
    const shortText = sentenceMatch ? sentenceMatch[0].trim() : fullText;
    const restText = sentenceMatch
      ? fullText.slice(sentenceMatch[0].length).trim()
      : "";

    mainParagraph.textContent = "";

    const ringkasanSpan = document.createElement("span");
    ringkasanSpan.className = "ringkasan-singkat";
    ringkasanSpan.textContent = shortText;

    const lanjutanSpan = document.createElement("span");
    const panelId = `isi-lengkap-${index}`;
    lanjutanSpan.id = panelId;
    lanjutanSpan.className = "konten-accordion";
    lanjutanSpan.textContent = restText ? ` ${restText}` : "";

    mainParagraph.appendChild(ringkasanSpan);
    if (restText) {
      mainParagraph.appendChild(lanjutanSpan);
    }

    // Jika ada paragraf tambahan di kartu tokoh, ikut sembunyikan sampai terbuka
    extraParagraphs.forEach((p, extraIdx) => {
      p.classList.add("konten-accordion");
      if (!p.id) {
        p.id = `${panelId}-extra-${extraIdx}`;
      }
    });

    // Tombol "baca selengkapnya" / "tutup"
    let toggleBtn =
      card.querySelector(".baca-selengkapnya, .tombol-baca") ||
      document.createElement("button");

    if (!toggleBtn.parentElement) {
      toggleBtn.type = "button";
      toggleBtn.className = "baca-selengkapnya";
      toggleBtn.textContent = "baca selengkapnya";
      mainParagraph.insertAdjacentElement("afterend", toggleBtn);
    }

    heading.classList.add("judul-accordion");
    heading.setAttribute("role", "button");
    heading.setAttribute("tabindex", "0");
    heading.setAttribute("aria-controls", panelId);
    heading.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-controls", panelId);
    toggleBtn.setAttribute("aria-expanded", "false");

    card.classList.remove("terbuka");

    function toggleAccordion() {
      const isOpen = card.classList.toggle("terbuka");
      heading.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.textContent = isOpen ? "tutup" : "baca selengkapnya";
    }

    heading.addEventListener("click", toggleAccordion);
    heading.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleAccordion();
      }
    });
    toggleBtn.addEventListener("click", toggleAccordion);
  });
});
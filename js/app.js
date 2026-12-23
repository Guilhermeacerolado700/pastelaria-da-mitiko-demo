// Header ganha superfície ao rolar
const topbar = document.querySelector(".topbar");
const onScroll = () => topbar.classList.toggle("scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Aba ativa conforme a rolagem
const tabs = [...document.querySelectorAll(".tab")];
const sections = [...document.querySelectorAll("main section[id]")];

function setActive(id) {
  tabs.forEach((t) => {
    const href = t.getAttribute("href") || "";
    t.classList.toggle("active", href === "#" + id);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) setActive(e.target.id);
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => observer.observe(s));

// Revelação suave das seções
const revealTargets = [...document.querySelectorAll(".sec > *"), ...document.querySelectorAll(".grupo, .item")];
revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { rootMargin: "0px 0px -10% 0px" }
);
revealTargets.forEach((el) => revealObserver.observe(el));

// Lightbox da galeria
const lb = document.querySelector(".lightbox");
const lbImg = lb.querySelector("img");
const lbClose = lb.querySelector(".lb-close");

document.querySelectorAll(".mosaico img").forEach((img) => {
  img.addEventListener("click", () => {
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lb.hidden = false;
  });
});

function closeLb() {
  lb.hidden = true;
  lbImg.src = "";
}
lbClose.addEventListener("click", closeLb);
lb.addEventListener("click", (e) => {
  if (e.target === lb) closeLb();
});

// Modal de produto
const modal = document.querySelector(".modal");
const mNome = modal.querySelector(".modal-nome");
const mDetalhe = modal.querySelector(".modal-detalhe");
const mPreco = modal.querySelector(".modal-preco");
const mClose = modal.querySelector(".modal-close");

document.querySelectorAll(".item").forEach((item) => {
  item.addEventListener("click", () => {
    mNome.innerText = item.querySelector(".nome")?.innerText || "";
    mDetalhe.innerText = item.dataset.detalhe || item.querySelector(".desc")?.innerText || "";
    mPreco.innerText = item.querySelector(".preco")?.innerText || "";
    modal.hidden = false;
  });
});

function closeModal() {
  modal.hidden = true;
}
mClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!modal.hidden) closeModal();
  if (!lb.hidden) closeLb();
});

// Seletor de tema (só na prévia)
const themeSel = document.getElementById("theme");
if (themeSel) {
  const applyTheme = (t) => {
    document.body.className = "theme-" + t;
  };
  const saved = localStorage.getItem("mitiko-theme") || "1";
  themeSel.value = saved;
  applyTheme(saved);
  themeSel.addEventListener("change", () => {
    applyTheme(themeSel.value);
    localStorage.setItem("mitiko-theme", themeSel.value);
  });
}


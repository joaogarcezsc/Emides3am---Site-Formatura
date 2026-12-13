// Fotos, mosaico (masonry) e visualizador ampliado.
// Vídeos só começam a carregar quando estão perto da tela.
const perto = new IntersectionObserver(
  (itens) =>
    itens.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.src = target.dataset.src;
      perto.unobserve(target);
    }),
  { rootMargin: "300px" },
);

function criarFoto(f, alt, aoAbrir, proporcao) {
  const b = document.createElement(aoAbrir ? "button" : "div");
  b.className = "foto";
  b.style.aspectRatio = proporcao || `${f.w || 4}/${f.h || 3}`;
  const m = document.createElement(f.video ? "video" : "img");
  const pronta = () => {
    m.classList.add("ok");
    b.classList.add("pronta");
  };
  m.onerror = () => b.classList.add("pronta", "erro");
  if (f.video) {
    m.muted = true;
    m.playsInline = true;
    m.preload = "metadata";
    m.onloadedmetadata = pronta;
    m.dataset.src = f.src + "#t=0.1";
    perto.observe(m);
  } else {
    m.loading = "lazy";
    m.decoding = "async";
    m.alt = alt;
    m.onload = pronta;
    m.src = f.mini || f.src;
  }
  b.append(m);
  if (aoAbrir) {
    b.onclick = aoAbrir;
    b.setAttribute(
      "aria-label",
      (f.video ? "Abrir vídeo: " : "Ampliar: ") + alt,
    );
  }
  return b;
}

let redesenhar = null;
function mosaico(alvo, fotos, titulo) {
  let total = 0;
  redesenhar = () => {
    const n = innerWidth < 600 ? 2 : innerWidth < 1000 ? 3 : 4;
    if (n === total) return;
    total = n;
    const colunas = Array.from({ length: n }, () =>
      Object.assign(document.createElement("div"), { className: "coluna" }),
    );
    const alturas = Array(n).fill(0);
    fotos.forEach((f, i) => {
      const c = alturas.indexOf(Math.min(...alturas)); // coluna mais baixa: mantém a ordem de leitura
      colunas[c].append(
        criarFoto(f, `${titulo}, ${i + 1}`, () => Lightbox.abrir(fotos, i)),
      );
      alturas[c] += (f.h || 3) / (f.w || 4);
    });
    alvo.replaceChildren(...colunas);
  };
  redesenhar();
}
addEventListener("resize", () => redesenhar && redesenhar());

const Lightbox = (() => {
  const d = document.getElementById("lb"),
    fig = d.querySelector("figure");
  let lista = [],
    i = 0,
    x = null;
  function mostrar(n) {
    i = (n + lista.length) % lista.length;
    const f = lista[i],
      m = document.createElement(f.video ? "video" : "img");
    if (f.video) {
      m.controls = true;
      m.playsInline = true;
    } else m.alt = `Foto ${i + 1}`;
    m.onerror = () =>
      fig.replaceChildren("Não foi possível carregar este arquivo.");
    m.src = f.src;
    fig.replaceChildren(m);
    d.querySelector("p").textContent = `${i + 1} de ${lista.length}`;
    d.querySelectorAll(".ant,.prox").forEach(
      (b) => (b.hidden = lista.length < 2),
    );
  }
  d.querySelector(".fechar").onclick = () => d.close();
  d.querySelector(".ant").onclick = () => mostrar(i - 1);
  d.querySelector(".prox").onclick = () => mostrar(i + 1);
  d.addEventListener("close", () => {
    fig.replaceChildren();
    document.body.style.overflow = "";
  });
  d.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mostrar(i - 1);
    if (e.key === "ArrowRight") mostrar(i + 1);
  });
  fig.addEventListener("pointerdown", (e) => (x = e.clientX));
  fig.addEventListener("pointerup", (e) => {
    if (x !== null && Math.abs(e.clientX - x) > 50)
      mostrar(i + (e.clientX < x ? 1 : -1));
    x = null;
  });
  return {
    abrir(fotos, n) {
      lista = fotos;
      d.showModal();
      document.body.style.overflow = "hidden";
      mostrar(n);
    },
    fechar: () => d.open && d.close(),
  };
})();

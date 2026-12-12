// Navegação por hash (#secao/subsecao), telas, introdução e céu.
const app = document.getElementById('app');
const el = (tag, cls = '', texto) => { const e = document.createElement(tag); e.className = cls; if (texto) e.textContent = texto; return e; };
const link = (href, texto, cls = 'botao') => Object.assign(el('a', cls, texto), { href });
const S = DADOS.secoes;

document.getElementById('menu').append(...S.map(s => { const li = el('li'); li.append(link('#' + s.id, s.menu, '')); return li; }));

function registros(fotos, titulo) {
  const par = el('div', 'par');
  fotos.forEach((f, i) => { const r = el('div', 'registro'); r.append(criarFoto(f, `${titulo}, ${i + 1}`, () => Lightbox.abrir(fotos, i))); par.append(r); });
  return par;
}

const telas = {
  home(t, s) {
    t.classList.add('centro');
    t.append(el('h1', '', 'EMIDES3AM'), el('p', 'ficha', DADOS.curso), el('p', '', 'SENAI, Aracaju, Sergipe. Formação de 2024 a 2026.'), el('p', 'ficha', s.texto), registros(s.fotos, 'Turma'));
    const sec = el('section'), ul = el('ol', 'nomes');
    ul.append(...DADOS.integrantes.map(n => el('li', '', n)));
    sec.append(el('h2', '', 'Quem fez essa história'), ul);
    t.append(sec);
  },
  inicio(t, s) {
    t.classList.add('centro');
    t.append(el('h2', '', s.titulo), ...s.texto.split('\n').map(p => el('p', 'ficha', p)), registros(s.fotos, s.titulo));
  },
  ano(t, s, sub) {
    t.classList.add('ano' + s.numero);
    const atual = s.subs.find(x => x.id === sub);
    if (!atual) {
      const g = el('div', 'cards');
      g.append(...s.subs.map(x => {
        const a = link(`#${s.id}/${x.id}`, '', 'card'), capa = x.fotos.find(f => !f.video);
        if (capa) a.append(criarFoto(capa, x.titulo, null, '4/3'));
        a.append(el('h3', '', x.titulo), el('small', '', x.fotos.length + (x.fotos.length === 1 ? ' registro' : ' registros')));
        return a;
      }));
      t.append(el('div', 'ano-num', s.numero + 'º'), el('h2', '', s.titulo), el('p', '', s.texto), g);
      return;
    }
    const abas = el('div', 'abas'), m = el('div', 'masonry');
    abas.append(link('#' + s.id, '‹ ' + s.menu), ...s.subs.map(x => { const a = link(`#${s.id}/${x.id}`, x.titulo); if (x === atual) a.setAttribute('aria-current', 'page'); return a; }));
    t.append(abas, el('h2', '', atual.titulo), el('p', 'ficha', atual.descricao || ''), m);
    mosaico(m, atual.fotos, atual.titulo);
  },
  final(t, s) {
    t.classList.add('centro');
    const par = registros(s.fotos, 'Encerramento'), vaga = el('div', 'reservado');
    if (s.fotoFormatura) { const r = el('div', 'registro'); r.append(criarFoto(s.fotoFormatura, 'Formatura', () => Lightbox.abrir([s.fotoFormatura], 0))); par.append(r); }
    else { vaga.append(el('b', '', 'A próxima lembrança'), el('p', '', 'Este lugar está guardado para a foto oficial da nossa formatura.')); par.append(vaga); }
    t.append(el('h2', '', s.titulo), el('p', 'frase', s.texto), par);
  }
};

function abrir() {
  const [id, sub] = location.hash.slice(1).split('/');
  const n = Math.max(0, S.findIndex(s => s.id === id)), s = S[n];
  Lightbox.fechar();
  redesenhar = null;
  const t = el('div', 'tela');
  telas[s.tipo](t, s, sub);
  const passos = el('div', 'passos');
  passos.append(n ? link('#' + S[n - 1].id, '‹ ' + S[n - 1].menu) : el('span'), n < S.length - 1 ? link('#' + S[n + 1].id, S[n + 1].menu + ' ›') : link('#home', 'Recomeçar'));
  t.append(passos);
  app.replaceChildren(t);
  document.querySelectorAll('#menu a').forEach((a, i) => { a.classList.toggle('feito', i < n); i === n ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.getElementById('trilho').style.width = n / (S.length - 1) * 83.33 + '%';
  scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', () => { abrir(); app.focus({ preventScroll: true }); });
abrir();

const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const intro = document.getElementById('intro');
const encerrar = () => intro.classList.add('fim');
document.getElementById('pular').onclick = encerrar;
setTimeout(encerrar, calmo ? 0 : 3200);

const topo = document.getElementById('topo');
topo.onclick = () => scrollTo({ top: 0 });
addEventListener('scroll', () => topo.hidden = scrollY < 500, { passive: true });

const ceu = document.getElementById('ceu'), c = ceu.getContext('2d');
const estrelas = Array.from({ length: innerWidth < 700 ? 50 : 120 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() + .2 }));
function desenhar() {
  const w = ceu.width = innerWidth, h = ceu.height = innerHeight;
  for (const e of estrelas) {
    if (!calmo) e.y = (e.y + e.z * .00012) % 1;
    c.fillStyle = e.z > 1 ? '#45e0ff' : '#eaf2ff';
    c.globalAlpha = e.z * .6;
    c.beginPath();
    c.arc(e.x * w, ((e.y * h - scrollY * e.z * .05) % h + h) % h, e.z * 1.3, 0, 7);
    c.fill();
  }
  if (!calmo) requestAnimationFrame(desenhar);
}
desenhar();
addEventListener('resize', () => calmo && desenhar());

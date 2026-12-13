# EMIDES3AM -— Nossa História

**Rodar:** abra `index.html` no navegador (ou `python -m http.server` nesta pasta).

**Adicionar foto:** copie para `assets/images/<secao>/<subsecao>/` e, em `js/data.js`, inclua na lista `fotos`:
`{ "src": "assets/images/ano1/curso/nova.jpg", "w": 1600, "h": 1200 }`
`w` e `h` são a largura e a altura; `mini` (versão leve) é opcional. Vídeos levam `"video": true`.

**Foto da formatura:** em `js/data.js`, troque `"fotoFormatura": null` por `{ "src": "assets/images/final/formatura.jpg", "w": 1600, "h": 1200 }`.

**Nova subseção:** dentro do ano, adicione em `subs`: `{ "id": "gincana", "titulo": "Gincana", "descricao": "", "fotos": [] }`.

**Nomes e textos:** campos `integrantes`, `titulo`, `texto` e `descricao` em `js/data.js`.

**GitHub Pages:** crie um repositório, envie o conteúdo desta pasta (com `index.html` na raiz) e ative em Settings → Pages → Deploy from a branch → `main` / root. Para atualizar, envie os arquivos alterados. Respeite maiúsculas e minúsculas nos caminhos.

Pelo site do GitHub o envio é limitado a 100 arquivos por vez: envie em partes ou use GitHub Desktop.

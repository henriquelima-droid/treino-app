# Código-fonte editável do Grow Up

O `www/index.html` é gerado a partir destes arquivos:

- `pre.html` — HTML, CSS base e bibliotecas antes do script principal
- `main.js` — script principal (IIFE)
- `add.js` — módulos novos, inseridos no fim do script principal
- `add.css` — estilos novos
- `post.html` — fechamento do HTML
- `webhead.html` — trecho extra do `<head>` só na versão web (manifest e service worker)

Montagem: `pre.html` (sem o `<script>` final) + `<style>add.css</style>` + `<script>` + `main.js` com `add.js` antes do `})();` final + `post.html`.

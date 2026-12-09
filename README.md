# bioLinksV2

Página de links da bio (Vite + TypeScript).

## Desenvolvimento

```bash
npm install
npm run dev
```

## Publicação no GitHub Pages

O workflow em `.github/workflows/deploy.yml` faz o build e publica o conteúdo de `dist` na branch `gh-pages`.

No repositório, configure uma vez:

1. **Settings** → **Pages**
2. **Build and deployment** → **Source**: `Deploy from a branch`
3. **Branch**: `gh-pages` → pasta `/ (root)` → **Save**

URL do site: [https://eryktavares.github.io/bioLinksV2/](https://eryktavares.github.io/bioLinksV2/)

Se a página ficar em branco, a origem ainda está apontando para `main` (arquivos-fonte com `.ts`, que o navegador não executa). Use a branch `gh-pages` após o workflow concluir.
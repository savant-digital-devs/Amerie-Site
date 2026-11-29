# Arquivos de marca da Amerie

O site procura estes arquivos (caminhos definidos em `src/data/content.ts` → `BRAND_ASSETS`).
Enquanto algum não existir, o componente usa o fallback e nada quebra.

| Arquivo | Onde aparece | Formato |
| --- | --- | --- |
| `amerie-logo.svg` | Navbar e footer | SVG, **versão clara/negativa** (fundo escuro), fundo transparente, ~32–36px de altura |
| `amerie-cursor.svg` | Cursor customizado (desktop) | SVG quadrado, fundo transparente, legível em ~28px |

Se o arquivo vier em PNG, salve com o mesmo nome base e ajuste a extensão em `BRAND_ASSETS`.

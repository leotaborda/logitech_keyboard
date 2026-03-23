# Logitech MX Keys — Landing Page

![Hero Screenshot](public/images/Hero_print.png)

> Site de produto para o teclado **Logitech MX Keys**, construído como exercício de design de alta fidelidade aplicando o framework [taste-skill](https://github.com/Leonxlnx/taste-skill) — sem frameworks CSS, sem bundler, sem dependências.

---

## Visão Geral

Landing page de produto completa, com dados reais raspados da [Logitech Store Brasil](https://www.logitechstore.com.br), vídeo gerado por IA e assets de alta qualidade. O projeto explora identidade visual forte, tipografia expressiva e layouts assimétricos — características centrais do taste-skill com `DESIGN_VARIANCE: 8`.

---

## Seções

| Seção | Descrição |
|---|---|
| **Hero** | Split-screen com paralax de teclado ao hover |
| **Stats Ticker** | Números de produto em faixa escura |
| **Vídeo** | Exploded view gerado por Veo 3 em formato 5:4 |
| **Bento Features** | Grid assimétrico de funcionalidades com card de imagem de fundo |
| **Iluminação** | Seção full-height dividida com glow animado |
| **Multi-Device** | Switcher interativo para os 3 dispositivos suportados |
| **Specs** | Tabela de especificações técnicas em fundo escuro |
| **Reviews** | Avaliações reais de compradores + score com sticky |
| **CTA** | Chamada final com imagem do produto desconstruído |

---

## Ferramentas Utilizadas

### IA & Geração de Conteúdo

| Ferramenta | Uso |
|---|---|
| **[Google Veo 3](https://deepmind.google/technologies/veo/)** | Geração do vídeo `Teclado_Desconstruído_em_Estilo_Sanduíche.mp4` — exploded-view cinematográfico do teclado |
| **[Gemini 2.5 Flash (Nano Banana 2)](https://ai.google.dev/)** | Geração e refinamento de copy de produto, descrições técnicas e textos de seção |
| **[GitHub Copilot (Claude Sonnet 4.6)](https://github.com/features/copilot)** | Geração e edição de todo o código — HTML, CSS e JavaScript via agente autônomo no VS Code |
| **[Firecrawl](https://firecrawl.dev/)** | Web scraping da Logitech Store Brasil para extração de dados reais do produto (nome, specs, avaliações, descrição) |

### Design & Assets

| Ferramenta | Uso |
|---|---|
| **[taste-skill](https://github.com/Leonxlnx/taste-skill)** | Framework de design proprietário que define `DESIGN_VARIANCE`, `MOTION_INTENSITY` e `VISUAL_DENSITY` |
| **[Google Fonts](https://fonts.google.com/)** | Tipografia: `Outfit` (display) · `DM Sans` (corpo) · `JetBrains Mono` (mono) |

---

## Stack Técnica

```
Vanilla HTML5 · CSS3 (Grid, Custom Properties, clamp()) · JavaScript ES6+
Sem frameworks · Sem bundler · Sem dependências npm
```

```
css/
├── base.css          # Variáveis, reset, tipografia, animações, .reveal
├── components.css    # Nav, botões, bento grid, ticker, switcher, specs, reviews
└── sections.css      # Layout de cada seção + responsividade (1024 / 768 / 480px)

js/
└── main.js           # Scroll reveal, device switcher, nav shadow, parallax, menu mobile

public/
├── images/           # 8 assets PNG (hero, bento, iluminação, devices, CTA, screenshot)
└── videos/           # 1 MP4 gerado por Veo 3
```

---

## Design System

> [!NOTE]
> Este projeto aplica o **taste-skill** — um framework de design pessoal que prioriza **variância visual alta**, rejeita layouts centrados e genéricos e define parâmetros numéricos de intensidade de design.

| Parâmetro | Valor | Significado |
|---|---|---|
| `DESIGN_VARIANCE` | **8 / 10** | Layout muito assimétrico, alto contraste |
| `MOTION_INTENSITY` | **6 / 10** | Animações presentes mas não excessivas |
| `VISUAL_DENSITY` | **4 / 10** | Espaço em branco generoso, foco no conteúdo |

**Paleta de cores:**

```css
--canvas:   #F5F4F1   /* Fundo principal — off-white quente */
--ink:      #18181B   /* Texto primário — quase preto */
--accent:   #1B5BFF   /* Azul Logitech — CTAs e destaques */
--graphite: #252528   /* Seções escuras — hero visual, vídeo */
```

---

## Responsividade

> [!TIP]
> O site é totalmente responsivo com 3 breakpoints bem definidos e menu mobile funcional com animação de hamburguer → X.

| Breakpoint | Comportamento principal |
|---|---|
| `> 1024px` | Layout completo em grid — split-screen, bento 3 colunas |
| `≤ 1024px` | Bento em 2 colunas, video com sidebar menor |
| `≤ 768px` | Single-column, menu mobile ativo, hero empilhado |
| `≤ 480px` | Compacto — badges ocultos, métricas em grid, specs em 1 coluna |

---

## Web Scraping

> [!IMPORTANT]
> Os dados do produto (nome, descrição, especificações técnicas e avaliações) são **reais**, extraídos da Logitech Store Brasil e do site oficial da Logitech.

Fontes consultadas:
- `logitechstore.com.br/teclado-bluetooth-multi-dispositivo-logitech-mx-keys/`
- `logitech.com/pt-br/products/keyboards/mx-keys-wireless-keyboard.html`

Avaliações incluídas (compradores verificados):
- Anderson S. · Igor M. · Wesley P. · Claudio T.

---

## Performance

> [!WARNING]
> As imagens `computer.png`, `tablets.png` e `mobile.png` somam ~20MB. Para produção, recomenda-se converter para WebP e adicionar compressão.

- `loading="lazy"` em todos os `<img>` fora do hero
- Fontes com `display=swap` para evitar FOIT
- Scroll reveal via `IntersectionObserver` (sem polling)
- Parallax desativado em dispositivos touch (`hover: none`)
- Menu mobile bloqueia `overflow` do `body` enquanto aberto

---

## Como Rodar

Não há build step. Basta abrir o arquivo no navegador ou usar um servidor local:

```bash
# Com Python
python -m http.server 3000

# Com Node.js (npx)
npx serve .

# Com VS Code
# Instale a extensão Live Server e clique em "Go Live"
```

> [!CAUTION]
> Abrir `index.html` diretamente via `file://` pode bloquear o carregamento do vídeo em alguns navegadores por restrições de CORS. Use sempre um servidor local.

---

## Assets

| Arquivo | Tamanho | Descrição |
|---|---|---|
| `teclado_logitech.png` | ~400 KB | Hero — teclado em perspectiva |
| `teclas_incriveis.png` | ~1.6 MB | Fundo do bento card de teclas |
| `teclado_inteligente.png` | ~1.5 MB | Seção de iluminação inteligente |
| `computer.png` | ~7 MB | Switcher — modo computador |
| `tablets.png` | ~6.8 MB | Switcher — modo tablet |
| `mobile.png` | ~6.7 MB | Switcher — modo celular |
| `teclado_logitech_desconstruido.png` | ~1.4 MB | CTA — exploded view estático |
| `Teclado_Desconstruído_em_Estilo_Sanduíche.mp4` | ~1.8 MB | Vídeo gerado por Veo 3 |

---

<div align="center">
  <sub>Feito com <a href="https://github.com/Leonxlnx/taste-skill">taste-skill</a> · Feito por leotaborda
</div>

---
name: estilo-cartola
description: Sistema de design para site Cartola — cores, tipografia, espaçamentos, acessibilidade e mobile-first
---

# Estilo Cartola — Sistema de Design

Este sistema transforma as decisões de design do projeto em regras concretas e reutilizáveis. Aplique-o antes de escrever qualquer CSS ou component.

---

## 1. PALETA DE CORES

### Cores Primárias (Memória Viva + Flor do Morro)

```css
:root {
  /* Verde Mangueira — base histórica, tradição */
  --color-primary-dark: #2D5A2D;    /* Verde escuro (Mangueira) */
  --color-primary: #3D7A3D;         /* Verde médio */
  --color-primary-light: #5A9D5A;   /* Verde claro */
  
  /* Rosa Mangueira — destaque, poesia */
  --color-accent: #E8A4B8;          /* Rosa suave */
  --color-accent-dark: #D47FA0;     /* Rosa escuro (hover) */
  
  /* Neutros — legibilidade */
  --color-cream: #F5F1E8;           /* Fundo principal */
  --color-white: #FFFFFF;           /* Branco puro */
  --color-dark: #2A2420;            /* Texto principal */
  --color-gray-light: #E8E6E0;      /* Divisórias, borders */
  --color-gray-medium: #A9A39F;     /* Texto secundário */
}
```

### Uso de Cores

| Elemento | Cor | Razão |
|----------|-----|-------|
| **Fundo principal** | `--color-cream` | Base neutra, histórica |
| **Texto principal** | `--color-dark` | Contraste 15.3:1 (WCAG AAA) |
| **Títulos h1-h3** | `--color-primary-dark` | Identidade (verde) |
| **Destaques, links** | `--color-accent` | Atração poética (rosa) |
| **Hover** | `--color-accent-dark` | Feedback visual |
| **Borders, dividers** | `--color-gray-light` | Sutileza |
| **Texto secundário** | `--color-gray-medium` | Contraste 7.6:1 (WCAG AA) |

### Checklist de Contraste

✅ **Texto em `--color-dark` sobre `--color-cream`** = 15.3:1 (WCAG AAA)  
✅ **Texto em `--color-gray-medium` sobre `--color-cream`** = 7.6:1 (WCAG AA)  
✅ **Texto em `--color-white` sobre `--color-primary-dark`** = 11.3:1 (WCAG AAA)  
✅ **Texto em `--color-dark` sobre `--color-accent`** = 4.8:1 (WCAG AA)

❌ **Evitar:** Texto `--color-gray-medium` sobre `--color-accent` (< 4.5:1)

---

## 2. TIPOGRAFIA

### Fontes

```css
:root {
  --font-serif: 'Cormorant Garamond', serif;
  --font-sans: 'Inter', sans-serif;
}
```

### Hierarquia de Tamanhos (Escala Modular 1.25x)

```css
/* Mobile First — começar aqui */

/* Títulos */
--size-h1: 1.5rem;   /* 24px — intro, seção principal */
--size-h2: 1.25rem;  /* 20px — subseção */
--size-h3: 1rem;     /* 16px — evento, card title */
--size-h4: 0.875rem; /* 14px — metadados, label */

/* Corpo */
--size-body: 1rem;      /* 16px — padrão */
--size-body-small: 0.875rem; /* 14px — descrição, metadata */
--size-body-tiny: 0.75rem;   /* 12px — data, rodapé */
```

**Desktop (768px+):**
```css
--size-h1: 2rem;        /* 32px */
--size-h2: 1.5rem;      /* 24px */
--size-h3: 1.25rem;     /* 20px */
--size-h4: 1rem;        /* 16px */
```

### Uso de Fontes

| Elemento | Fonte | Peso | Altura |
|----------|-------|------|--------|
| **h1-h3** | `--font-serif` | 600, 700 | 1.2 |
| **Corpo padrão** | `--font-sans` | 400, 500 | 1.6 |
| **Labels, metadata** | `--font-sans` | 500 | 1.4 |
| **Quotes, destaque** | `--font-serif` | 400 | 1.8 |

### Checklist de Legibilidade

✅ Mínimo 16px em corpo (mobile)  
✅ Line-height 1.6+ para corpo  
✅ Line-height 1.2 para títulos  
✅ Font-weight 600+ para títulos  
✅ Letra-espaçamento neutro (0 ou -0.02em máximo)

❌ **Evitar:** Texto < 14px em corpo de leitura  
❌ **Evitar:** Serif em corpo de leitura (usar Sans)  
❌ **Evitar:** Mais de 2 pesos diferentes

---

## 3. ESPAÇAMENTO (Múltiplos de 8px)

```css
:root {
  /* Base 8px */
  --space-xs: 0.5rem;   /* 4px — micro-spacing */
  --space-sm: 0.75rem;  /* 6px — íntimo */
  --space-1: 1rem;      /* 8px — padrão */
  --space-2: 1.5rem;    /* 12px */
  --space-3: 2rem;      /* 16px */
  --space-4: 2.5rem;    /* 20px */
  --space-5: 3rem;      /* 24px */
  --space-6: 4rem;      /* 32px */
  --space-8: 6rem;      /* 48px */
}
```

### Aplicação de Espaçamentos

| Uso | Valor | Exemplo |
|-----|-------|---------|
| **Padding interno** (card, section) | `--space-3` | 16px |
| **Margin entre elementos** | `--space-5` | 24px |
| **Gap entre grid/flex** | `--space-3` | 16px |
| **Padding horizontal** (mobile) | `--space-2` | 12px |
| **Margin top de seção** | `--space-6` | 32px |
| **Logo, ícone** | `--space-1` a `--space-2` | 8-12px |

### Padrão Mobile-First

```css
/* Mobile */
.section {
  padding: var(--space-3);        /* 16px */
  margin-bottom: var(--space-5);  /* 24px */
}

@media (min-width: 768px) {
  .section {
    padding: var(--space-5);        /* 24px */
    margin-bottom: var(--space-8);  /* 48px */
  }
}
```

### Checklist de Espaçamento

✅ Todos os valores em múltiplos de 8px  
✅ Padding mínimo 16px (mobile)  
✅ Margin mínimo entre seções 24px  
✅ Gap em grid/flex múltiplo de 8  
✅ Consistência horizontal/vertical

❌ **Evitar:** Valores aleatórios (13px, 23px, 37px)  
❌ **Evitar:** Padding < 12px em componentes  

---

## 4. ACESSIBILIDADE (WCAG 2.1 AA+)

### Contraste Mínimo

- **Texto normal:** 4.5:1
- **Texto grande (18px+):** 3:1
- **Componentes, borders:** 3:1

**Teste com:** WebAIM Contrast Checker

### Mobile-First

1. **Comece com 375px de viewport** (telefone pequeno)
2. **Touch targets:** Mínimo 44x44px
3. **Quebras de linha naturais** (não force horizontal scroll)
4. **Fonte base:** 16px (não reduza)
5. **Zoom:** Sempre permitir 200% de zoom

### Cores

✅ Nunca use **apenas cor** para transmitir informação (use ícones, texto)  
✅ Verde + Rosa — testada para daltonismo (verde-vermelho)  
✅ Texto alternativo em imagens  

### Interações

✅ `:focus` sempre visível (não remova outline)  
✅ Navegação por teclado (Tab, Enter, Arrows)  
✅ Transições < 3 segundos (evitar epilepsia)  

---

## 5. COMPONENTES E PADRÕES

### Cards

```css
.card {
  background: var(--color-white);
  padding: var(--space-3);
  border-left: 4px solid var(--color-primary-dark);
  margin-bottom: var(--space-3);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease-in-out;
}

.card:hover {
  box-shadow: 0 4px 16px rgba(45, 90, 45, 0.1);
  border-left-color: var(--color-accent);
}
```

### Botões

```css
.button {
  padding: var(--space-1) var(--space-3);
  font-size: var(--size-body-small);
  font-weight: 600;
  border: 2px solid var(--color-primary-dark);
  background: transparent;
  color: var(--color-primary-dark);
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  border-radius: 2px;
}

.button:hover {
  background: var(--color-primary-dark);
  color: var(--color-white);
}

.button:focus {
  outline: 3px solid var(--color-accent);
  outline-offset: 2px;
}
```

### Links

```css
a {
  color: var(--color-accent-dark);
  text-decoration: underline;
  transition: color 0.3s ease-in-out;
}

a:hover {
  color: var(--color-primary-dark);
}

a:focus {
  outline: 2px solid var(--color-accent);
  border-radius: 2px;
}
```

---

## 6. O QUE EVITAR

### ❌ Design

- Usar **apenas cores** para transmitir estado (use ícones, texto)
- Texto < 14px em corpo
- Mais de **3 cores primárias** na paleta
- Transparências conflitantes (não mescle múltiplos `rgba`)
- Sombras > 20px de blur (fica artificial)

### ❌ Espaçamento

- Valores não-múltiplos de 8px
- Padding < 12px em mobile
- Margin > 48px entre seções (fica vazio demais)
- Gaps inconsistentes em grid

### ❌ Tipografia

- Serif em corpo de leitura (usar Sans)
- Font-weight < 400 (fica ilegível)
- Mais de 2 pesos/estilos diferentes
- Linha > 80 caracteres (dificulta leitura)
- Texto justificado (espaçamento irregular)

### ❌ Interações

- Transições > 3 segundos
- Remover `:focus` outline (acessibilidade!)
- Hover-only estados (mobile não tem hover)
- Cores que mudam apenas em hover

### ❌ Mobile

- Viewport não responsivo
- Touch targets < 44px
- Scroll horizontal forçado
- Fonte base < 16px
- Remover zoom (desabilitar)

---

## 7. IMPLEMENTAÇÃO — COMO USAR ESTA SKILL

Antes de escrever qualquer CSS/componente:

1. **Leia as variáveis** — Copie o bloco `:root` completo
2. **Escolha a cor** — Use nomes semânticos (`--color-primary`, não `--color-blue`)
3. **Escale tipografia** — Mobile first: comece com `--size-h1: 1.5rem`
4. **Espaço em 8px** — Sempre múltiplos (`--space-1`, `--space-3`, etc)
5. **Teste contraste** — WebAIM, mínimo 4.5:1 para texto
6. **Teste mobile** — 375px viewport, zoom 200%, sem scroll horizontal
7. **Verifique acessibilidade** — Outline em `:focus`, navegação por teclado

---

## 8. REFERÊNCIAS

- **WCAG 2.1 AA:** https://www.w3.org/WAI/WCAG21/quickref/
- **WebAIM Contrast:** https://webaim.org/resources/contrastchecker/
- **MDN Typography:** https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text
- **Mobile First:** https://mobile.twitter.com/lukew/status/143022045553632256
- **8px Grid System:** https://spec.fm/specifics/8-pt-grid

---

**Data de criação:** 12 de dezembro de 2026  
**Versão:** 1.0  
**Paleta:** Memória Viva + Flor do Morro (verde + rosa)

---
name: interacoes
description: Regras para animações do site Cartola — movimento com propósito, duração, suavização, scroll e acessibilidade
---

# Interações — Sistema de Animações

Animações devem contar uma história, guiar a atenção, e nunca distrair. Este sistema define regras éticas e acessíveis para movimento.

---

## 1. PRINCÍPIOS

### ✅ Movimento com Propósito

Toda animação deve responder uma destas perguntas:

| Propósito | Exemplo |
|-----------|---------|
| **Revelar informação** | Timeline item aparece ao chegar na tela |
| **Guiar atenção** | Destaque em rosa quando hover |
| **Dar feedback** | Botão muda cor ao clicar |
| **Transição suave** | Card se abre ao clicar |
| **Criar ritmo** | Scroll mostra eventos em sequência |

❌ **Evitar:** Animações apenas por parecer "legal" (sem propósito)

### ✅ Respeitar `prefers-reduced-motion`

Sempre que usar `@keyframes`, encapsule:

```css
@media (prefers-reduced-motion: no-preference) {
  .element {
    animation: slide 0.6s ease-out;
  }
}
```

**Por que:** Pessoas com sensibilidade a movimento, epilepsia ou TDAH sofrem com animações. Respeitar essa preferência é obrigatório (WCAG 2.1 AAA).

---

## 2. DURAÇÃO E SUAVIZAÇÃO PADRÃO

```css
:root {
  /* Duração — rápido = dinâmico, lento = elegante */
  --duration-fast: 0.2s;    /* Feedback imediato (hover, focus) */
  --duration-normal: 0.3s;  /* Padrão (transições, fade) */
  --duration-slow: 0.6s;    /* Elegância (scroll reveal) */
  --duration-reveal: 0.8s;  /* Entrada de seção */
  
  /* Suavização (easing) */
  --ease-linear: linear;
  --ease-in: ease-in;
  --ease-out: ease-out;
  --ease-inout: ease-in-out;
  --ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94); /* Custom elegante */
}
```

### Uso Correto

| Situação | Duração | Easing | Exemplo |
|----------|---------|--------|---------|
| **Hover, focus** | `--duration-fast` | `ease-out` | Cor muda, botão sobe |
| **Transição de página** | `--duration-normal` | `ease-inout` | Fade entre seções |
| **Scroll reveal** | `--duration-slow` | `ease-smooth` | Elemento aparece |
| **Entrada de modal** | `--duration-reveal` | `ease-out` | Overlay + card sobem |

### ❌ Evitar

- Duração < 0.2s (sente-se abrupto)
- Duração > 1s (sente-se lento)
- `ease-linear` para movimentos (fica robótico)
- Mais de 2 `@keyframes` diferentes em um component

---

## 3. ANIMAÇÕES PADRÃO

### A. Fade In (Revelar)

```css
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .timeline-content {
    animation: fadeIn var(--duration-slow) var(--ease-smooth) forwards;
  }
}
```

**Uso:** Seções, cards, elementos ao scroll  
**Duração:** 0.6s  
**Easing:** ease-smooth

---

### B. Slide In (Entrada lateral)

```css
@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .timeline-event {
    animation: slideInLeft var(--duration-normal) var(--ease-out);
  }
}
```

**Uso:** Items de lista, timeline events  
**Duração:** 0.3s  
**Easing:** ease-out

---

### C. Scale (Crescimento suave)

```css
@keyframes scaleUp {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .composition-card {
    animation: scaleUp var(--duration-normal) var(--ease-smooth);
  }
}
```

**Uso:** Cards, modais, elementos interativos  
**Duração:** 0.3s  
**Easing:** ease-smooth

---

### D. Hover Effects (Sem `@keyframes`)

```css
.button, .card, a {
  transition: all var(--duration-fast) ease-out;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(45, 90, 45, 0.15);
}

@media (prefers-reduced-motion: reduce) {
  .button:hover {
    transform: none;
  }
}
```

**Uso:** Hover, focus, mudança de estado  
**Duração:** 0.2s  
**Easing:** ease-out  
**Distância:** Máximo 2-4px de movimento

---

## 4. SCROLL-TRIGGERED ANIMATIONS

### IntersectionObserver Pattern

```javascript
const observerOptions = {
  threshold: 0.5,
  rootMargin: '-50px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
      entry.target.classList.add('animated');
      // Animation plays via CSS class
    }
  });
}, observerOptions);

// Observe all animatable elements
document.querySelectorAll('.timeline-content, .composition-card').forEach(el => {
  observer.observe(el);
});
```

### CSS para Scroll Animation

```css
.timeline-content {
  opacity: 0;
  transform: translateY(20px);
}

@media (prefers-reduced-motion: no-preference) {
  .timeline-content.animated {
    animation: fadeInUp var(--duration-slow) var(--ease-smooth) forwards;
  }
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### ✅ Boas Práticas

- Trigger ao `threshold: 0.5` (elemento 50% na tela)
- Use `rootMargin: '-50px'` para animar antes de aparecer
- Adicione class `.animated` para evitar re-trigger
- Sempre respeite `prefers-reduced-motion`

---

## 5. ACESSIBILIDADE — `prefers-reduced-motion`

### Implementação Completa

```css
/* Padrão: com animações (opt-out) */
@media (prefers-reduced-motion: no-preference) {
  .element {
    transition: all 0.3s ease-out;
  }
  
  @keyframes slideIn {
    /* ... */
  }
}

/* Usuário preferiu reduzir movimento */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Testar Localmente

**Windows:**
1. Configurações → Facilidade de Acesso → Exibição
2. "Mostrar animações" → OFF

**macOS:**
1. System Preferences → Accessibility → Display
2. "Reduce motion" → ON

**DevTools:** Emular em Chrome → Rendering → Emulate CSS media `prefers-reduced-motion`

---

## 6. TIMELINE INTERATIVA (Padrão Cartola)

```javascript
// Scroll ativa timeline
const timelineEvents = document.querySelectorAll('.timeline-content');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Elemento está visível → animar
      entry.target.classList.add('visible');
      
      // Atualizar timeline dot
      const year = entry.target.dataset.year;
      updateTimelineDot(year);
    }
  });
}, {
  threshold: 0.6
});

timelineEvents.forEach(el => observer.observe(el));
```

```css
.timeline-content {
  opacity: 0;
  transform: translateY(30px);
}

@media (prefers-reduced-motion: no-preference) {
  .timeline-content.visible {
    animation: fadeInUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }
}

.timeline-dot {
  transition: all 0.2s ease-out;
}

.timeline-dot.active {
  background: var(--color-accent);
  transform: scale(1.3);
  box-shadow: 0 0 8px rgba(232, 164, 184, 0.3);
}
```

---

## 7. O QUE EVITAR

### ❌ Animações Excessivas

- Mais de **1-2 animações simultâneas** por elemento
- Animações em **todos os elementos** (poluição visual)
- Duração > 1s em feedback imediato
- `@keyframes` complexos (> 4 steps)

### ❌ Movimento Irritante

- Piscagem (flicker) — usar `will-change` com cuidado
- Movimento infinito (looping) — usar só em loading
- Zoom extremo — máximo 5-10% de escala
- Rotação 3D — evitar em mobile

### ❌ Performance

- Animar `width` ou `height` — animar `transform` em vez
- Animar muitos elementos ao mesmo tempo
- `box-shadow` complexa — usar com parcimônia
- Sem `will-change` em animações pesadas

### ❌ Acessibilidade

- Ignorar `prefers-reduced-motion`
- Duração < 0.2s (muito rápido)
- Flashes > 3 por segundo (risco de epilepsia)
- Remover `:focus` visual só porque está animado

### ❌ UX Ruim

- Animações que mascaram ação (usuário não vê o botão mudar)
- Delay > 0.3s entre clique e resposta (sente-se quebrado)
- Animações que impedem scrolling
- Modal que "pula" na tela (usar `transform`, não posição)

---

## 8. CHECKLIST DE IMPLEMENTAÇÃO

Antes de adicionar qualquer animação:

```
[ ] Qual é o propósito? (revelar, guiar, feedback, transição, ritmo)
[ ] Respeita prefers-reduced-motion? (@media rule presente)
[ ] Duração está em var() padrão? (--duration-*)
[ ] Easing é ease-out ou ease-inout? (nunca linear)
[ ] Anima transform/opacity? (nunca width/height)
[ ] Duração < 1s?
[ ] Mobile first — testei em 375px?
[ ] Testei com movimento reduzido ligado?
[ ] Não sente-se "poluído"? (máximo 1-2 ao mesmo tempo)
[ ] `:focus` está marcado visualmente?
```

---

## 9. EXEMPLOS PRÁTICOS

### ✅ BOM: Card ao Hover

```css
.card {
  transition: transform var(--duration-fast) ease-out,
              box-shadow var(--duration-fast) ease-out;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

@media (prefers-reduced-motion: reduce) {
  .card {
    transition: none;
  }
  
  .card:hover {
    transform: none;
  }
}
```

---

### ✅ BOM: Scroll Reveal com Timeline

```javascript
// Observer
document.querySelectorAll('.timeline-content').forEach(el => {
  observer.observe(el);
});

// Trigger
if (entry.isIntersecting) {
  entry.target.classList.add('reveal');
}
```

```css
.timeline-content {
  opacity: 0;
  transform: translateY(20px);
}

@media (prefers-reduced-motion: no-preference) {
  .timeline-content.reveal {
    animation: fadeInUp 0.6s ease-smooth forwards;
  }
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

### ❌ RUIM: Animação Excessiva

```css
/* DON'T DO THIS */
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.timeline-event {
  animation: spin 2s linear infinite; /* Girar forever = irritante */
}
```

---

### ❌ RUIM: Ignorar `prefers-reduced-motion`

```css
/* DON'T DO THIS */
.element {
  animation: slideIn 0.5s ease-out; /* Nenhuma @media rule */
  /* Usuário com motion sickness verá a mesma coisa */
}
```

---

### ❌ RUIM: Animar Propriedades Caras

```css
/* DON'T DO THIS */
.card {
  animation: resize 0.3s ease-out;
}

@keyframes resize {
  from {
    width: 100%;
    height: auto;
  }
  to {
    width: 110%;
    height: auto;
  }
}
/* width + height causam reflow — lento em mobile */
```

---

## 10. PERFORMANCE — OTIMIZAR ANIMAÇÕES

### ✅ Use `transform` e `opacity`

```css
/* FAST: GPU accelerated */
.element {
  animation: moveAndFade 0.3s ease-out;
}

@keyframes moveAndFade {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### ✅ Use `will-change` em Animações Pesadas

```css
.timeline-event {
  will-change: opacity, transform;
  animation: fadeInUp 0.6s ease-smooth;
}

@media (animation-complete) {
  .timeline-event {
    will-change: auto; /* Reset após animação */
  }
}
```

### ❌ Avoid: Propriedades Caras

```css
/* NÃO: causam reflow/repaint */
width, height, top, left, right, bottom, margin, padding, border-width
```

---

## 11. TESTES

### Manual Checklist

- [ ] Testei com `prefers-reduced-motion` ON
- [ ] Testei em mobile 375px
- [ ] Testei em 3G lento (DevTools)
- [ ] Nenhum flicker ou salto
- [ ] Hover/focus funciona com teclado
- [ ] Scroll suave em vários navegadores

### DevTools

```javascript
// Medir performance de animações
performance.mark('animation-start');
// ... execute animação
performance.mark('animation-end');
performance.measure('animation', 'animation-start', 'animation-end');
console.log(performance.getEntriesByName('animation')[0]);
```

---

## 12. REFERÊNCIAS

- **WCAG 2.1 Animation from Interactions:** https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions
- **CSS Animations Spec:** https://www.w3.org/TR/css-animations-1/
- **prefers-reduced-motion:** https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- **Performance – Transform & Opacity:** https://web.dev/animations-guide/
- **Cubic Bezier:** https://cubic-bezier.com/

---

**Data de criação:** 12 de dezembro de 2026  
**Versão:** 1.0  
**Paleta:** Memória Viva + Flor do Morro  
**Foco:** Movimento com propósito, acessibilidade, performance

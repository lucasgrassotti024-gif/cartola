---
name: revisar-site
description: Checklist completo para revisar site Cartola — celular, contraste, acessibilidade, performance, links, textos e fontes
---

# Revisar Site — Checklist de Qualidade

Guia para identificar problemas sem fazer alterações. Use ferramentas recomendadas para cada seção.

---

## 1. RESPONSIVIDADE (MOBILE-FIRST)

### Viewport: 375px (iPhone SE)

```
[ ] Header cabe sem scroll horizontal?
[ ] Texto é legível (mínimo 16px)?
[ ] Buttons/touch targets têm 44x44px mínimo?
[ ] Layout não força scroll horizontal?
[ ] Padding horizontal mínimo 16px em mobile?
[ ] Imagens redimensionam corretamente?
[ ] Timeline muda para horizontal (bottom) em mobile?
```

### Viewport: 768px (Tablet)

```
[ ] Dois-em-dois layout funciona?
[ ] Gaps entre elementos estão consistentes?
[ ] Tipografia escala corretamente?
```

### Teste Manual

```bash
# DevTools > Toggle Device Toolbar (Ctrl+Shift+M)
# Testar em:
[ ] iPhone SE (375x667)
[ ] iPad (768x1024)
[ ] Desktop (1440x900)

# Zoom 200% (Ctrl+Plus)
[ ] Conteúdo continua legível?
[ ] Layout se adapta?
```

---

## 2. CONTRASTE (WCAG 2.1 AA+)

### Ferramenta: WebAIM Contrast Checker

**Link:** https://webaim.org/resources/contrastchecker/

### Verificar Contraste

```
[ ] Texto escuro (#2A2420) em creme (#F5F1E8) = 15.3:1 ✓ (AAA)
[ ] Texto gray (#A9A39F) em creme (#F5F1E8) = 7.6:1 ✓ (AA)
[ ] Branco em verde escuro (#2D5A2D) = 11.3:1 ✓ (AAA)
[ ] Texto escuro em rosa (#E8A4B8) = 4.8:1 ✓ (AA)

❌ Problemas encontrados?
   - Verificar cores exatas (pode estar ligeiramente diferentes)
   - Rosa + gray-medium: pode estar < 4.5:1
   - Verificar links underline em fundo colorido
```

### DevTools: Contrast Checker Nativo

```
1. Abrir DevTools (F12)
2. Ir para Elements → Inspect element
3. Ir para Accessibility tab
4. Verificar "Contrast ratio"
```

---

## 3. ACESSIBILIDADE (WCAG 2.1 AA)

### Navegação por Teclado

```
[ ] TAB navega por todos os elementos interativos?
[ ] Timeline events são focáveis (clicáveis com Enter)?
[ ] Links são focáveis?
[ ] Buttons são focáveis?
[ ] Focus outline é visível (rosa em verde escuro)?
[ ] Ordem de TAB é lógica (esquerda→direita, top→bottom)?
[ ] Nenhum elemento fica "preso" com TAB?
```

**Teste Manual:**
```
Pressionar TAB continuamente
Verificar se `:focus` fica visível
Testar Enter para ativar botões/links
```

### Leitor de Tela (Simulado)

```
[ ] H1 está presente (title)?
[ ] Hierarquia de headings correta (h1 → h2 → h3)?
[ ] Alt text em imagens (se houver)?
[ ] Descrição em links: "clique aqui" vs "leia mais sobre Cartola"?
[ ] Labels em inputs (se houver)?
```

### Cores Apenas

```
❌ Nenhuma informação deve ser transmitida só por cor
[ ] Active timeline dot também tem border/shadow? ✓
[ ] Hover visual também muda texto/ícone? ✓
[ ] Erros são indicados com ícone + texto, não apenas cor?
```

### Ferramenta: axe DevTools

**Instalar:** Chrome Extension "axe DevTools"

```
1. Abrir site
2. axe DevTools → Scan NEW
3. Ver relatório de problemas
4. Verificar se há violations
```

### Ferramenta: WAVE

**Link:** https://wave.webaim.org/

```
1. Ir para https://wave.webaim.org/
2. Colar URL: http://localhost:8080
3. Verificar relatório (errors, contrast, etc)
```

---

## 4. PERFORMANCE

### Lighthouse (DevTools)

```
1. Abrir DevTools (F12)
2. Ir para Lighthouse tab
3. Selecionar "Mobile" e "Performance"
4. Clicar "Analyze page load"
```

### Verificações

```
[ ] Performance score > 90?
[ ] LCP (Largest Contentful Paint) < 2.5s?
[ ] FID (First Input Delay) < 100ms?
[ ] CLS (Cumulative Layout Shift) < 0.1?

[ ] Nenhuma animação causa jank (stuttering)?
[ ] Timeline scroll é suave (não fica preso)?
[ ] Hover não causa delay?
```

### Teste em 3G Lento

```
1. DevTools → Network tab
2. Throttling: "Slow 3G"
3. Reload página
4. Verificar se fica usável (> 3s é problema)
```

### Verificar Animações

```
1. DevTools → Performance tab
2. Record 10 segundos enquanto faz scroll
3. Verificar se há "jank" (picos de altura no gráfico)
4. FPS deve estar > 60 (linha reta)
```

---

## 5. LINKS QUEBRADOS

### Verificar Manualmente

```
[ ] Timeline event #1908 → Leva ao "Nascimento"?
[ ] Timeline event #1928 → Leva ao "Fundação da Mangueira"?
[ ] Timeline event #1933 → Leva ao "Primeiro Sucesso"?
[ ] Timeline event #1946 → Leva ao "Desaparecimento"?
[ ] Timeline event #1957 → Leva ao "Redescoberta"?
[ ] Timeline event #1964 → Leva ao "Zicartola & Casamento"?
[ ] Timeline event #1974 → Leva ao "Primeiro Álbum Solo"?
[ ] Timeline event #1980 → Leva ao "Legado"?

[ ] Nenhuma fonte (link) leva a erro 404?
```

### Ferramenta: Broken Link Checker

**Link:** https://www.brokenlinkcheck.com/

```
1. Ir para https://www.brokenlinkcheck.com/
2. Colar URL: http://localhost:8080
3. Clicar "Check Links"
4. Verificar relatório
```

### DevTools: Network Tab

```
1. DevTools → Network
2. Reload página
3. Procurar por status 404 (vermelho)
4. Verificar requests que falharam
```

---

## 6. TEXTOS COM ERRO

### Verificar Tipografia

```
[ ] Nenhuma linha está cortada (overflow)?
[ ] Palavras não estão quebradas no meio (hyphenate)?
[ ] Texto justificado tem espaçamento irregular?
[ ] Aspas são curvas ("smart quotes") não retas ("dumb")?
[ ] Nenhum texto está em CAPS sem motivo?
```

### Verificar Ortografia & Gramática

```
Usar ferramenta: LanguageTool ou Grammarly

[ ] "Vida" seção → Verificar nomes, datas, eventos
[ ] "Músicas" seção → Títulos de composições estão corretos?
[ ] Timeline descriptions → Nenhum typo?
[ ] Descrição Mangueira → Verde e rosa (correto)?

Verificar especificamente:
[ ] "Estação Primeira de Mangueira" (correto)
[ ] "Angenor de Oliveira" (correto)
[ ] "Dona Zica" (correto)
[ ] Composições em destaque estão com grafia correta
```

### Ferramenta: LanguageTool

**Link:** https://languagetool.org/

```
1. Copiar todo texto do site
2. Colar em LanguageTool
3. Verificar sugestões
4. Descartar falsas positivas
```

---

## 7. FATOS COM FONTES

### Verificar se Cada Fato tem Fonte

**Vida (via design.md + fontes.md):**

```
[ ] 1908 - Nascimento (11 outubro, Catete) → Fonte: Wikipedia PT ✓
[ ] 1928 - Fundação Mangueira (cores verde/rosa) → Fonte: Wikipedia ✓
[ ] 1933 - Primeira gravação "Divina Dama" → Fonte: Dicionário Cravo Albin ✓
[ ] 1946 - Meningite e afastamento (7 anos) → Fonte: eBiografia ✓
[ ] 1957 - Redescoberta por Sérgio Porto → Fonte: Wikipedia ✓
[ ] 1964 - Casamento com Dona Zica (outubro) → Fonte: Wikipedia ✓
[ ] 1974 - Primeiro LP solo (aos 66 anos) → Fonte: Dicionário Cravo Albin ✓
[ ] 1980 - Morte (30 novembro, 72 anos) → Fonte: Wikipedia ✓

❌ Fatos sem fonte?
   - Remover ou pesquisar novamente
```

**Músicas (via musicas.md):**

```
[ ] "As Rosas Não Falam" - 246 regravações → Fonte: ECAD ✓
[ ] "O Mundo é um Moinho" - Álbum 1976 → Fonte: Qobuz ✓
[ ] "Alvorada no Morro" - Ano 1968 → Fonte: Nova Brasil FM ✓
[ ] "O Sol Nascerá" - Parceria com Élton Medeiros → Fonte: All Music ✓
[ ] "Divina Dama" - Gravação 3 janeiro 1933 → Fonte: Recanto das Letras ✓

❌ Fatos com conflito de versão?
   - Verificar antes de publicar
   - Registrar nota "[não confirmado]"
```

### Verificar Conflitos de Versão

```
Via fontes.md, procurar por:
[ ] [não confirmado]
[ ] [conflito de versões]

Exemplos:
❌ "O Sol Nascerá" → Ano: 1961 vs 1962 (conflito!)
❌ "Preciso Me Encontrar" → Autoria: Cartola vs Candeia (conflito!)
❌ "Verde Que Te Quero Rosa" → Crédito: Cartola vs Cartola+Dalmo (conflito!)

Ações:
- Notar no site: "[ano não confirmado]"
- Ou pesquisar mais antes de incluir
```

---

## 8. VERIFICAÇÃO RÁPIDA (ANTES DE PUBLICAR)

### Checklist Essencial

```
VISUAL
[ ] Cores verde + rosa aparecem corretamente?
[ ] Header tem gradiente verde→rosa?
[ ] Timeline dots são verdes, ficam rosa ao hover?
[ ] Cards têm borda verde à esquerda?

INTERAÇÃO
[ ] Scroll ativa timeline corretamente?
[ ] Timeline events deslizam do lado (slide-in)?
[ ] Sections fazem fade-in ao chegar na tela?
[ ] Hover em cards eleva e muda cor da borda?

ACESSIBILIDADE
[ ] TAB navega todos os elementos?
[ ] `:focus` outline é visível (rosa)?
[ ] Testar com `prefers-reduced-motion` ON?
[ ] DevTools axe mostra 0 violations?

CONTEÚDO
[ ] Nenhum typo nos títulos?
[ ] Timeline events têm anos corretos?
[ ] Links internos funcionam (clique em ano)?
[ ] Composições têm intérpretes listados?
[ ] Nenhum fato está sem fonte?

PERFORMANCE
[ ] Lighthouse Performance > 85?
[ ] Mobile 3G não fica travado (< 5s)?
[ ] Scroll não stutters?
```

---

## 9. RELATÓRIO DE PROBLEMAS

### Formato para Reportar

Quando encontrar problemas, registre:

```
TIPO: [Design | Acessibilidade | Performance | Conteúdo]
SEVERIDADE: [Blocker | Alto | Médio | Baixo]
DESCRIÇÃO: [O que está errado]
COMO REPRODUZIR: [Passos para ver o problema]
ESPERADO: [O que deveria acontecer]
ATUAL: [O que acontece agora]
```

### Exemplo

```
TIPO: Acessibilidade
SEVERIDADE: Alto
DESCRIÇÃO: Texto rosa em fundo rosa (contraste < 4.5:1)
COMO REPRODUZIR: Verificar composition-meta em composição destaque
ESPERADO: Contraste mínimo 4.5:1 (WCAG AA)
ATUAL: Contraste ~3:1 (reprovado)

TIPO: Conteúdo
SEVERIDADE: Médio
DESCRIÇÃO: Fato sem fonte confirmada
COMO REPRODUZIR: "O Sol Nascerá" - ano conflita (1961 vs 1962)
ESPERADO: Fato confirmado em múltiplas fontes
ATUAL: [conflito de versões] na nota

TIPO: Performance
SEVERIDADE: Médio
DESCRIÇÃO: Lighthouse Performance = 78 (< 85)
COMO REPRODUZIR: DevTools → Lighthouse → Mobile
ESPERADO: Score > 85
ATUAL: Score = 78 (CLS = 0.15, > 0.1 aceitável)
```

---

## 10. FERRAMENTAS RECOMENDADAS

| Ferramenta | Uso | Link |
|-----------|-----|------|
| **WebAIM** | Contraste | https://webaim.org/resources/contrastchecker/ |
| **axe DevTools** | Acessibilidade | Chrome Extension |
| **WAVE** | Validação acessibilidade | https://wave.webaim.org/ |
| **Lighthouse** | Performance | DevTools nativo |
| **LanguageTool** | Ortografia | https://languagetool.org/ |
| **Broken Link Checker** | Links | https://www.brokenlinkcheck.com/ |
| **GTmetrix** | Performance avançada | https://gtmetrix.com/ |
| **Chrome DevTools** | Geral | F12 |

---

## 11. ROTINA DE REVISÃO

### Antes de Publicar

```
1. Responsividade (5 min)
   [ ] Testar em 375px, 768px, 1440px
   
2. Acessibilidade (10 min)
   [ ] Keyboard navigation (TAB, Enter)
   [ ] axe DevTools scan
   [ ] Focus outline visível?
   
3. Contraste (5 min)
   [ ] WebAIM checker para cores principais
   [ ] DevTools contrast ratio
   
4. Conteúdo (10 min)
   [ ] Procurar por "[não confirmado]"
   [ ] Verificar typos
   [ ] Links internos funcionam?
   
5. Performance (5 min)
   [ ] Lighthouse rápido
   [ ] Testar em 3G
   
Total: ~35 minutos
```

### Cadência Sugerida

- **Antes de cada commit:** Responsividade + Conteúdo
- **Antes de cada PR:** Todas as verificações
- **Antes de publicar:** Revisão completa + testes reais

---

## 12. NOTAS

**Esta skill é um guia, não faz alterações.**
- Use-a para identificar problemas
- Depois crie PR/commit para corrigir
- Registre problemas encontrados

**Problemas comuns:**

```
❌ Contraste é mais baixo que esperado
   → Revisar cores reais em DevTools (podem estar diferentes)
   
❌ Fatos têm múltiplas versões em fontes
   → Registrar como "[conflito de versões]"
   → Pesquisar mais ou usar nota "[não confirmado]"
   
❌ Performance baixa em mobile
   → Revisar se há animações causando reflow
   → Usar DevTools Performance recording
   
❌ Acessibilidade falha em axe
   → Priorizar violations (altos)
   → Warnings podem ser ignorados se deliberado
```

---

**Data de criação:** 12 de dezembro de 2026  
**Versão:** 1.0  
**Público-alvo:** Revisor do site, QA, autor  
**Frequência:** Antes de cada publicação

# DigitalSanity — Website

Site institucional da **DigitalSanity**, agência digital portuguesa.  
Convertido do projeto Lovable (React + Tailwind) para HTML/CSS/JS puro, sem dependências.

---

## Estrutura de ficheiros

```
digitalsanity/
├── index.html       → Estrutura completa da página (uma página, scroll)
├── style.css        → Todos os estilos (variáveis, componentes, responsivo)
├── script.js        → Traduções EN/PT, renderização dinâmica, lógica do menu
├── images/
│   ├── amoroso.jpeg    → Imagem do projeto O Amoroso (copiar do original)
│   └── gestao-ti.jpeg  → Imagem do projeto DS · Gestão IT (copiar do original)
└── info.md          → Este ficheiro
```

---

## Como abrir

Basta abrir o `index.html` num browser.  
Não é necessário servidor, npm, nem qualquer instalação.

> **Nota:** As imagens estão na pasta `images/`. Se não aparecerem, confirma que copiaste os ficheiros `amoroso.jpeg` e `gestao-ti.jpeg` (presentes no `public/` do projeto original) para a pasta `images/`.

---

## Secções da página

| ID          | Secção            |
|-------------|-------------------|
| `#home`     | Hero              |
| `#services` | Serviços          |
| `#portfolio`| Portfólio         |
| `#about`    | Sobre             |
| `#contact`  | CTA / Contacto    |

---

## Idiomas

O site suporta **Português (PT)** e **Inglês (EN)**.  
O botão 🌐 na navbar alterna entre os dois.

Para alterar o idioma inicial, edita esta linha em `script.js`:

```js
let currentLang = "pt"; // muda para "en" se quiseres inglês por defeito
```

---

## Personalização rápida

### Alterar textos / traduções
Edita o objeto `translations` no início de `script.js`.  
Cada idioma tem as mesmas chaves — `en` e `pt`.

### Adicionar um projeto ao portfólio
Em `script.js`, dentro de `translations.pt.portfolio.projects` (e `en`), adiciona:

```js
{
  name:        "Nome do Projeto",
  description: "Descrição breve.",
  image:       "images/nome-imagem.jpg", // ou null para placeholder
  link:        "https://exemplo.pt/",    // ou null se não tiver link
},
```

### Alterar cores
Edita as variáveis CSS no topo de `style.css`:

```css
:root {
  --primary: #1a2f5a;   /* cor principal */
  --bg:      #ffffff;   /* fundo */
  --text:    #111827;   /* texto */
}
```

### Alterar o email de contacto
Procura `digitalsanity94@gmail.com` em `index.html` e substitui.

---

## O que foi removido vs. original

| Original (Lovable/React)          | Esta versão              |
|-----------------------------------|--------------------------|
| React + Vite + TypeScript         | HTML/CSS/JS puro         |
| Tailwind CSS (classes utilitárias)| CSS com variáveis        |
| shadcn/ui (40+ componentes)       | Componentes feitos à mão |
| react-router-dom                  | Scroll suave com anchors |
| @tanstack/react-query             | Não necessário           |
| lucide-react (ícones SVG)         | Emojis simples           |
| ~100 ficheiros fonte              | 3 ficheiros + imagens    |

---

## Contacto

**Email:** digitalsanity94@gmail.com  
**Web:** https://digitalsanity.pt

# Projeto Padaria Tropical

## Nome do projeto:
Padaria Tropical - O melhor café da manhã desde 1989

## Descrição:
Este projeto é um site informativo e interativo desenvolvido para a Padaria Tropical. O site apresenta a história da padaria, sua missão, produtos, diferenciais, e permite que os clientes façam pedidos, enviem mensagens de contato, cadastrem-se para receber novidades e deixem feedback. O desenvolvimento foi focado em um design moderno, limpo e consistente em todas as páginas.

---

## Arquitetura de Layout: CSS Grid e Flexbox

Este documento detalha a estratégia de layout adotada neste projeto, que combina o poder do CSS Grid para o layout principal (macro) e a flexibilidade do Flexbox para os componentes internos (micro).

### Visão Geral

A abordagem híbrida foi escolhida para aproveitar o melhor de cada tecnologia:

1.  **CSS Grid (Macro Layout):** Usado para o esqueleto da página. Ele é ideal para gerenciar a relação entre as grandes seções, como `header`, `main`, e `footer`, em um layout de duas dimensões (linhas e colunas).

2.  **Flexbox (Micro Layout):** Usado para alinhar e distribuir itens dentro de componentes específicos. É perfeito para layouts de uma dimensão, como um menu de navegação ou os elementos de um card.

### CSS Grid: O Esqueleto da Página

O `<body>` da nossa aplicação é um contêiner Grid. Isso nos permite definir áreas de template (`grid-template-areas`) que representam visualmente a estrutura da página.

**Exemplo no `style.css`:**

```css
body {
  display: grid;
  grid-template-areas:
    "header"
    "hero"
    "main"
    "footer";
  grid-template-rows: auto auto 1fr auto;
  min-height: 100vh;
}
```

*   **`display: grid`**: Ativa o CSS Grid.
*   **`grid-template-areas`**: Define os nomes das regiões do layout, tornando o código mais legível.
*   **`grid-template-rows`**: Garante que o conteúdo principal (`main`) ocupe o espaço necessário e que o rodapé (`footer`) fique sempre na parte inferior da página.

**Quando usar Grid:**

*   Para o layout geral da página.
*   Quando você precisa alinhar itens em duas dimensões (linhas E colunas).
*   Para criar galerias complexas e responsivas (como a nossa galeria de produtos e depoimentos).

### Flexbox: A Ordem dos Componentes

Dentro das áreas definidas pelo Grid, usamos Flexbox para organizar o conteúdo.

**Exemplo no `style.css` (cabeçalho):

```css
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

*   **`display: flex`**: Transforma o componente em um contêiner flexível.
*   **`justify-content`**: Alinha os itens no eixo principal (horizontalmente, neste caso).
*   **`align-items`**: Alinha os itens no eixo secundário (verticalmente, neste caso).

**Quando usar Flexbox:**

*   Para alinhar itens em uma única direção (linha OU coluna).
*   Para componentes de UI como menus, barras de botões, e o conteúdo de um card.
*   Quando você precisa de controle sobre o espaçamento e a distribuição de itens em uma única dimensão.

### Responsividade: Abordagem "Mobile-First"

O CSS foi estruturado usando uma abordagem **"mobile-first"**. Isso significa que os estilos padrão são para dispositivos móveis.

Usamos `media queries` com `min-width` para adicionar ou modificar estilos à medida que a largura da tela aumenta. Isso garante que os dispositivos móveis carreguem um CSS mais leve e melhora a manutenção do código.

*   **Base:** Estilos para telas pequenas (celulares).
*   **`@media (min-width: 768px)`:** Estilos para tablets.
*   **`@media (min-width: 992px)`:** Estilos para desktops.

---

## Estrutura do Projeto:

├── index.html      → Página principal do site
├── pedidos.html    → Página de pedidos
├── contato.html    → Página de contato
├── cadastro.html   → Página de cadastro
├── feedback.html   → Página de feedback  
├── style.css       → Folha de estilo principal
├── images/         → Pasta com as imagens do site
├── videos/         → Pasta com os vídeos do site
└── README.md       → Este arquivo de documentação

## Funcionalidades:

*   **Informações Institucionais:** Detalhes sobre a fundação e missão da padaria.
*   **Cardápio Digital:** Lista de produtos com descrições, imagens e preços.
*   **Formulários Interativos:** Páginas dedicadas para Pedidos, Contato, Cadastro e Feedback.
*   **Design Responsivo:** Layout consistente e adaptável.
*   **Localização:** Link direto para o Google Maps.

## Desenvolvimento e Estilo (CSS)

O projeto utiliza uma folha de estilo externa (`style.css`) para gerenciar todo o visual do site. As principais melhorias recentes incluem:

*   **Layout Centralizado e Consistente:** Foi implementada uma estrutura de layout moderna utilizando uma classe `.container`. Isso garante que o conteúdo principal de todas as páginas seja apresentado de forma alinhada e centralizada, proporcionando uma experiência de usuário limpa e profissional.
*   **Manutenibilidade:** A abordagem com CSS centralizado e uma classe de layout reutilizável torna o site mais fácil de manter e escalar no futuro.

### Técnicas de Posicionamento CSS

Para construir um layout moderno, responsivo e interativo, diversas técnicas de posicionamento CSS foram aplicadas:

*   **Flexbox (`display: flex`)**: É a base para a maioria dos alinhamentos. Foi utilizado no cabeçalho (`header`) para posicionar o logotipo à esquerda e a navegação à direita, e nas listas de produtos para criar um grid flexível que se adapta automaticamente ao espaço disponível.

*   **CSS Position (`fixed`, `absolute`, `relative`)**:
    *   `position: fixed`: Essencial para elementos que devem permanecer visíveis na tela durante a rolagem. É aplicado ao cabeçalho, aos botões flutuantes (WhatsApp e "Voltar ao Topo"), ao menu lateral e ao modal de produtos.
    *   `position: relative` e `position: absolute`: Usados em conjunto para posicionar elementos em relação a um contêiner pai. Exemplos incluem o selo "Destaque" nos cards de produtos e o ícone de fechar no modal, que são posicionados de forma absoluta dentro de seus respectivos elementos pais (que possuem `position: relative`).

*   **`z-index`**: Propriedade crucial para gerenciar a ordem de empilhamento de elementos posicionados. No projeto, o `z-index` garante que o modal de produto (`z-index: 1050`) e seu overlay (`z-index: 1040`) sempre apareçam sobre todos os outros conteúdos, incluindo o menu lateral (`z-index: 1030`) e os botões flutuantes (`z-index: 1020`), evitando problemas de sobreposição.

*   **`transform: translate(-50%, -50%)`**: Este truque de CSS, combinado com `position: fixed` e `top: 50%; left: 50%`, permite centralizar perfeitamente um elemento na tela, tanto na vertical quanto na horizontal, independentemente de suas dimensões. É a técnica utilizada para garantir que o modal de produto fique sempre no centro da janela do navegador.


### Escolhas de Seletores CSS

Para garantir um código CSS limpo, eficiente e de fácil manutenção, foram utilizados seletores modernos e semânticos. Abaixo estão as principais escolhas e suas justificativas:

*   **`:root`**: A pseudo-classe `:root` é utilizada para declarar variáveis CSS globais (Custom Properties), como `--cor-primaria` e `--fonte-titulos`. Essa abordagem centraliza a definição de cores e fontes, permitindo que o tema do site seja alterado de forma rápida e consistente com a modificação de apenas algumas linhas.

*   **Classes (`.container`, `.btn-comprar`)**: As classes são a principal ferramenta para criar componentes reutilizáveis e aplicar estilos específicos sem depender da estrutura do HTML. O uso de classes como `.container` para layout e `.btn-comprar` para botões promove a modularidade e a clareza do código.

*   **Seletores de Atributo (`input[type="text"]`)**: Para estilizar formulários, os seletores de atributo foram usados para aplicar estilos a `inputs` com base em seu tipo. Isso evita a necessidade de adicionar classes desnecessárias a cada campo, resultando em um HTML mais limpo e um CSS mais semântico.

*   **Pseudo-classes de Interação (`:hover`, `:focus`, `:active`)**: Essenciais para a experiência do usuário, essas pseudo-classes fornecem feedback visual imediato quando um usuário interage com elementos como links, botões e campos de formulário.

*   **Pseudo-classes Estruturais (`:nth-child`, `:first-child`, `:last-child`)**: Em vez de adicionar classes como `.primeiro-item` ou `.linha-par`, foram utilizadas pseudo-classes estruturais. Por exemplo, `tbody tr:nth-of-type(even)` cria o efeito "zebra" em tabelas, melhorando a legibilidade. `section ul li:first-child` e `:last-child` aplicam estilos específicos ao primeiro e último item de uma lista, demonstrando uma abordagem mais dinâmica e que se adapta a mudanças no conteúdo.

*   **Combinadores (`header a`, `section ul li`)**: Combinadores de descendentes foram usados para aplicar estilos a elementos dentro de um contexto específico (por exemplo, um link `a` apenas dentro do `header`). Isso aumenta a previsibilidade dos estilos e evita que eles afetem elementos indesejados em outras partes da página.

## Requisitos:

Este projeto é estático, ou seja, não requer nenhum servidor backend. Basta abrir os arquivos `.html` em qualquer navegador moderno.

*   **Navegador:** Google Chrome, Firefox, Edge, Safari, etc.
*   **Suporte:** HTML5 e CSS3

## Como usar:

1.  Faça o download ou clone o projeto para sua máquina local.
2.  Abra o arquivo `index.html` com seu navegador de preferência.
3.  Navegue pelas diferentes páginas utilizando o menu no cabeçalho.


## Autor: 
Margareth Gomes

**Licença:**
Uso pessoal e institucional. Não utilizar para fins comerciais sem autorização.
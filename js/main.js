document.addEventListener('DOMContentLoaded', function() {
  // Lógica para o menu lateral (sidebar)
  const menuToggle = document.querySelector('.menu-toggle');
  const closeMenu = document.querySelector('.close-menu');
  const sidebar = document.querySelector('.sidebar');
  
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.add('open');
    });
  }

  if (closeMenu && sidebar) {
    closeMenu.addEventListener('click', () => {
      sidebar.classList.remove('open');
    });
  }

  // Lógica para o botão "Voltar ao Topo"
const backToTopBtn = document.getElementById('back-to-top-btn');

if (backToTopBtn) {
  // Adiciona a classe 'show' quando o usuário rolar a página
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) { // O botão aparece após rolar 300 pixels
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  // Adiciona rolagem suave ao clicar no botão
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // Efeito de rolagem suave
    });
  });
}


  // Lógica para destacar o link de navegação ativo
  const currentPage = window.location.pathname.split("/").pop();
  const activePage = currentPage === '' ? 'index.html' : currentPage;
  
  const navLinks = document.querySelectorAll('.nav-desktop a, .sidebar nav a');
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href').split("/").pop();
    if (linkPage === activePage) {
      link.classList.add("active");
    }
  });

  // Lógica para o efeito de fade-in das seções
  const sections = document.querySelectorAll('.fade-in-section');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    threshold: 0.1 // A seção se torna visível quando 10% dela estiver na tela
  });

  sections.forEach(section => {
    observer.observe(section);
  });

  // --- Lógica do Modal de Produto ---
  const infoButtons = document.querySelectorAll('.btn-info');
  const modalOverlay = document.getElementById('modal-overlay');
  const productModal = document.getElementById('product-modal');
  const modalClose = document.getElementById('modal-close');
  const modalContent = document.getElementById('modal-content');

  const openModal = (content) => {
    modalContent.innerHTML = content;
    modalOverlay.classList.add('is-visible');
    productModal.classList.add('is-visible');
  };

  const closeModal = () => {
    modalOverlay.classList.remove('is-visible');
    productModal.classList.remove('is-visible');
  };

  infoButtons.forEach(button => {
    button.addEventListener('click', () => {
      const productLi = button.closest('li');
      const productImage = productLi.querySelector('.product-image').cloneNode(true);
      const productTitle = productLi.querySelector('strong').textContent;
      // Pega o nó de texto que contém a descrição
      const productDescription = Array.from(productLi.childNodes).find(node => node.nodeType === 3 && node.textContent.trim().length > 0).textContent.trim();
      
      const modalHTML = `
        <img src="${productImage.src}" alt="${productImage.alt}" class="product-image" style="max-width: 100%; border-radius: 8px;">
        <h2>${productTitle}</h2>
        <p>${productDescription}</p>
      `;
      
      openModal(modalHTML);
    });
  });

  if(modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  if(modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && productModal.classList.contains('is-visible')) {
      closeModal();
    }
  });

});

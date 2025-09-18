document.addEventListener('DOMContentLoaded', () => {

  // --- Dados Mockados ---
  const mockProducts = [
    { id: 1, name: 'Smart TV LG 50 polegadas', price: 'R$ 2.500', installments: '12x R$ 208,33 sem juros', freeShipping: true, image: 'https://images.unsplash.com/photo-1593305374828-dd6d8495a438?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 2, name: 'Notebook Dell Inspiron', price: 'R$ 4.000', installments: '12x R$ 333,33 sem juros', freeShipping: true, image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 3, name: 'Fone de ouvido sem fio JBL', price: 'R$ 350', installments: '12x R$ 29,17 sem juros', freeShipping: true, image: 'https://images.unsplash.com/photo-1546435770-ce65c345377f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 4, name: 'Smartphone Samsung Galaxy S23', price: 'R$ 3.800', installments: '12x R$ 316,67 sem juros', freeShipping: true, image: 'https://images.unsplash.com/photo-1678604368560-ef06b0b02f83?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 5, name: 'Cadeira Gamer', price: 'R$ 900', installments: '12x R$ 75,00 sem juros', freeShipping: true, image: 'https://images.unsplash.com/photo-1616429210969-a1d2f1f4f5f5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 6, name: 'Micro-ondas Electrolux', price: 'R$ 650', installments: '12x R$ 54,17 sem juros', freeShipping: false, image: 'https://images.unsplash.com/photo-1621609653182-3e1150c764e5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }
  ];

  const mockCarrosselImages = [
    'https://via.placeholder.com/1200x300/F5D211/000000?text=Super+ofertas+em+notebooks',
    'https://via.placeholder.com/1200x300/3483fa/FFFFFF?text=SUPER+DESCONTOS',
    'https://via.placeholder.com/1200x300/FF5733/FFFFFF?text=FRETE+GRATIS'
  ];

  // --- Autocomplete da Barra de Busca ---
  const searchInput = document.getElementById('search-input');
  const autocompleteResults = document.getElementById('autocomplete-results');
  const allSearchItems = ['Notebook', 'Smart TV', 'iPhone', 'Playstation 5', 'Geladeira', 'Smartphone', 'Cadeira Gamer'];

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    autocompleteResults.innerHTML = '';

    if (query.length > 0) {
      const filteredResults = allSearchItems.filter(item => item.toLowerCase().includes(query));
      if (filteredResults.length > 0) {
        filteredResults.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item;
          autocompleteResults.appendChild(li);
        });
        autocompleteResults.style.display = 'block';
      } else {
        autocompleteResults.style.display = 'none';
      }
    } else {
      autocompleteResults.style.display = 'none';
    }
  });

  document.addEventListener('click', (event) => {
    if (!searchInput.contains(event.target) && !autocompleteResults.contains(event.target)) {
      autocompleteResults.style.display = 'none';
    }
  });

  // --- Geração dos Produtos ---
  const productGrid = document.querySelector('.product-grid');

  function renderProducts() {
    mockProducts.forEach(product => {
      const productCard = document.createElement('div');
      productCard.className = 'product-card';
      productCard.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <p class="product-price">${product.price}</p>
          <p class="product-price-installments">${product.installments}</p>
          ${product.freeShipping ? '<span class="shipping-tag">Frete grátis</span>' : ''}
          <p class="product-description">${product.name}</p>
        </div>
      `;
      productGrid.appendChild(productCard);
    });
  }

  renderProducts();

  // --- Carrossel de Imagens ---
  const carrosselContainer = document.querySelector('.carrossel-container');

  function createCarrossel() {
    const carrossel = document.createElement('div');
    carrossel.className = 'carrossel';

    mockCarrosselImages.forEach((imageSrc, index) => {
      const img = document.createElement('img');
      img.src = imageSrc;
      img.alt = 'Banner promocional';
      img.className = 'carrossel-item';
      if (index === 0) img.classList.add('active');
      carrossel.appendChild(img);
    });

    carrosselContainer.appendChild(carrossel);

    const items = carrossel.querySelectorAll('.carrossel-item');
    let currentIndex = 0;

    setInterval(() => {
      items.forEach((item, index) => {
        item.classList.remove('active');
      });

      currentIndex = (currentIndex + 1) % items.length;
      items[currentIndex].classList.add('active');
    }, 5000);

    // Adiciona os estilos dinamicamente
    const style = document.createElement('style');
    style.textContent = `
      .carrossel {
        position: relative;
        width: 100%;
        overflow: hidden;
        border-radius: 8px;
        height: 300px;
      }
      .carrossel-item {
        width: 100%;
        height: 100%;
        object-fit: cover;
        position: absolute;
        top: 0;
        left: 0;
        opacity: 0;
        transition: opacity 1s ease-in-out;
      }
      .carrossel-item.active {
        opacity: 1;
      }
    `;
    document.head.appendChild(style);
  }
  // Carrossel da Hero Banner
const heroSlides = document.querySelectorAll('.hero-slide');
const heroPrev = document.querySelector('.hero-arrow.left');
const heroNext = document.querySelector('.hero-arrow.right');

let heroIndex = 0;

function showHeroSlide(index) {
  heroSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

heroPrev.addEventListener('click', () => {
  heroIndex = (heroIndex - 1 + heroSlides.length) % heroSlides.length;
  showHeroSlide(heroIndex);
});

heroNext.addEventListener('click', () => {
  heroIndex = (heroIndex + 1) % heroSlides.length;
  showHeroSlide(heroIndex);
});

// Auto-slide
setInterval(() => {
  heroIndex = (heroIndex + 1) % heroSlides.length;
  showHeroSlide(heroIndex);
}, 7000);


  createCarrossel();
});

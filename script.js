document.addEventListener('DOMContentLoaded', () => {
    const intro = document.querySelector('.intro');
    const pokeball = document.querySelector('.pokeball-container');
    const mainContent = document.querySelector('.main-content');
    
    const WHATSAPP_NUMBER = '5511950508930';

    const flagMap = {
        'Japão': 'https://flagcdn.com/jp.svg',
        'Brasil': 'https://flagcdn.com/br.svg',
        'Inglês': 'https://flagcdn.com/us.svg' // Usando a bandeira dos EUA para "Inglês"
    };

    const cardData = [
        { name: "Charizard VMAX", image: "https://images.pokemontcg.io/swsh4/20_hires.png", price: "1200,00", condition: "Mint", language: "Japão" },
        { name: "Pikachu V", image: "https://images.pokemontcg.io/swsh1/48_hires.png", price: "150,00", condition: "Near Mint", language: "Inglês" },
        { name: "Blastoise V", image: "https://images.pokemontcg.io/swsh4/31_hires.png", price: "550,00", condition: "Near Mint", language: "Brasil" },
        { name: "Vaporeon VMAX", image: "https://images.pokemontcg.io/swsh7/30_hires.png", price: "320,00", condition: "Moderately Played", language: "Inglês" },
        { name: "Venusaur VMAX", image: "https://images.pokemontcg.io/swsh4/117_hires.png", price: "800,00", condition: "Mint", language: "Japão" },
        { name: "Snorlax VMAX", image: "https://images.pokemontcg.io/swsh1/142_hires.png", price: "450,00", condition: "Near Mint", language: "Brasil" },
        { name: "Mewtwo V", image: "https://images.pokemontcg.io/swsh4/192_hires.png", price: "700,00", condition: "Heavily Played", language: "Inglês" },
        { name: "Darkrai & Umbreon-GX", image: "https://images.pokemontcg.io/sm11/214_hires.png", price: "250,00", condition: "Damage", language: "Japão" }
    ];

    const createCardHTML = (card) => {
        const conditionClass = card.condition.replace(/\s+/g, '-').toLowerCase();
        const flagSrc = flagMap[card.language] || ''; // Obtém o URL da bandeira, ou uma string vazia se não encontrar
        
        return `
            <div class="card">
                <img src="${card.image}" alt="Carta de ${card.name}">
                <h3>${card.name}</h3>
                <p class="condition">Condição: <span class="grade ${conditionClass}">${card.condition}</span></p>
                <p class="language">Idioma: ${card.language} <img src="${flagSrc}" alt="Bandeira ${card.language}" class="language-flag"></p>
                <p class="price">R$ ${card.price}</p>
                <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Tenho interesse na carta ${card.name} (${card.condition}, Idioma: ${card.language})." target="_blank" class="buy-button">Comprar no WhatsApp</a>
            </div>
        `;
    };

    const renderCards = (cards, containerId) => {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = cards.map(createCardHTML).join('');
        }
    };

    const featuredCards = cardData.slice(0, 4); 
    const allCards = cardData;

    renderCards(featuredCards, 'featured-cards');
    renderCards(allCards, 'all-cards-container');

    pokeball.classList.add('animate-pokeball');
    setTimeout(() => {
        intro.style.display = 'none';
        mainContent.style.display = 'block';
    }, 2000);

    /* Lógica do Menu Hamburguer */
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    /* Lógica do Carrossel */
    const track = document.querySelector('.carousel-track');
    const dotsNav = document.querySelector('.carousel-nav');
    const dots = Array.from(dotsNav.children);

    let slideIndex = 0;

    const updateCarousel = (index) => {
        const slideWidth = track.firstElementChild.getBoundingClientRect().width;
        track.style.transform = `translateX(-${slideWidth * index}px)`;

        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
    };

    dotsNav.addEventListener('click', e => {
        const clickedDot = e.target.closest('button');
        if (!clickedDot) return;

        const dotIndex = dots.findIndex(dot => dot === clickedDot);
        slideIndex = dotIndex;
        updateCarousel(slideIndex);
    });

    setInterval(() => {
        slideIndex = (slideIndex + 1) % dots.length;
        updateCarousel(slideIndex);
    }, 5000);
});
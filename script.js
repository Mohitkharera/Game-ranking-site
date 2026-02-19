const games = [
    {
        id: 1,
        title: "The Legend of Zelda: Breath of the Wild",
        genre: "Action-Adventure",
        year: 2017,
        rating: 9.7,
        image: "https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/software/switch/70010000000025/7137262b5a64d921e193653f8aa0b722925abc5680380ca0e18a5cfd91697f58",
        featured: true,
        developer: "Nintendo",
        description: "Explore a sprawling open-world Hyrule in Nintendo's award-winning action-adventure masterpiece. Solve puzzles, battle enemies, and uncover secrets in this breathtaking journey."
    },
    {
        id: 2,
        title: "Red Dead Redemption 2",
        genre: "Action-Adventure",
        year: 2018,
        rating: 9.8,
        image: "https://cdn1.epicgames.com/b30b6d1b4dfd4dcc93b5490be5e094e5/offer/RDR2476298253_Epic_Games_Wishlist_RDR2_2560x1440_V01-2560x1440-2a9ebe1f7ee202102555be202d5632ec.jpg",
        featured: true,
        developer: "Rockstar Games",
        description: "Experience the epic tale of Arthur Morgan and the Van der Linde gang in this stunning open-world western adventure set in America's unforgiving heartland."
    },
    {
        id: 3,
        title: "The Witcher 3: Wild Hunt",
        genre: "RPG",
        year: 2015,
        rating: 9.3,
        image: "https://image.api.playstation.com/vulcan/img/rnd/202211/0711/Zofebh6JJmkrqsrnXlQlH7ZZ.png",
        featured: false,
        developer: "CD Projekt Red",
        description: "Embark on a monster-hunting adventure as Geralt of Rivia, a professional monster slayer for hire. Travel through war-ravaged lands in this critically acclaimed RPG."
    },
    {
        id: 4,
        title: "God of War",
        genre: "Action-Adventure",
        year: 2018,
        rating: 9.5,
        image: "https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bi888QTLZYdl7Oi0s.png",
        featured: true,
        developer: "Santa Monica Studio",
        description: "Join Kratos and his son Atreus on an intimate journey through Norse realms, battling gods and monsters while exploring a deeply personal story of fatherhood and legacy."
    },
    {
        id: 5,
        title: "Elden Ring",
        genre: "RPG",
        year: 2022,
        rating: 9.6,
        image: "https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/phvVT0qZfcRms5qDAk0SI3CM.png",
        featured: true,
        developer: "FromSoftware",
        description: "A collaboration between FromSoftware and George R.R. Martin, Elden Ring delivers a fantasy action-RPG set in a vast open world filled with danger, discovery, and epic boss battles."
    },
    {
        id: 6,
        title: "Portal 2",
        genre: "Puzzle",
        year: 2011,
        rating: 9.4,
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/620/header.jpg",
        featured: false,
        developer: "Valve",
        description: "The highly anticipated sequel to the award-winning Portal features new characters, more challenging puzzles, and the same dark humor that made the original a hit."
    },
    {
        id: 7,
        title: "Forza Horizon 5",
        genre: "Racing",
        year: 2021,
        rating: 9.2,
        image: "https://store-images.s-microsoft.com/image/apps.16285.14545186680785719.552c1c1a-6c74-41a4-8c64-47a0d68a6cec.c88c7b92-bc5a-429a-9cfc-ccfb1d695024",
        featured: false,
        developer: "Playground Games",
        description: "Race through a vibrant open world in Mexico with limitless driving action in hundreds of the world's greatest cars in this stunning automotive playground."
    },
    {
        id: 8,
        title: "FIFA 23",
        genre: "Sports",
        year: 2022,
        rating: 8.5,
        image: "https://image.api.playstation.com/vulcan/ap/rnd/202207/0515/MdplT7CuGmM33eKRbgAcP91A.png",
        featured: false,
        developer: "EA Sports",
        description: "Experience the world's game with authentic tournaments, clubs, and players in the most realistic football simulation available."
    },
    {
        id: 9,
        title: "Civilization VI",
        genre: "Strategy",
        year: 2016,
        rating: 9.0,
        image: "https://cdn.cloudflare.steamstatic.com/steam/apps/289070/header.jpg",
        featured: false,
        developer: "Firaxis Games",
        description: "Build and lead your civilization from the Stone Age to the Information Age. Wage war, conduct diplomacy, advance your culture, and go head-to-head with history's greatest leaders."
    },
    {
        id: 10,
        title: "The Sims 4",
        genre: "Simulation",
        year: 2014,
        rating: 8.7,
        image: "https://image.api.playstation.com/vulcan/ap/rnd/202301/3123/yM0eeJui8AFolsIrX75lyOLM.png",
        featured: false,
        developer: "Maxis",
        description: "Create and control people in a virtual world where you can build their homes, develop their relationships, and guide their careers in this life simulation game."
    },
    {
        id: 11,
        title: "Resident Evil 4 Remake",
        genre: "Action-Adventure",
        year: 2023,
        rating: 9.4,
        image: "https://image.api.playstation.com/vulcan/ap/rnd/202210/0706/EVWyZD63pahuh95eKloFaJuC.png",
        featured: true,
        developer: "Capcom",
        description: "A reimagining of the 2005 classic, this remake brings modern gameplay, stunning visuals, and a reimagined storyline while preserving the essence of the original survival horror masterpiece."
    },
    {
        id: 12,
        title: "Minecraft",
        genre: "Simulation",
        year: 2011,
        rating: 9.5,
        image: "https://assets.xboxservices.com/assets/2c/d3/2cd3e3d3-1a79-41bd-9b14-5f6d58c41389.jpg?n=Minecraft_Keyart-Punch-Card_Image-1084_1920x1080.jpg",
        featured: false,
        developer: "Mojang Studios",
        description: "Build anything you can imagine in this sandbox adventure game where you can explore, craft, and create in a procedurally generated world limited only by your creativity."
    }
];

let activeCategory = "all";
let currentGameModal = null;

function createGameCard(game, isFeatured = false) {
    const cardClass = isFeatured ? 'featured-game' : 'col-6 col-md-4 col-lg-3';
    
    return `
        <div class="${cardClass}">
            <div class="card game-card" data-game-id="${game.id}">
                <img src="${game.image}" class="card-img-top" alt="${game.title}" onerror="this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(game.title)}'">
                <div class="rating-badge">${game.rating}/10</div>
                <div class="card-body">
                    <h5 class="card-title">${game.title}</h5>
                    <p class="card-text">
                        ${game.genre} • ${game.year}
                    </p>
                </div>
            </div>
        </div>
    `;
}

function renderFeaturedGames() {
    const featuredGamesContainer = document.getElementById('featuredGames');
    const featuredGames = games.filter(game => game.featured);
    featuredGamesContainer.innerHTML = featuredGames.map(game => createGameCard(game, true)).join('');
    
    addGameCardListeners(featuredGamesContainer);
}

function renderTopRatedGames(category = 'all') {
    const topRatedGamesContainer = document.getElementById('topRatedGames');
    let filteredGames = [...games];
    
    if (category !== 'all') {
        filteredGames = filteredGames.filter(game => game.genre.includes(category));
    }
    
    const topGames = filteredGames
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);
        
    topRatedGamesContainer.innerHTML = topGames.map(game => createGameCard(game)).join('');
    
    addGameCardListeners(topRatedGamesContainer);
}

function renderGamesByCategory(category = 'all') {
    const gamesGrid = document.getElementById('gamesGrid');
    let gamesToRender = [...games];
    
    if (category !== 'all') {
        gamesToRender = gamesToRender.filter(game => game.genre.includes(category));
    }
    
    const searchTerm = document.getElementById('searchInput').value;
    if (searchTerm) {
        gamesToRender = filterGames(gamesToRender, searchTerm);
    }
    
    const sortBy = document.getElementById('sortSelect').value;
    gamesToRender = sortGames(gamesToRender, sortBy);
    
    gamesGrid.innerHTML = gamesToRender.map(game => createGameCard(game)).join('');
    
    addGameCardListeners(gamesGrid);
    
    updateStats(category, searchTerm);
}

function addGameCardListeners(container) {
    const gameCards = container.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('click', function() {
            const gameId = parseInt(this.getAttribute('data-game-id'));
            showGameDetailModal(gameId);
        });
    });
}

function showGameDetailModal(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    const modalHTML = `
        <div class="game-detail-overlay">
            <div class="game-detail-modal">
                <div class="game-detail-close">&times;</div>
                <div class="game-detail-content">
                    <div class="game-detail-header">
                        <img src="${game.image}" class="game-detail-img" alt="${game.title}" onerror="this.src='https://via.placeholder.com/600x300?text=${encodeURIComponent(game.title)}'">
                        <div class="game-detail-info">
                            <h2 class="game-detail-title">${game.title}</h2>
                            <p class="game-detail-developer">${game.developer || 'Unknown Developer'}</p>
                            <div class="game-detail-meta">
                                <span class="game-detail-rating">${game.rating}/10 ★</span>
                                <span class="game-detail-genre">${game.genre}</span>
                                <span class="game-detail-year">${game.year}</span>
                            </div>
                        </div>
                    </div>
                    <div class="game-detail-description">
                        <h3>About this game</h3>
                        <p>${game.description || 'No description available for this game.'}</p>
                    </div>
                    <div class="game-detail-screenshots">
                        <h3>Screenshots</h3>
                        <div class="screenshot-container">
                            <img src="${game.image}" alt="Screenshot 1" class="screenshot">
                            <img src="${game.image}" alt="Screenshot 2" class="screenshot">
                            <img src="${game.image}" alt="Screenshot 3" class="screenshot">
                        </div>
                    </div>
                    <div class="game-detail-actions">
                        <button class="btn-download">Download</button>
                        <button class="btn-wishlist">Add to Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const modalElement = document.createElement('div');
    modalElement.innerHTML = modalHTML;
    document.body.appendChild(modalElement);
    currentGameModal = modalElement;
    
    document.body.classList.add('modal-open');
    
    const closeButton = modalElement.querySelector('.game-detail-close');
    const overlay = modalElement.querySelector('.game-detail-overlay');
    
    closeButton.addEventListener('click', closeGameDetailModal);
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeGameDetailModal();
        }
    });
    
    const downloadButton = modalElement.querySelector('.btn-download');
    const wishlistButton = modalElement.querySelector('.btn-wishlist');
    
    downloadButton.addEventListener('click', function() {
        alert(`Starting download for ${game.title}! (This is a demo - no actual download will occur)`);
    });
    
    wishlistButton.addEventListener('click', function() {
        this.textContent = 'Added to Wishlist';
        this.classList.add('added');
        this.disabled = true;
    });
}

function closeGameDetailModal() {
    if (currentGameModal) {
        document.body.removeChild(currentGameModal);
        currentGameModal = null;
        document.body.classList.remove('modal-open');
    }
}

function updateStats(category, searchTerm = '') {
    let currentGames = [...games];
    
    if (category !== 'all') {
        currentGames = currentGames.filter(game => game.genre.includes(category));
    }
    
    if (searchTerm) {
        currentGames = filterGames(currentGames, searchTerm);
    }
    
    const totalGames = currentGames.length;
    
    const totalRating = currentGames.reduce((sum, game) => sum + game.rating, 0);
    const avgRating = totalGames > 0 ? totalRating / totalGames : 0;
    
    const uniqueGenres = new Set();
    currentGames.forEach(game => {
        const genres = game.genre.split('-');
        genres.forEach(g => uniqueGenres.add(g.trim()));
    });
    
    document.getElementById('totalGames').textContent = totalGames;
    document.getElementById('averageRating').textContent = avgRating.toFixed(1);
    document.getElementById('genreCount').textContent = uniqueGenres.size;
}

function sortGames(games, sortBy) {
    return [...games].sort((a, b) => {
        if (sortBy === 'rating') {
            return b.rating - a.rating;
        } else if (sortBy === 'year') {
            return b.year - a.year;
        } else if (sortBy === 'title') {
            return a.title.localeCompare(b.title);
        }
    });
}

function filterGames(games, searchTerm) {
    if (!searchTerm) return games;
    searchTerm = searchTerm.toLowerCase();
    return games.filter(game => 
        game.title.toLowerCase().includes(searchTerm) ||
        game.genre.toLowerCase().includes(searchTerm) ||
        game.year.toString().includes(searchTerm)
    );
}

function setupScrollToTop() {
    const scrollBtn = document.createElement('div');
    scrollBtn.className = 'scroll-top';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function showLoading(elementId) {
    const element = document.getElementById(elementId);
    element.innerHTML = `
        <div class="loading">
            <div class="loading-spinner"></div>
        </div>
    `;
}

function initPage() {
    setupScrollToTop();
    
    updateStats('all');
    
    showLoading('featuredGames');
    showLoading('topRatedGames');
    showLoading('gamesGrid');
    
    setTimeout(() => {
        renderFeaturedGames();
        renderTopRatedGames();
        renderGamesByCategory('all');
    }, 500);
    
    const categoryButtons = document.querySelectorAll('.btn-category');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            showLoading('topRatedGames');
            showLoading('gamesGrid');
            
            activeCategory = button.dataset.category;
            setTimeout(() => {
                renderGamesByCategory(activeCategory);
                renderTopRatedGames(activeCategory);
            }, 300);
        });
    });
    
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    
    searchInput.addEventListener('input', (e) => {
        showLoading('gamesGrid');
        
        clearTimeout(searchTimeout);
        
        searchTimeout = setTimeout(() => {
            renderGamesByCategory(activeCategory);
        }, 300);
    });
    
    document.getElementById('sortSelect').addEventListener('change', (e) => {
        showLoading('gamesGrid');
        
        setTimeout(() => {
            renderGamesByCategory(activeCategory);
        }, 300);
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && currentGameModal) {
            closeGameDetailModal();
        }
    });
}

document.addEventListener('DOMContentLoaded', initPage);
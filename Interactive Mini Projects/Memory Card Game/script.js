// script.js - Memory Card Game - 13 PAIRS (26 CARDS!)

/********** GAME STATE **********/
let gameState = {
  cards: [],
  moves: 0,
  matches: 0,
  selectedCard: null,
  lockBoard: false,
  theme: 'light',
  gameStarted: false
};

/********** INITIALIZE CARDS - 13 PAIRS! **********/
function createCards() {
  const pairs = [
    // Original 8 pairs
    { icon: '🐶', name: 'DOG', pairId: 1 },
    { icon: '🐱', name: 'CAT', pairId: 2 },
    { icon: '🐭', name: 'MOUSE', pairId: 3 },
    { icon: '🐹', name: 'HAMSTER', pairId: 4 },
    { icon: '🐰', name: 'RABBIT', pairId: 5 },
    { icon: '🦊', name: 'FOX', pairId: 6 },
    { icon: '🐻', name: 'BEAR', pairId: 7 },
    { icon: '🐼', name: 'PANDA', pairId: 8 },
    
    // 5 NEW PAIRS!
    { icon: '🐨', name: 'KOALA', pairId: 9 },
    { icon: '🦁', name: 'LION', pairId: 10 },
    { icon: '🐸', name: 'FROG', pairId: 11 },
    { icon: '🐧', name: 'PENGUIN', pairId: 12 },
    { icon: '🦉', name: 'OWL', pairId: 13 }
  ];
  
  let cards = [];
  pairs.forEach(pair => {
    // Add two cards for each pair
    cards.push({
      id: Math.random().toString(36).substr(2),
      icon: pair.icon,
      name: pair.name,
      pairId: pair.pairId,
      matched: false,
      flipped: false
    });
    cards.push({
      id: Math.random().toString(36).substr(2),
      icon: pair.icon,
      name: pair.name,
      pairId: pair.pairId,
      matched: false,
      flipped: false
    });
  });
  
  // Shuffle cards
  return shuffleArray(cards);
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

/********** TOAST NOTIFICATION **********/
const Toast = {
  show(message, type = 'info') {
    const container = document.querySelector('.toast-container') || (() => {
      const div = document.createElement('div');
      div.className = 'toast-container';
      document.body.appendChild(div);
      return div;
    })();
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
  }
};

/********** MODAL **********/
const Modal = {
  open({ title, content, onConfirm }) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal">
        <h3 style="margin-bottom: 1rem; color: var(--primary);">${title}</h3>
        <div>${content}</div>
        <div class="modal-actions">
          <button class="btn btn-outline" id="modalCancel">Cancel</button>
          <button class="btn" id="modalConfirm">Confirm</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    
    overlay.querySelector('#modalCancel').onclick = () => overlay.remove();
    overlay.querySelector('#modalConfirm').onclick = () => {
      onConfirm?.();
      overlay.remove();
    };
  }
};

/********** UI RENDERER **********/
const UI = {
  app: document.getElementById('app'),
  
  render() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    gameState.theme = theme;
    
    const matchedCount = gameState.cards.filter(c => c.matched).length / 2;
    const totalPairs = 13;
    const progress = (matchedCount / totalPairs) * 100;
    
    this.app.innerHTML = `
      <nav class="navbar">
        <button class="btn btn-outline btn-small" id="sidebarToggle">☰</button>
        <div class="nav-brand">
          🎴 Memory Match
          <span style="font-size: 0.9rem; background: rgba(255,255,255,0.2); padding: 5px 10px; border-radius: 30px;">
            ${matchedCount}/${totalPairs}
          </span>
        </div>
        <div class="nav-search">
          <input type="text" placeholder="🔍 Search ${totalPairs * 2} cards..." id="searchInput">
        </div>
        <div class="nav-actions">
          <button class="btn btn-outline btn-small" id="themeToggle">${theme === 'dark' ? '☀️' : '🌙'}</button>
          <button class="btn btn-outline btn-small" id="resetGameBtn">🔄 New</button>
          <button class="btn btn-outline btn-small" id="shuffleBtn">🎲 Shuffle</button>
        </div>
      </nav>
      
      <div class="main-layout">
        <aside class="sidebar" id="sidebar">
          <ul>
            <li class="active" onclick="window.location='/'">🏠 Game (${totalPairs} pairs)</li>
            <li onclick="UI.showStats()">📊 Stats</li>
            <li onclick="UI.showSettings()">⚙️ Settings</li>
            <li onclick="UI.showHelp()">❓ How to Play</li>
          </ul>
        </aside>
        
        <main class="content-area" id="content">
          <div class="game-header">
            <div class="game-stats">
              <div class="stat-item">
                <span>🎯 Moves:</span>
                <span class="stat-value">${gameState.moves}</span>
              </div>
              <div class="stat-item">
                <span>✅ Matches:</span>
                <span class="stat-value">${matchedCount}/${totalPairs}</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
              </div>
            </div>
          </div>
          
          <div class="cards-grid" id="cardsGrid">
            ${gameState.cards.map(card => `
              <div class="memory-card ${card.flipped || card.matched ? 'flipped' : ''} ${card.matched ? 'matched' : ''}" 
                   data-id="${card.id}">
                <div class="card-front">
                  <span class="card-icon">${card.icon}</span>
                  <span class="card-label">${card.name}</span>
                </div>
                <div class="card-back">?</div>
              </div>
            `).join('')}
          </div>
          
          ${matchedCount === totalPairs ? `
            <div style="text-align: center; margin-top: 2rem; animation: slideUp 0.5s;">
              <h2 style="color: var(--success); font-size: 2rem;">🏆 PERFECT! 🏆</h2>
              <p style="margin: 1rem 0;">You matched all ${totalPairs} pairs in ${gameState.moves} moves!</p>
              <button class="btn" onclick="resetGame()">Play Again</button>
            </div>
          ` : ''}
        </main>
      </div>
      
      <footer class="footer">
        🎮 ${totalPairs * 2} cards · ${totalPairs} pairs · Moves: ${gameState.moves} · Matches: ${matchedCount}/${totalPairs}
      </footer>
    `;
    
    this.attachEvents();
  },
  
  showStats() {
    const stats = JSON.parse(localStorage.getItem('gameStats')) || {
      gamesPlayed: 0,
      bestScore: 999,
      totalMoves: 0,
      perfectGames: 0
    };
    
    const winRate = stats.gamesPlayed > 0 
      ? Math.round((stats.perfectGames / stats.gamesPlayed) * 100) 
      : 0;
    
    document.getElementById('content').innerHTML = `
      <div style="max-width: 600px; margin: 0 auto;">
        <h2 style="color: var(--primary); margin-bottom: 2rem;">📊 Your Statistics (13 Pairs)</h2>
        <div style="background: var(--surface); padding: 2rem; border-radius: 30px;">
          <div style="display: grid; gap: 1rem;">
            <div style="padding: 1.5rem; background: var(--bg); border-radius: 15px;">
              <div style="font-weight: bold; color: var(--text-secondary);">Games Played</div>
              <div style="font-size: 2.5rem; color: var(--primary);">${stats.gamesPlayed}</div>
            </div>
            
            <div style="padding: 1.5rem; background: var(--bg); border-radius: 15px;">
              <div style="font-weight: bold; color: var(--text-secondary);">Best Score (Moves)</div>
              <div style="font-size: 2.5rem; color: var(--success);">${stats.bestScore === 999 ? '-' : stats.bestScore}</div>
            </div>
            
            <div style="padding: 1.5rem; background: var(--bg); border-radius: 15px;">
              <div style="font-weight: bold; color: var(--text-secondary);">Perfect Games</div>
              <div style="font-size: 2.5rem; color: #f1c40f;">${stats.perfectGames}</div>
            </div>
            
            <div style="padding: 1.5rem; background: var(--bg); border-radius: 15px;">
              <div style="font-weight: bold; color: var(--text-secondary);">Win Rate</div>
              <div style="font-size: 2.5rem; color: #e84342;">${winRate}%</div>
            </div>
          </div>
          
          <button class="btn" onclick="UI.render()" style="width: 100%; margin-top: 2rem;">Back to Game</button>
        </div>
      </div>
    `;
  },
  
  showSettings() {
    document.getElementById('content').innerHTML = `
      <div style="max-width: 500px; margin: 0 auto;">
        <h2 style="color: var(--primary); margin-bottom: 2rem;">⚙️ Settings</h2>
        <div style="background: var(--surface); padding: 2rem; border-radius: 30px;">
          <div style="margin-bottom: 2rem;">
            <label style="display: block; margin-bottom: 1rem; font-weight: bold;">Theme</label>
            <select id="themeSelect" style="width: 100%; padding: 1rem; border-radius: 15px; background: var(--bg); color: var(--text-primary); border: 2px solid var(--border);">
              <option value="light">☀️ Light Mode</option>
              <option value="dark">🌙 Dark Mode</option>
            </select>
          </div>
          
          <div style="margin-bottom: 2rem;">
            <label style="display: block; margin-bottom: 1rem; font-weight: bold;">Card Flip Speed</label>
            <select id="speedSelect" style="width: 100%; padding: 1rem; border-radius: 15px; background: var(--bg); color: var(--text-primary); border: 2px solid var(--border);">
              <option value="800">Normal (0.8s)</option>
              <option value="500">Fast (0.5s)</option>
              <option value="1200">Slow (1.2s)</option>
            </select>
          </div>
          
          <button class="btn" id="saveSettings" style="width: 100%;">Save Settings</button>
          <button class="btn btn-outline" onclick="UI.render()" style="width: 100%; margin-top: 1rem;">Back</button>
        </div>
      </div>
    `;
    
    document.getElementById('themeSelect').value = gameState.theme;
    document.getElementById('speedSelect').value = localStorage.getItem('flipSpeed') || '800';
    
    document.getElementById('saveSettings').onclick = () => {
      const theme = document.getElementById('themeSelect').value;
      const speed = document.getElementById('speedSelect').value;
      
      gameState.theme = theme;
      localStorage.setItem('theme', theme);
      localStorage.setItem('flipSpeed', speed);
      
      document.documentElement.setAttribute('data-theme', theme);
      Toast.show('Settings saved!', 'success');
    };
  },
  
  showHelp() {
    document.getElementById('content').innerHTML = `
      <div style="max-width: 600px; margin: 0 auto;">
        <h2 style="color: var(--primary); margin-bottom: 2rem;">❓ How to Play</h2>
        <div style="background: var(--surface); padding: 2rem; border-radius: 30px;">
          <div style="margin-bottom: 2rem;">
            <h3 style="color: var(--primary); margin-bottom: 1rem;">🎯 Objective</h3>
            <p>Find all 13 matching pairs of cards. There are 26 cards total!</p>
          </div>
          
          <div style="margin-bottom: 2rem;">
            <h3 style="color: var(--primary); margin-bottom: 1rem;">📝 Rules</h3>
            <ul style="list-style: none; padding: 0;">
              <li style="margin-bottom: 0.8rem; display: flex; gap: 1rem;">
                <span>1️⃣</span> Click any card to flip it
              </li>
              <li style="margin-bottom: 0.8rem; display: flex; gap: 1rem;">
                <span>2️⃣</span> Click another card to find its match
              </li>
              <li style="margin-bottom: 0.8rem; display: flex; gap: 1rem;">
                <span>3️⃣</span> Match all pairs to win!
              </li>
            </ul>
          </div>
          
          <div style="margin-bottom: 2rem;">
            <h3 style="color: var(--primary); margin-bottom: 1rem;">🎮 Features</h3>
            <ul style="list-style: none; padding: 0;">
              <li style="margin-bottom: 0.5rem;">✓ 13 different animal pairs</li>
              <li style="margin-bottom: 0.5rem;">✓ Search to find specific cards</li>
              <li style="margin-bottom: 0.5rem;">✓ Dark/Light mode</li>
              <li style="margin-bottom: 0.5rem;">✓ Track your best score</li>
            </ul>
          </div>
          
          <button class="btn" onclick="UI.render()" style="width: 100%;">Start Playing!</button>
        </div>
      </div>
    `;
  },
  
  attachEvents() {
    // Sidebar toggle
    document.getElementById('sidebarToggle').onclick = () => {
      document.getElementById('sidebar').classList.toggle('hidden');
    };
    
    // Theme toggle
    document.getElementById('themeToggle').onclick = () => {
      const newTheme = gameState.theme === 'light' ? 'dark' : 'light';
      gameState.theme = newTheme;
      localStorage.setItem('theme', newTheme);
      document.documentElement.setAttribute('data-theme', newTheme);
      this.render();
    };
    
    // Reset game
    document.getElementById('resetGameBtn').onclick = () => {
      Modal.open({
        title: 'Reset Game',
        content: 'Start a new game? Your progress will be lost.',
        onConfirm: () => {
          resetGame();
          this.render();
          Toast.show('New game started with 13 pairs!', 'success');
        }
      });
    };
    
    // Shuffle button
    document.getElementById('shuffleBtn').onclick = () => {
      if (gameState.moves > 0) {
        Modal.open({
          title: 'Shuffle Cards',
          content: 'Reshuffle the remaining cards? This will reset your progress.',
          onConfirm: () => {
            resetGame();
            this.render();
            Toast.show('Cards reshuffled!', 'info');
          }
        });
      }
    };
    
    // Search
    document.getElementById('searchInput').addEventListener('input', (e) => {
      filterCards(e.target.value.toLowerCase());
    });
    
    // Card clicks
    document.querySelectorAll('.memory-card').forEach(card => {
      card.addEventListener('click', () => handleCardClick(card.dataset.id));
    });
  }
};

/********** GAME LOGIC **********/
function handleCardClick(cardId) {
  if (gameState.lockBoard) return;
  
  const card = gameState.cards.find(c => c.id === cardId);
  if (!card || card.matched || card.flipped) return;
  
  // Flip card
  card.flipped = true;
  
  // First card selected
  if (!gameState.selectedCard) {
    gameState.selectedCard = card;
    UI.render();
    return;
  }
  
  // Second card selected
  gameState.moves++;
  
  // Check for match
  if (gameState.selectedCard.pairId === card.pairId) {
    // Match found
    card.matched = true;
    gameState.selectedCard.matched = true;
    gameState.matches++;
    gameState.selectedCard = null;
    
    // Check win (13 pairs)
    if (gameState.matches === 13) {
      handleWin();
    }
    
    Toast.show('🎉 Match found!', 'success');
    UI.render();
  } else {
    // No match
    gameState.lockBoard = true;
    UI.render();
    
    // Get flip speed from settings
    const flipSpeed = parseInt(localStorage.getItem('flipSpeed') || '800');
    
    // Flip back after delay
    setTimeout(() => {
      card.flipped = false;
      gameState.selectedCard.flipped = false;
      gameState.selectedCard = null;
      gameState.lockBoard = false;
      UI.render();
    }, flipSpeed);
  }
}

function handleWin() {
  // Update stats
  const stats = JSON.parse(localStorage.getItem('gameStats')) || {
    gamesPlayed: 0,
    bestScore: 999,
    totalMoves: 0,
    perfectGames: 0
  };
  
  stats.gamesPlayed++;
  stats.totalMoves += gameState.moves;
  
  if (gameState.moves < stats.bestScore) {
    stats.bestScore = gameState.moves;
  }
  
  // Check for perfect game (minimum possible moves is 13)
  if (gameState.moves === 13) {
    stats.perfectGames++;
    Toast.show('🏆 PERFECT GAME! 🏆', 'success');
  }
  
  localStorage.setItem('gameStats', JSON.stringify(stats));
  
  // Show win message
  setTimeout(() => {
    Modal.open({
      title: '🏆 YOU WIN! 🏆',
      content: `Congratulations! You matched all 13 pairs in ${gameState.moves} moves!`,
      onConfirm: () => {
        resetGame();
        UI.render();
      }
    });
  }, 500);
}

function resetGame() {
  gameState = {
    cards: createCards(),
    moves: 0,
    matches: 0,
    selectedCard: null,
    lockBoard: false,
    theme: gameState.theme,
    gameStarted: true
  };
}

function filterCards(searchTerm) {
  if (!searchTerm) {
    UI.render();
    return;
  }
  
  const filtered = gameState.cards.filter(c => 
    c.name.toLowerCase().includes(searchTerm)
  );
  
  const grid = document.getElementById('cardsGrid');
  if (grid) {
    if (filtered.length === 0) {
      grid.innerHTML = '<div class="empty-state">🔍 No matching cards found</div>';
    } else {
      grid.innerHTML = filtered.map(card => `
        <div class="memory-card ${card.flipped || card.matched ? 'flipped' : ''} ${card.matched ? 'matched' : ''}" 
             data-id="${card.id}">
          <div class="card-front">
            <span class="card-icon">${card.icon}</span>
            <span class="card-label">${card.name}</span>
          </div>
          <div class="card-back">?</div>
        </div>
      `).join('');
      
      // Re-attach events
      document.querySelectorAll('.memory-card').forEach(card => {
        card.addEventListener('click', () => handleCardClick(card.dataset.id));
      });
    }
  }
}

/********** INITIALIZE GAME **********/
// Load theme
gameState.theme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', gameState.theme);

// Create cards (26 cards - 13 pairs)
gameState.cards = createCards();

// Render game
UI.render();
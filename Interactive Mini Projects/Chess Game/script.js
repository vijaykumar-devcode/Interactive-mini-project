// script.js - Chess Game NO SCROLL, NO COORDINATES
class ChessGame {
    constructor() {
        this.board = Array(8).fill().map(() => Array(8).fill(null));
        this.currentPlayer = 'white';
        this.selectedSquare = null;
        this.validMoves = [];
        this.captured = { white: [], black: [] };
        this.moves = [];
        this.gameActive = true;
        
        // Timers
        this.whiteTime = 900;
        this.blackTime = 900;
        this.timerInterval = null;
        
        // DOM Elements
        this.boardEl = document.getElementById('chessBoard');
        this.whiteTimeEl = document.getElementById('whiteTime');
        this.blackTimeEl = document.getElementById('blackTime');
        this.whitePlayerEl = document.getElementById('whitePlayer');
        this.blackPlayerEl = document.getElementById('blackPlayer');
        this.statusMsg = document.getElementById('statusMessage');
        this.whiteTaken = document.getElementById('whiteTaken');
        this.blackTaken = document.getElementById('blackTaken');
        this.movesContainer = document.getElementById('movesContainer');
        this.moveCount = document.getElementById('moveCount');
        this.totalMovesStat = document.getElementById('totalMovesStat');
        this.positionStat = document.getElementById('positionStat');
        
        // Buttons
        document.getElementById('newGameBtn').addEventListener('click', () => this.resetGame());
        document.getElementById('rulesBtn').addEventListener('click', () => this.showRules());
        document.getElementById('closeModalBtn').addEventListener('click', () => this.hideRules());
        document.getElementById('gotItBtn').addEventListener('click', () => this.hideRules());
        
        // Modal
        this.modal = document.getElementById('rulesModal');
        
        this.setupBoard();
        this.render();
        this.startTimer();
    }
    
    setupBoard() {
        // Black pieces
        const blackPieces = ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'];
        for (let i = 0; i < 8; i++) {
            this.board[0][i] = { type: ['rook','knight','bishop','queen','king','bishop','knight','rook'][i], color: 'black', symbol: blackPieces[i] };
            this.board[1][i] = { type: 'pawn', color: 'black', symbol: '♟' };
        }
        
        // White pieces
        const whitePieces = ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖'];
        for (let i = 0; i < 8; i++) {
            this.board[6][i] = { type: 'pawn', color: 'white', symbol: '♙' };
            this.board[7][i] = { type: ['rook','knight','bishop','queen','king','bishop','knight','rook'][i], color: 'white', symbol: whitePieces[i] };
        }
    }
    
    render() {
        this.boardEl.innerHTML = '';
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const square = document.createElement('div');
                square.className = `square ${(row + col) % 2 === 0 ? 'light' : 'dark'}`;
                square.dataset.row = row;
                square.dataset.col = col;
                
                const piece = this.board[row][col];
                if (piece) {
                    const pieceSpan = document.createElement('span');
                    pieceSpan.className = `piece ${piece.color}`;
                    pieceSpan.textContent = piece.symbol;
                    square.appendChild(pieceSpan);
                }
                
                if (this.selectedSquare && this.selectedSquare.row === row && this.selectedSquare.col === col) {
                    square.classList.add('selected');
                }
                
                if (this.validMoves.some(m => m.row === row && m.col === col)) {
                    square.classList.add('valid');
                    if (this.board[row][col]) square.classList.add('capture');
                }
                
                square.addEventListener('click', () => this.handleClick(row, col));
                this.boardEl.appendChild(square);
            }
        }
        
        // Update active player
        if (this.currentPlayer === 'white') {
            this.whitePlayerEl.classList.add('active');
            this.blackPlayerEl.classList.remove('active');
        } else {
            this.blackPlayerEl.classList.add('active');
            this.whitePlayerEl.classList.remove('active');
        }
    }
    
    handleClick(row, col) {
        if (!this.gameActive) return;
        
        const piece = this.board[row][col];
        
        if (this.selectedSquare && this.validMoves.some(m => m.row === row && m.col === col)) {
            this.movePiece(this.selectedSquare.row, this.selectedSquare.col, row, col);
            this.selectedSquare = null;
            this.validMoves = [];
        } else if (piece && piece.color === this.currentPlayer) {
            this.selectedSquare = { row, col };
            this.validMoves = this.getMoves(row, col);
        } else {
            this.selectedSquare = null;
            this.validMoves = [];
        }
        
        this.render();
    }
    
    getMoves(row, col) {
        const piece = this.board[row][col];
        if (!piece) return [];
        
        const moves = [];
        const dirs = {
            rook: [[0,1],[1,0],[0,-1],[-1,0]],
            knight: [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],
            bishop: [[-1,-1],[-1,1],[1,-1],[1,1]],
            queen: [[0,1],[1,0],[0,-1],[-1,0],[-1,-1],[-1,1],[1,-1],[1,1]],
            king: [[0,1],[1,0],[0,-1],[-1,0],[-1,-1],[-1,1],[1,-1],[1,1]]
        };
        
        if (piece.type === 'pawn') {
            const d = piece.color === 'white' ? -1 : 1;
            const start = piece.color === 'white' ? 6 : 1;
            
            if (!this.board[row + d]?.[col]) {
                moves.push({ row: row + d, col });
                if (row === start && !this.board[row + 2*d]?.[col]) {
                    moves.push({ row: row + 2*d, col });
                }
            }
            
            [-1, 1].forEach(dc => {
                const nr = row + d;
                const nc = col + dc;
                if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                    const target = this.board[nr][nc];
                    if (target && target.color !== piece.color) {
                        moves.push({ row: nr, col: nc });
                    }
                }
            });
        } else {
            const pieceDirs = dirs[piece.type];
            if (pieceDirs) {
                pieceDirs.forEach(([dr, dc]) => {
                    let nr = row + dr;
                    let nc = col + dc;
                    
                    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                        const target = this.board[nr][nc];
                        if (!target) {
                            moves.push({ row: nr, col: nc });
                        } else {
                            if (target.color !== piece.color) moves.push({ row: nr, col: nc });
                            break;
                        }
                        nr += dr;
                        nc += dc;
                    }
                });
            }
        }
        
        return moves;
    }
    
    movePiece(fr, fc, tr, tc) {
        const piece = this.board[fr][fc];
        const target = this.board[tr][tc];
        
        if (target) {
            this.captured[this.currentPlayer === 'white' ? 'black' : 'white'].push(target.symbol);
            this.updateCaptured();
        }
        
        this.board[tr][tc] = piece;
        this.board[fr][fc] = null;
        
        // Add to move log
        const moveNum = this.moves.length + 1;
        const moveText = `${piece.symbol} ${String.fromCharCode(97 + fc)}${8-fr} → ${String.fromCharCode(97 + tc)}${8-tr}`;
        this.moves.unshift(moveText);
        this.updateMoves();
        
        this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white';
        this.statusMsg.textContent = this.currentPlayer === 'white' ? "White's turn" : "Black's turn";
        
        // Update stats
        this.positionStat.textContent = this.getPositionAdvantage();
    }
    
    updateCaptured() {
        this.whiteTaken.textContent = this.captured.white.join(' ');
        this.blackTaken.textContent = this.captured.black.join(' ');
    }
    
    updateMoves() {
        this.movesContainer.innerHTML = this.moves.map((m, i) => 
            `<div class="move-item">${this.moves.length - i}. ${m}</div>`
        ).join('');
        this.moveCount.textContent = this.moves.length;
        this.totalMovesStat.textContent = this.moves.length;
    }
    
    getPositionAdvantage() {
        const diff = this.captured.white.length - this.captured.black.length;
        if (diff > 0) return 'White +' + diff;
        if (diff < 0) return 'Black +' + Math.abs(diff);
        return 'Equal';
    }
    
    startTimer() {
        this.timerInterval = setInterval(() => {
            if (!this.gameActive) return;
            
            if (this.currentPlayer === 'white') {
                this.whiteTime--;
                this.formatTime('white');
                if (this.whiteTime <= 0) this.endGame('black');
            } else {
                this.blackTime--;
                this.formatTime('black');
                if (this.blackTime <= 0) this.endGame('white');
            }
        }, 1000);
    }
    
    formatTime(color) {
        const time = color === 'white' ? this.whiteTime : this.blackTime;
        const mins = Math.floor(time / 60);
        const secs = time % 60;
        const el = color === 'white' ? this.whiteTimeEl : this.blackTimeEl;
        el.textContent = `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;
    }
    
    endGame(winner) {
        this.gameActive = false;
        clearInterval(this.timerInterval);
        this.statusMsg.textContent = `${winner === 'white' ? 'White' : 'Black'} wins!`;
    }
    
    resetGame() {
        this.board = Array(8).fill().map(() => Array(8).fill(null));
        this.currentPlayer = 'white';
        this.selectedSquare = null;
        this.validMoves = [];
        this.captured = { white: [], black: [] };
        this.moves = [];
        this.gameActive = true;
        this.whiteTime = 900;
        this.blackTime = 900;
        
        this.setupBoard();
        this.whiteTimeEl.textContent = '15:00';
        this.blackTimeEl.textContent = '15:00';
        this.statusMsg.textContent = "White's turn";
        this.whiteTaken.textContent = '';
        this.blackTaken.textContent = '';
        this.movesContainer.innerHTML = '<div class="move-item">Game started</div>';
        this.moveCount.textContent = '0';
        this.totalMovesStat.textContent = '0';
        this.positionStat.textContent = 'Equal';
        
        this.render();
        
        clearInterval(this.timerInterval);
        this.startTimer();
    }
    
    showRules() {
        this.modal.classList.add('show');
    }
    
    hideRules() {
        this.modal.classList.remove('show');
    }
}

// Start game
document.addEventListener('DOMContentLoaded', () => {
    new ChessGame();
});
let solutions = [];
let solutionIndex = 0;

function solveNQueens() {
    const n = parseInt(document.getElementById('nValue').value);
    if (n < 1 || n > 12) {
        alert('Please enter a value between 1 and 12');
        return;
    }

    solutions = [];
    solutionIndex = 0;
    
    // Initialize the board
    const board = new Array(n);
    for (let i = 0; i < n; i++) {
        board[i] = new Array(n).fill(0);
    }

    // Solve the problem
    solveNQueensUtil(board, 0, n);
    
    if (solutions.length === 0) {
        document.getElementById('solutionCount').textContent = 'No solution exists for N = ' + n;
        document.getElementById('board').innerHTML = '';
        return;
    }

    // Display the first solution
    displayBoard(solutions[0]);
    
    // Update solution count
    document.getElementById('solutionCount').textContent = 
        `Solution ${solutionIndex + 1} of ${solutions.length}`;
    
    // Add navigation buttons if there are multiple solutions
    if (solutions.length > 1) {
        addNavigationButtons();
    } else {
        removeNavigationButtons();
    }
}

function solveNQueensUtil(board, col, n) {
    if (col >= n) {
        // Found a solution, save it
        const solution = [];
        for (let i = 0; i < n; i++) {
            solution.push([...board[i]]);
        }
        solutions.push(solution);
        return true;
    }

    let res = false;
    for (let i = 0; i < n; i++) {
        if (isSafe(board, i, col, n)) {
            board[i][col] = 1;
            res = solveNQueensUtil(board, col + 1, n) || res;
            board[i][col] = 0; // Backtrack
        }
    }
    return res;
}

function isSafe(board, row, col, n) {
    // Check this row on left side
    for (let i = 0; i < col; i++) {
        if (board[row][i] === 1) return false;
    }

    // Check upper diagonal on left side
    for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
        if (board[i][j] === 1) return false;
    }

    // Check lower diagonal on left side
    for (let i = row, j = col; j >= 0 && i < n; i++, j--) {
        if (board[i][j] === 1) return false;
    }

    return true;
}

function displayBoard(board) {
    const n = board.length;
    const boardElement = document.getElementById('board');
    boardElement.style.setProperty('--n', n);
    boardElement.innerHTML = '';

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            
            // Alternate cell colors
            if ((i + j) % 2 === 0) {
                cell.classList.add('white');
            } else {
                cell.classList.add('black');
            }
            
            // Add queen if present
            if (board[i][j] === 1) {
                cell.classList.add('queen');
            }
            
            boardElement.appendChild(cell);
        }
    }
}

function addNavigationButtons() {
    const container = document.querySelector('.container');
    
    // Remove existing buttons if any
    removeNavigationButtons();
    
    const navDiv = document.createElement('div');
    navDiv.className = 'navigation-buttons';
    navDiv.style.marginTop = '10px';
    
    const prevButton = document.createElement('button');
    prevButton.textContent = 'Previous';
    prevButton.onclick = showPreviousSolution;
    prevButton.style.marginRight = '10px';
    
    const nextButton = document.createElement('button');
    nextButton.textContent = 'Next';
    nextButton.onclick = showNextSolution;
    
    navDiv.appendChild(prevButton);
    navDiv.appendChild(nextButton);
    
    // Insert after the board
    const board = document.getElementById('board');
    container.insertBefore(navDiv, board.nextSibling);
}

function removeNavigationButtons() {
    const existingNav = document.querySelector('.navigation-buttons');
    if (existingNav) {
        existingNav.remove();
    }
}

function showNextSolution() {
    if (solutions.length === 0) return;
    
    solutionIndex = (solutionIndex + 1) % solutions.length;
    displayBoard(solutions[solutionIndex]);
    document.getElementById('solutionCount').textContent = 
        `Solution ${solutionIndex + 1} of ${solutions.length}`;
}

function showPreviousSolution() {
    if (solutions.length === 0) return;
    
    solutionIndex = (solutionIndex - 1 + solutions.length) % solutions.length;
    displayBoard(solutions[solutionIndex]);
    document.getElementById('solutionCount').textContent = 
        `Solution ${solutionIndex + 1} of ${solutions.length}`;
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        showNextSolution();
    } else if (e.key === 'ArrowLeft') {
        showPreviousSolution();
    }
});

// Initialize with default value
window.onload = solveNQueens;

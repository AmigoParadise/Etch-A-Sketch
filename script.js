const gridContainer = document.getElementById('grid-container');
const resetBtn = document.getElementById('reset-grid');
const changeSizeBtn = document.getElementById('change-size');

let gridSize = 16; // Default grid size

function createGrid(size) {
    gridContainer.innerHTML = ''; // Clear existing grid
    gridContainer.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    gridContainer.style.gridTemplateRows = `repeat(${size}, 1fr)`;

    for (let i = 0; i < size * size; i++) {
        const gridSquare = document.createElement('div');
        gridSquare.classList.add('grid-square');
        gridSquare.addEventListener('mouseover', () => {
            gridSquare.classList.add('hovered');
        });
        gridContainer.appendChild(gridSquare);
    }
}

function resetGrid() {
    const gridSquares = document.querySelectorAll('.grid-square');
    gridSquares.forEach(square => {
        square.classList.remove('hovered');
    });
}

function changeGridSize() {
    let newSize = prompt('Enter new grid size (e.g., 16 for 16x16, max 100):');
    newSize = parseInt(newSize);

    if (newSize && newSize > 0 && newSize <= 100) {
        gridSize = newSize;
        createGrid(gridSize);
    } else {
        alert('Invalid input. Please enter a number between 1 and 100.');
    }
}

// Initial grid creation
createGrid(gridSize);

// Event listeners for buttons
resetBtn.addEventListener('click', resetGrid);
changeSizeBtn.addEventListener('click', changeGridSize);
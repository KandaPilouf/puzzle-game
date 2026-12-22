/**
 * Taquin Puzzle Game
 */
(() => {
  // Wait for the DOM to be fully loaded before running the main function
  document.addEventListener('DOMContentLoaded', () => {
    const start_btn = document.querySelector('#btn-start');
    const size_btns = document.querySelectorAll('.btn-secondary[data-size]');
    const board_grid = document.querySelector('.board-grid');
    const board = document.querySelector('.board');
    let SIZE = Number(board.dataset.size);
    let draggedTile = null;
    const makeWinBoard = () =>
      Array.from({ length: SIZE * SIZE }, (_, i) =>
        i + 1 === SIZE * SIZE ? '' : String(i + 1),
      );
    let win_board = makeWinBoard();
    const win_message = document.querySelector('.win');
    const play_again_btn = document.querySelector('.btn-win');

    const showCounter = document.querySelector('.stat-moves .stat-value');
    let movesCounter = null;

    const showTime = document.querySelector('.stat-time .stat-value');
    let startedAt = null;
    let timerId = null;

    const createNewTile = (num) => {
      const tile = document.createElement('div');
      tile.className = 'grid-tile';
      tile.textContent = num || '';
      return tile;
    };

    const getNeighbours = (index) => {
      const row = Math.floor(index / SIZE);
      const col = index % SIZE;
      const neighbours = [];

      if (row > 0) neighbours.push(index - SIZE);
      if (row < SIZE - 1) neighbours.push(index + SIZE);
      if (col > 0) neighbours.push(index - 1);
      if (col < SIZE - 1) neighbours.push(index + 1);

      return neighbours;
    };

    const shuffle = (tiles, moves = 3) => {
      let empty = tiles.indexOf(0);
      for (let n = 0; n < moves; n++) {
        const neighbours = getNeighbours(empty);
        const pick = neighbours[Math.floor(Math.random() * neighbours.length)];
        [tiles[empty], tiles[pick]] = [tiles[pick], tiles[empty]];
        empty = pick;
      }
    };

    const checkWin = () => {
      const current_grid = Array.from(board_grid.children).map(
        (tile) => tile.textContent,
      );

      if (current_grid.join(',') === win_board.join(',')) {
        win_message.removeAttribute('hidden');
        clearInterval(timerId);
      }
    };

    const updateDraggableTiles = () => {
      const cells = Array.from(board_grid.children);
      const emptyIndex = cells.findIndex((cell) => cell.textContent === '');
      const movable = getNeighbours(emptyIndex);

      cells.forEach((cell, index) => {
        const isMovable = movable.includes(index);
        cell.classList.toggle('is-draggable', isMovable);
        cell.draggable = isMovable;
      });
    };

    const starGame = () => {
      const tiles = Array.from(
        { length: SIZE * SIZE },
        (_, i) => (i + 1) % (SIZE * SIZE),
      );
      shuffle(tiles);

      board_grid.replaceChildren(...tiles.map(createNewTile));
      win_message.hidden = true;
      updateDraggableTiles();

      movesCounter = 0;
      showCounter.innerHTML = movesCounter;

      clearInterval(timerId);
      startedAt = Date.now();
      showTime.textContent = '00:00';
      timerId = setInterval(updateTime, 1000);
    };

    const updateTime = () => {
      const seconds = Math.floor((Date.now() - startedAt) / 1000);
      const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
      const ss = String(seconds % 60).padStart(2, '0');
      showTime.textContent = `${mm}:${ss}`;
    };

    size_btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        SIZE = Number(btn.dataset.size);
        board.dataset.size = SIZE;
        board_grid.style.setProperty('--size', SIZE);
        win_board = makeWinBoard();
        starGame();
      });
    });

    // small helper
    // if the tile exists => checks if its empty

    const isEmptyTile = (tile) => tile?.textContent === '';

    start_btn.addEventListener('click', starGame);
    play_again_btn.addEventListener('click', starGame);

    board_grid.addEventListener('dragstart', (event) => {
      draggedTile = event.target.closest('.grid-tile');

      if (!draggedTile) return;
      event.dataTransfer.setData('text/plain', ''); // Firefox needs data to start a drag
    });

    board_grid.addEventListener('dragover', (event) => {
      const tile = event.target.closest('.grid-tile');
      if (!draggedTile || !isEmptyTile(tile)) return;

      event.preventDefault(); // allow the drop
      tile.classList.add('is-drop-target');
    });

    board_grid.addEventListener('dragleave', (event) => {
      event.target.closest('.grid-tile')?.classList.remove('is-drop-target');
    });

    board_grid.addEventListener('drop', (event) => {
      const target = event.target.closest('.grid-tile');
      if (!draggedTile || !isEmptyTile(target)) return;

      const cells = Array.from(board_grid.children);
      const from = cells.indexOf(draggedTile);
      const to = cells.indexOf(target);

      if (getNeighbours(to).includes(from)) {
        // swap content, classes and draggable so the "empty" marker moves too
        [draggedTile.textContent, target.textContent] = [
          target.textContent,
          draggedTile.textContent,
        ];
        updateDraggableTiles();
        checkWin();
        movesCounter += 1;
        showCounter.innerHTML = movesCounter;
        console.log(movesCounter);
      }
    });

    board_grid.addEventListener('dragend', () => {
      draggedTile = null;
      board_grid
        .querySelector('.is-drop-target')
        ?.classList.remove('is-drop-target');
    });
  });

  // Handle unmanaged errors
  window.onerror = (message, source, lineno, colno, error) => {
    console.error(message, source, lineno, colno, error);
    alert('An error occurred, please accept our apologies.');
  };
})();

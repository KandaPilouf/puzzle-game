/**
 * Taquin Puzzle Game
 */
(() => {
  // Wait for the DOM to be fully loaded before running the main function
  document.addEventListener('DOMContentLoaded', () => {
    const start_btn = document.querySelector('#btn-start');

    const createNewTile = (num) => {
      const tile = document.createElement('div');
      tile.className = 'grid-tile';
      tile.textContent = num || '';

      if(tile.textContent === ''){
        tile.classList.add("is-drop-target");
      }
      return tile;
    };

    const shuffle = (tiles, SIZE, moves = 200) => {
      let empty = tiles.indexOf(0);
      for (let n = 0; n < moves; n++) {
        const r = Math.floor(empty / SIZE),
          c = empty % SIZE;
        const neighbours = [];
        if (r > 0) neighbours.push(empty - SIZE);
        if (r < SIZE - 1) neighbours.push(empty + SIZE);
        if (c > 0) neighbours.push(empty - 1);
        if (c < SIZE - 1) neighbours.push(empty + 1);

        const pick = neighbours[Math.floor(Math.random() * neighbours.length)];
        [tiles[empty], tiles[pick]] = [tiles[pick], tiles[empty]];
        empty = pick;
      }
    };

    start_btn.addEventListener('click', () => {
      const grid = document.querySelector('.board-grid');
      const SIZE = 4;
      const tiles = Array.from(
        { length: SIZE * SIZE },
        (_, i) => (i + 1) % (SIZE * SIZE),
      );

      // clears the grid
      grid.replaceChildren();

      shuffle(tiles, SIZE);

      tiles.forEach((tile) => {
        grid.appendChild(createNewTile(tile));
      });

    });
  });

  // Handle unmanaged errors
  window.onerror = (message, source, lineno, colno, error) => {
    console.error(message, source, lineno, colno, error);
    alert('An error occurred, please accept our apologies.');
  };
})();

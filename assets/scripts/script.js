/**
 * Taquin Puzzle Game
 */
(() => {
  // Wait for the DOM to be fully loaded before running the main function
  document.addEventListener("DOMContentLoaded", () => {
    const start_btn = document.querySelector("#btn-start");
    const SIZE = 4;
    const board_grid = document.querySelector(".board-grid");
    let draggedTile = null;
    const win_board = Array.from({ length: SIZE * SIZE }, (_, i) =>
      i + 1 === SIZE * SIZE ? "" : String(i + 1),
    );
    const win_message = document.querySelector(".win");

    const createNewTile = (num) => {
      const tile = document.createElement("div");
      tile.draggable = true;
      tile.className = "grid-tile";
      tile.textContent = num || "";

      if (tile.textContent === "") {
        tile.classList.add("is-drop-target");
        tile.draggable = false;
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

    const checkWin = () => {
      const current_grid = Array.from(board_grid.children).map(
        (tile) => tile.textContent,
      );

      if (current_grid.join(",") === win_board.join(",")) {
        win_message.hidden = false;
      }
    };

    start_btn.addEventListener("click", () => {
      const tiles = Array.from(
        { length: SIZE * SIZE },
        (_, i) => (i + 1) % (SIZE * SIZE),
      );

      // clears the grid
      board_grid.replaceChildren();
      win_message.hidden = true;

      shuffle(tiles, SIZE);

      tiles.forEach((tile) => {
        board_grid.appendChild(createNewTile(tile));
      });
    });

    board_grid.addEventListener("dragstart", (event) => {
      draggedTile = event.target.closest(".grid-tile");

      if (!draggedTile) return;
      event.dataTransfer.setData("text/plain", ""); // Firefox needs data to start a drag
    });

    board_grid.addEventListener("dragover", (event) => {
      if (event.target.closest(".is-drop-target")) event.preventDefault();
    });

    board_grid.addEventListener("drop", (event) => {
      const target = event.target.closest(".is-drop-target");
      if (!target || !draggedTile) return;

      const cells = Array.from(board_grid.children);

      const from = cells.indexOf(draggedTile);
      const to = cells.indexOf(target);
      const dist =
        Math.abs(Math.floor(from / SIZE) - Math.floor(to / SIZE)) +
        Math.abs((from % SIZE) - (to % SIZE));

      if (dist === 1) {
        // swap content, classes and draggable so the "empty" marker moves too
        [draggedTile.textContent, target.textContent] = [
          target.textContent,
          draggedTile.textContent,
        ];
        [draggedTile.className, target.className] = [
          target.className,
          draggedTile.className,
        ];
        [draggedTile.draggable, target.draggable] = [
          target.draggable,
          draggedTile.draggable,
        ];
      }
      draggedTile = null;

      checkWin();
    });
  });

  // Handle unmanaged errors
  window.onerror = (message, source, lineno, colno, error) => {
    console.error(message, source, lineno, colno, error);
    alert("An error occurred, please accept our apologies.");
  };
})();

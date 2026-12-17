
export class Chess {
  constructor() {
    this.reset();
  }

  reset() {
    // this.position = [
    //   ["r","n","b","q","k","b","n","r"],
    //   ["p","p","p","p","p","p","p","p"],
    //   [null,null,null,null,null,null,null,null],
    //   [null,null,null,null,null,null,null,null],
    //   [null,null,null,null,null,null,null,null],
    //   [null,null,null,null,null,null,null,null],
    //   ["P","P","P","P","P","P","P","P"],
    //   ["R","N","B","Q","K","B","N","R"]
    // ];

    this.currentTurn = "w";
    this.over = false;
  }

  board() {
    return this.position.map(row =>
      row.map(piece => {
        if (!piece) return null;

        return {
          type: piece.toLowerCase(),
          color: piece === piece.toUpperCase() ? "w" : "b"
        };
      })
    );
  }

  turn() {
    return this.currentTurn;
  }

  inside(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  isEnemy(piece, color) {
    if (!piece) return false;

    return color === "w"
      ? piece === piece.toLowerCase()
      : piece === piece.toUpperCase();
  }

  isOwn(piece, color) {
    if (!piece) return false;

    return color === "w"
      ? piece === piece.toUpperCase()
      : piece === piece.toLowerCase();
  }

  findKing(color) {
    const king = color === "w" ? "K" : "k";

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (this.position[r][c] === king) {
          return [r, c];
        }
      }
    }

    return null;
  }

  isAttacked(row, col, byColor) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = this.position[r][c];

        if (!piece || !this.isOwn(piece, byColor)) continue;

        const type = piece.toLowerCase();
        const dr = row - r;
        const dc = col - c;

        if (type === "p") {
          const direction = byColor === "w" ? -1 : 1;

          if (dr === direction && Math.abs(dc) === 1) {
            return true;
          }
        }

        if (type === "n") {
          if (
            (Math.abs(dr) === 2 && Math.abs(dc) === 1) ||
            (Math.abs(dr) === 1 && Math.abs(dc) === 2)
          ) return true;
        }

        if (type === "k") {
          if (Math.abs(dr) <= 1 && Math.abs(dc) <= 1 &&
              (dr !== 0 || dc !== 0)) return true;
        }

        if (type === "r" || type === "q") {
          if (dr === 0 || dc === 0) {
            if (this.clearPath(r, c, row, col)) return true;
          }
        }

        if (type === "b" || type === "q") {
          if (Math.abs(dr) === Math.abs(dc) && dr !== 0) {
            if (this.clearPath(r, c, row, col)) return true;
          }
        }
      }
    }

    return false;
  }

  clearPath(r1, c1, r2, c2) {
    const dr = Math.sign(r2 - r1);
    const dc = Math.sign(c2 - c1);

    let r = r1 + dr;
    let c = c1 + dc;

    while (r !== r2 || c !== c2) {
      if (this.position[r][c]) return false;

      r += dr;
      c += dc;
    }

    return true;
  }

  inCheck(color) {
    const king = this.findKing(color);

    if (!king) return true;

    return this.isAttacked(
      king[0],
      king[1],
      color === "w" ? "b" : "w"
    );
  }

  validMove(r1, c1, r2, c2) {
    const piece = this.position[r1][c1];
    const target = this.position[r2][c2];

    if (!piece || this.isOwn(target, this.currentTurn)) {
      return false;
    }

    if (target && target.toLowerCase() === "k") {
      return false;
    }

    const type = piece.toLowerCase();
    const dr = r2 - r1;
    const dc = c2 - c1;

    let valid = false;

    if (type === "p") {
      const direction = this.currentTurn === "w" ? -1 : 1;
      const startRow = this.currentTurn === "w" ? 6 : 1;

      if (dc === 0 && dr === direction && !target) {
        valid = true;
      }

      if (
        dc === 0 &&
        dr === 2 * direction &&
        r1 === startRow &&
        !target &&
        !this.position[r1 + direction][c1]
      ) {
        valid = true;
      }

      if (
        Math.abs(dc) === 1 &&
        dr === direction &&
        target &&
        this.isEnemy(target, this.currentTurn)
      ) {
        valid = true;
      }
    }

    if (type === "n") {
      valid =
        (Math.abs(dr) === 2 && Math.abs(dc) === 1) ||
        (Math.abs(dr) === 1 && Math.abs(dc) === 2);
    }

    if (type === "k") {
      valid = Math.abs(dr) <= 1 && Math.abs(dc) <= 1 &&
        (dr !== 0 || dc !== 0);
    }

    if (type === "r") {
      valid = (dr === 0 || dc === 0) &&
        this.clearPath(r1, c1, r2, c2);
    }

    if (type === "b") {
      valid = Math.abs(dr) === Math.abs(dc) &&
        dr !== 0 &&
        this.clearPath(r1, c1, r2, c2);
    }

    if (type === "q") {
      valid =
        (dr === 0 || dc === 0 ||
        Math.abs(dr) === Math.abs(dc)) &&
        (dr !== 0 || dc !== 0) &&
        this.clearPath(r1, c1, r2, c2);
    }

    if (!valid) return false;

    const oldTarget = this.position[r2][c2];

    this.position[r2][c2] = piece;
    this.position[r1][c1] = null;

    const safe = !this.inCheck(this.currentTurn);

    this.position[r1][c1] = piece;
    this.position[r2][c2] = oldTarget;

    return safe;
  }

  move({ from, to, promotion = "q" }) {
    if (this.over) throw new Error("Game is over");

    const c1 = from.charCodeAt(0) - 97;
    const r1 = 8 - Number(from[1]);
    const c2 = to.charCodeAt(0) - 97;
    const r2 = 8 - Number(to[1]);

    if (
      !this.inside(r1, c1) ||
      !this.inside(r2, c2) ||
      !this.position[r1][c1] ||
      !this.validMove(r1, c1, r2, c2)
    ) {
      throw new Error("Invalid move");
    }

    let piece = this.position[r1][c1];

    this.position[r1][c1] = null;

    if (piece.toLowerCase() === "p" && (r2 === 0 || r2 === 7)) {
      const allowed = ["q", "r", "b", "n"];

      if (!allowed.includes(promotion.toLowerCase())) {
        promotion = "q";
      }

      piece = this.currentTurn === "w"
        ? promotion.toUpperCase()
        : promotion.toLowerCase();
    }

    this.position[r2][c2] = piece;

    this.currentTurn = this.currentTurn === "w" ? "b" : "w";

    if (this.isGameOver()) {
      this.over = true;
    }

    return true;
  }

  hasMoves(color) {
    const oldTurn = this.currentTurn;
    this.currentTurn = color;

    for (let r1 = 0; r1 < 8; r1++) {
      for (let c1 = 0; c1 < 8; c1++) {
        const piece = this.position[r1][c1];

        if (!piece || !this.isOwn(piece, color)) continue;

        for (let r2 = 0; r2 < 8; r2++) {
          for (let c2 = 0; c2 < 8; c2++) {
            if (this.validMove(r1, c1, r2, c2)) {
              this.currentTurn = oldTurn;
              return true;
            }
          }
        }
      }
    }

    this.currentTurn = oldTurn;
    return false;
  }

  isCheckmate() {
    return this.inCheck(this.currentTurn) &&
      !this.hasMoves(this.currentTurn);
  }

  isDraw() {
    return !this.inCheck(this.currentTurn) &&
      !this.hasMoves(this.currentTurn);
  }

  isGameOver() {
    return this.isCheckmate() || this.isDraw();
  }
}
    






// import React, { useState } from "react";
// import { Chess } from "chess.js";
// import "./chess.css";

// export default function App() {
//   const [game] = useState(new Chess());
//   const [board, setBoard] = useState(game.board());
//   const [selected, setSelected] = useState(null);
//   const [turn, setTurn] = useState("White");

//   function clickSquare(row, col) {
//     const square = "abcdefgh"[col] + (8 - row);

//     if (selected) {
//       try {
//         game.move({
//           from: selected,
//           to: square,
//           promotion: "q"
//         });

//         setBoard(game.board());
//         setTurn(game.turn() === "w" ? "White" : "Black");
//         setSelected(null);
//         return;
//       } catch (error) {
//         setSelected(square);
//       }
//     } else {
//       const piece = game.get(square);

//       if (piece && piece.color === game.turn()) {
//         setSelected(square);
//       }
//     }
//   }

//   function restartGame() {
//     game.reset();
//     setBoard(game.board());
//     setSelected(null);
//     setTurn("White");
//   }

//   const pieces = {
//     wk: "♔", wq: "♕", wr: "♖",
//     wb: "♗", wn: "♘", wp: "♙",
//     bk: "♚", bq: "♛", br: "♜",
//     bb: "♝", bn: "♞", bp: "♟"
//   };

//   return (
//     <div className="game">
//       <h1>Offline Chess</h1>

//       <h2>{game.isGameOver() ? "Game Over" : turn + "'s Turn"}</h2>

//       <div className="board">
//         {board.map((row, r) =>
//           row.map((piece, c) => {
//             const square = "abcdefgh"[c] + (8 - r);

//             return (
//               <div
//                 key={square}
//                 className={
//                   "square " +
//                   ((r + c) % 2 === 0 ? "white" : "black") +
//                   (selected === square ? " selected" : "")
//                 }
//                 onClick={() => clickSquare(r, c)}
//               >
//                 {piece && pieces[piece.color + piece.type]}
//               </div>
//             );
//           })
//         )}
//       </div>

//       {game.isCheckmate() && <h2>Checkmate!</h2>}
//       {game.isDraw() && <h2>Draw!</h2>}

//       <button onClick={restartGame}>Restart Game</button>
//     </div>
//   );
// }
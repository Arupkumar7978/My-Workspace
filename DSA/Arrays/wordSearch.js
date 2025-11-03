const board = [
  ["A", "B", "C", "E"],
  ["S", "F", "C", "S"],
  ["A", "D", "E", "E"],
];

let word = "ABCCED";

function isWordPresentInTheBoard(board = [[]], word = "") {
  let [firstCharRow, firstCharColumn] = [-1, -1];

  let firstChar = word[0];
  const rowCount = board.length;
  const columnCount = board[0].length;
  const matrix = Array.from({ length: rowCount }, () =>
    Array.from({ length: columnCount })
  );

  outerLoop: for (let row = 0; row < rowCount; row++) {
    for (let col = 0; col < columnCount; col++) {
      if (board[row][col] === firstChar) {
        [firstCharRow, firstCharColumn] = [row, col];
        break outerLoop;
      }
    }
  }

  for (let row = firstCharRow; row < rowCount; row++) {
    for (let col = firstCharColumn; col < columnCount; col++) {}
  }

  return [firstCharRow, firstCharColumn];
}

console.log(isWordPresentInTheBoard(board, word));

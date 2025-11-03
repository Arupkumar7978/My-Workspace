function fillZeros(matrix = [[]]) {
  let firstRowZero = matrix[0].includes(0);
  let firstColZero = (function () {
    for (let i = 0; i < matrix.length; i++) {
      if (matrix[i][0] === 0) return true;
    }
  })();

  for (let row = 1; row < matrix.length; row++) {
    for (let col = 1; col < matrix[row].length; col++) {
      if (matrix[row][col] === 0) {
        matrix[0][col] = 0;
        matrix[row][0] = 0;
      }
    }
  }

  for (let row = 1; row < matrix.length; row++) {
    for (let col = 1; col < matrix[row].length; col++) {
      if (matrix[0][col] === 0 || matrix[row][0] === 0) {
        matrix[row][col] = 0;
      }
    }
  }
  if (firstColZero) {
    for (let i = 0; i < matrix.length; i++) {
      matrix[i][0] = 0;
    }
  }

  if (firstRowZero) {
    matrix[0].fill(0);
  }
}

const matrix = [
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
];

fillZeros(matrix);

console.log(matrix);

const max = (matrix) => {
  let result = matrix[0][0];
  for (const row of matrix) {
    for (const value of row) {
      if (value > result) result = value;
    }
  }
  return result;
};

module.exports = { max };

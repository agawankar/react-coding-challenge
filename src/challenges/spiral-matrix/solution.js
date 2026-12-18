// Walks around the edge, then moves the edges in and repeats
export const spiral = (matrix) => {
  const result = []
  let top = 0
  let bottom = matrix.length - 1
  let left = 0
  let right = (matrix[0]?.length ?? 0) - 1

  while (top <= bottom && left <= right) {
    for (let column = left; column <= right; column++) result.push(matrix[top][column])
    top++
    for (let row = top; row <= bottom; row++) result.push(matrix[row][right])
    right--

    // A single row or column is already finished at this point
    if (top <= bottom) {
      for (let column = right; column >= left; column--) result.push(matrix[bottom][column])
      bottom--
    }
    if (left <= right) {
      for (let row = bottom; row >= top; row--) result.push(matrix[row][left])
      left++
    }
  }
  return result
}

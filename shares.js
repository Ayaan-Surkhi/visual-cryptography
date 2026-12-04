const shuffleArray = (arr) => {
  let copied = [...arr];
  for (let i = copied.length-1; i > 0; i--) {
    let j = floor(random(i+1));
    [copied[i], copied[j]] = [copied[j], copied[i]];
  };

  return copied;
}

const genShares = (secret, numShares) => {
  let H = secret.length;
  let W = secret[0].length

  let outShares = [];

  for (let i = 0; i < n; i++) {
    outShares[i] = [];

    for (let r = 0; r < H; r++) {
      outShares[i][r] = new Array(W*m).fill(0);
    }
  }

  let baseRow = new Array(m).fill(0);
  baseRow[0] = 1;

  // Column indices [0, 1, ..., m - 1] for shuffling columns of the n x m basis matrix
  let colPerm = [];
  for (let k = 0; k < m; k++) {
    colPerm.push(k);
  }

  for (let r = 0; r < H; r++) {
    for (let c = 0; c < W; c++) {
      
      if (secret[r][c] == 0) {
        // White pixel
        let pattern = shuffleArray(baseRow);

        for (let i = 0; i < n; i++) {
          for (let k = 0; k < m; k++) {
            outShares[i][r][c*m + k] = pattern[k];
          }
        }
      } else {
        // black pixel
        colPerm = shuffleArray(colPerm);

        let mtx = [];
        for (let i = 0; i < n; i++) {
          mtx[i] = new Array(m).fill(0);
        }

        for (let k = 0; k < m; k++) {
          mtx[colPerm[k]][k] = 1;
        }
        // Copy row i (length m) into share i at image row r, columns [c*m .. c*m + m - 1]
        for (let i = 0; i < n; i++) {
          for (let k = 0; k < m; k++) {
            outShares[i][r][c * m + k] = mtx[i][k];
          }
        }
        
      }
      
    }
  }
  
  return outShares;
}
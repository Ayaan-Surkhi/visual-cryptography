const stackTwoShares = (shareA, shareB) => {
  let rows = shareA.length;
  let cols = shareA[0].length;
  
  let stacked = []

  for (let r = 0; r < rows; r++) {
    stacked[r] = new Array(cols);
    for (let c = 0; c < cols; c++) {
      stacked[r][c] = shareA[r][c] | shareB[r][c];
    } 
  }

  return stacked;
}

const gridToImage = (grid) => {
  let rows = grid.length;
  let cols = grid[0].length;

  let img = createImage(cols, rows);
  img.pixelDensity(1);
  img.loadPixels();
  

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        let idx = 4 * (r * cols + c);    
        let val = grid[r][c] === 0 ? 255 : 0;
        img.pixels[idx] = val;
        img.pixels[idx + 1] = val;
        img.pixels[idx + 2] = val;
        img.pixels[idx + 3] = 255;
    }
  }

  img.updatePixels();
  return img;
}
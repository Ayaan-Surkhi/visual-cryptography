let secret;
let secretGrid = []; // H*W
let n = 3;
let m = n;
let shares = []; // 3D array: shares[i][r][col]
let H, W;

/*
  share[i] is of dim h * (w*m), here m = n
*/

async function setup() {
  pixelDensity(1);
  secret = await loadImage('secret.png');
  
  H = secret.height;
  W = secret.width;
  
  secret.loadPixels();
  for (let r = 0; r < H; r++) {
    secretGrid[r] = [];
    for (let c = 0; c < W; c++) {
      let idx = 4 * (r * W + c);

      let red_col = secret.pixels[idx];
      let green_col = secret.pixels[idx + 1];
      let blue_col = secret.pixels[idx + 2];

      let bright = (red_col + green_col + blue_col) / 3;
      secretGrid[r][c] = bright < 128 ? 1 : 0;
    }
  }

  shares = genShares(secretGrid, n, m);
  background(0);

  let decodedGrid = stackTwoShares(shares[0], shares[1]);

  let share0Img = gridToImage(shares[0]);
  let share1Img = gridToImage(shares[1]);
  let decodedImg = gridToImage(decodedGrid);

  let gap = 10;
  createCanvas(W * m, H * 4 + gap * 3);
  background(220);

  image(secret, 0, 0);
  image(share0Img, 0, H + gap);
  image(share1Img, 0, (H + gap) * 2);
  image(decodedImg, 0, (H + gap) * 3);

  noLoop();
}


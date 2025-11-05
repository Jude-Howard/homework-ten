let img;
let posterizeLevel = 2;
let tempImg;

function preload() {
  img = loadImage("images/mrprez.png");
}

function setup() {
  createCanvas(img.width, img.height);
  noLoop();
  updatePosterizedImage();
}

function draw() {
  background(220);
  image(tempImg, 0, 0);
}

function mousePressed() {
  posterizeLevel = int(random(2, 15));
  updatePosterizedImage();
  redraw();
}

function updatePosterizedImage() {
  tempImg = img.get();
  tempImg.filter(POSTERIZE, posterizeLevel);
}

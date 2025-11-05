let img;
let posterizeLevel = 2; 
let tempImg;
let smallPoint, largePoint;

function preload() {
  img = loadImage("images/mrprez.png");
}

function setup() {
  createCanvas(img.width, img.height);
  noLoop();
  pointSize = 20;
}

function draw() {
  background(220);
  image(tempImg, 0, 0);
}

function draw() {
  points = [];

  for (let i = 0; i < 8500; i++) {
    let x = random(img.width),
      y = random(img.height);
    let pix = img.get(x, y);
    points.push({ x: x, y: y, color: pix, size: pointSize });
  }

  image(img, 0, 0, img.width, img.height);
  filter(POSTERIZE);

  for (let i = 0; i < points.length; i++) {
    let p = points[i];
    fill(p.color);
    noStroke();
    //stroke(255,50);
    let wiggleX = random(-10, 10);
    let wiggleY = random(-10, 10);
    let sizeWiggle = random(0);

    ellipse(p.x, p.y, p.size);
  }

}

function mousePressed() {
  posterizeLevel = int(random(2, 11));
  redraw(); 
}

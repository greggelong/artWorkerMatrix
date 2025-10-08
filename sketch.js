let aw;

function preload() {
  aw = loadImage("aw.jpg");
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  noStroke();
  pixelDensity(1);
  //noCursor();
}

function draw() {
  background(240);
  orbitControl();

  directionalLight(255, 255, 255, 0.5, 1, -0.5);
  ambientLight(100);

  // Ground
  push();
  rotateX(HALF_PI);
  fill(180);
  //plane(2000, 2000);
  pop();

  // Draw fractal scaffolds
  for (let x = -400; x <= 400; x += 200) {
    for (let z = -400; z <= 400; z += 200) {
      push();
      translate(x, -150, z);
      drawScaffold(150, 2); // height, recursion depth
      pop();
    }
  }
}

// Recursive scaffold function
function drawScaffold(size, depth) {
  push();
  texture(aw);
  box(size, size * 1.5, size);
  pop();

  if (depth > 0) {
    let newSize = size * 0.5;
    let yOffset = -size * 1.75;
    for (let i = -1; i <= 1; i += 2) {
      for (let j = -1; j <= 1; j += 2) {
        push();
        translate(i * size * 1.7, yOffset, j * size * 1.7);
        rotateY(frameCount * 0.002); // subtle movement
        drawScaffold(newSize, depth - 1);
        pop();
      }
    }
  }
}

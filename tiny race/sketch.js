let racerXs = [30, 30, 30,30];
let startY = 50;
let yStep = 60;
let finishX = 560;
racerXs[1] = 20;
function setup() {
  createCanvas(600, startY + yStep * racerXs.length);
}

function draw() {
  background(240);
  line(finishX, 0, finishX, height);
  for (let i = 0; i < racerXs.length; i++) {
    let y = startY + yStep * i;
    if (racerXs[i] < finishX) {
      racerXs[i] += random(1, 3);
    }
    if(racerXs[i]>200 && racerXs[i]<300){
      racerXs[i] += 2;
    }
    console.log("The leading racer is: ");
    
    circle(racerXs[i], y, 24);
  }
}
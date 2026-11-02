//defining all rectangle values
let rectW=120;
let rectH=105;
let rectX=400;
let rectY=0;
//defining circle values
let diameter=50;
let diameter2=120;
let circleX=100;
let circleY=200;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
   // target circle
  push();//push saves the current canvas so the other shapes arent aftected by the stroke color
  stroke("green");
  strokeWeight(3);
  circle(85, 85, 120);
  pop();//pop restores the canvas back to how it was so nothing got changed by the stroke
  noFill();
  for (let i = 0;i<5;i++){
    rect(rectX,rectY*i+2,rectW,rectH);
  }
  circle(circleX,circleY,diameter);
    if (mouseIsPressed === true) {
    if (mouseButton.right) {
      square(25, 25, 50);
    }//this button creates a square
    if (mouseButton.center) {
      triangle(23, 75, 50, 20, 78, 75);
    }//this button creates a triangle
  }
  if(dist(85,85,circleX,circleY)<(diameter2-diameter)/2){
    setup();
    fill("pink");
    textSize(26);
    text("You win!!!",0,100); 
  }
  if(diameter<2){
    setup();
    fill("pink");
    textSize(26);
    text("You made your circle too small!",0,100);
    //these code chunks check if the diameter is too big or too small and then will reset the screen and make the user restart the code
  }else if(diameter>=200){
    setup();
    fill("pink");
    textSize(26);
    text("You made your circle too big!",0,100);
  }
  else{
    //changes the circles y values  as they move it up or down the screen 
      if(keyIsDown(DOWN_ARROW)){
    circleY+=2;
  }else if(keyIsDown(UP_ARROW)){
    circleY-=2;
    }else if(keyIsDown(RIGHT_ARROW)){
        circleX+=2;
    }else if(keyIsDown(LEFT_ARROW)){
        circleX-=2;
    }
  }
  push();
  fill("black");
  textSize(25);
 text("Get the circle in the green goal",10,350);
  textSize(18);
  text("(also try clicking mouse buttons)",15,375);
  pop();
}

function mousePressed() {
  //based on how many times they click it, the code will tell them when the diameter is at the right number to fit in the green circle
  console.log("Your circles diamater is: "+ diameter);
  if(diameter<90){
    console.log("This diameter is too small");
  }else if(diameter==90){
    console.log("This diameter is just right");
  }else if (diameter>90){
    console.log("This diameter is too big");
  }
    
    //the mouse distance should be inside the circle when clicked
    if (dist(mouseX,mouseY,100,200)<diameter/2 && diameter<200){
      diameter+=10;
    }
}

function mouseDragged(){
  //when dragged, the rectangle will move
  if (mouseX>200){
    rectX=mouseX;
    rectY=mouseY;
  }
}
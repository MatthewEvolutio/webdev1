//Matthew Horan, Mapping shapes through Polar Coordinates
//Reference: https://p5js.org/examples/math-polartocartesian.html
let r;
let theta;
let x1;
let y1;
let x;
let y;
let reset;
let rslider;
let thetaslider;
let cnvxpos;
let cnvypos;

function setup() {
  angleMode(RADIANS);
  colorMode(HSB);
    
  //https://p5js.org/reference/#/p5.Element/position
  let cnv = createCanvas(400, 400);
  cnvxpos = windowWidth - width - 24;
  cnvypos = 36;
  cnv.position(cnvxpos, cnvypos);
  background(0);
    
  rslider = createSlider(0.1, 5, 2.5);
  rslider.position(cnvxpos + 10, cnvypos + 40);
  rslider.size(80);
  
  thetaslider = createSlider(0.1, TWO_PI, (TWO_PI / 5 * 2), 0.05);
  thetaslider.position(cnvxpos + 10, cnvypos + 60);
  thetaslider.size(80);
   
  reset = createButton('Reset');
  reset.position(cnvxpos + 25, cnvypos + 20);
  
  reset.mousePressed(() => {
    r = 0;
    theta = 0;
    x = 0;
    y = 0;
    background(0);
  })

  r = 0;
  theta = 0;
}

function draw() { 
  translate(width/2, height/2);
  let h = theta % 255;  //Repeating loop of all hue values because it's pretty 🌸
  stroke(h, 255, 255);

  
//Store previous x, y. Calculate new x, y. Draw line between the two
  x1 = x;
  y1 = y;
  
  x = r * cos(theta);
  y = r * sin(theta);
  
  line(x, y, x1, y1);
//-----------------------------------------------------------------------

  
//Center Point
  stroke(255);
  fill(0);
  circle(0, 0, 8);
//-----------------------------------------------------------------------
 
  
//Change Shape here
  r -= rslider.value();
  
  theta += thetaslider.value(); 
//-----------------------------------------------------------------------
}
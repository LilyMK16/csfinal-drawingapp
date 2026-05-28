let cnv
let mode = 1
let xpos
	let ypos
	let transparent = false
	let brush;
	let city;
	let capital;
	let town;

	function preload() {
		city = loadImage('citynobg.png');
  		capital = loadImage('starnobg.png');
  		town = loadImage('townnobg.png');
	}

	function setup(){
		cnv = createCanvas(1500,800);
		
  		brush = city;
		background("lightblue")
		xpos=width/2
		ypos=height/2
		let randomNumber = random(30,50)
		document.getElementById("new island").addEventListener("click", function() {
			transparent = !transparent
		})
        
      blendMode(BLEND)
		noStroke()
		  strokeWeight(10);

	}

	function draw(){
		let randomNumber = floor(random(8))
		let randomNumber2 = floor(random(1500))
		let randomNumber3 = floor(random(1000))
		let randomColor = floor(random(7))

		if(!transparent){
			xpos=randomNumber2
			ypos=randomNumber3
			fill(0,0,0,0)}
			
		
		else{
			
if (randomColor ==0){
			fill("green")
			}

			if (randomColor ==1){
			fill("green")
			}

			if (randomColor ==2){
				fill("green")
			}

			if (randomColor ==3){
				fill("green")
			}
			if (randomColor ==4){
				fill("green")
			}
			if (randomColor ==5){
				fill("green")
			}

			if (randomColor ==5){
				fill("green")
			}

		if (randomNumber==0){
			xpos = xpos + (5+(random(5,10)))
		}

		if (randomNumber==1){
			xpos = xpos - (5+(random(5,10)))
		}

		if (randomNumber==2){
			ypos = ypos + (5+(random(5,10)))
		}

		if (randomNumber==3){
			ypos = ypos - (5+(random(5,10)))
		}

		if (randomNumber==4){
			xpos = xpos + (random(5,10))
			ypos=ypos +(random(5,10))
			
		}
		if (randomNumber==5){
			xpos = xpos - (random(5,10))
			ypos=ypos +(random(5,10))
			
		}
		if (randomNumber==6){
			xpos = xpos - (random(5,10))
			ypos=ypos -(random(5,10))
			
		}
		if (randomNumber==7){
			xpos = xpos + (random(5,10))
			ypos=ypos -(random(5,10))
			
		}
		
		noStroke()
		square(xpos,ypos,
			(random(10,20)),
			(random(50,100)),
			(random(50,100)),
			(random(50,100)),
			(random(50,100))
			)
		}

	}

function mouseDragged() {
  // Set the color based on the mouse position, and draw a line
  // from the previous position to the current position
  //let lineHue = mouseX - mouseY;
  //stroke(lineHue, 90, 90);

	let wheel = document.getElementById("wheel")
    let w = document.getElementById("myRange")
    let o= document.getElementById("opacite")
    if (mode == 1) {
      let brushColor = color(wheel.value)
      brushColor.setAlpha(o.value)
      // stroke(wheel.value) // brush color
      stroke(brushColor)
      strokeWeight(w.value)
      // circle(mouseX,mouseY, 20)
      line(pmouseX, pmouseY, mouseX, mouseY);
    } else {
      
      push();
      translate(mouseX, mouseY);
      // scale( sin(frameCount*speed) + 1.5 );
      // rotate(frameCount*0.01);
 	    image(brush, 0, 0, 25,25); 
      pop()
    }}
    // else {
    //   if (mode == 3)
    //   push();
    //   translate(mouseX, mouseY);
    //   // scale( sin(frameCount*speed) + 1.5 );
    //   // rotate(frameCount*0.01);
    // image(capital, 0, 0, 30,30); 
    //   pop();
    // }}
	
  



document.getElementById("wheel")
  .addEventListener("click",function() {
      mode = 1
                      })

document.getElementById("mode2")
  .addEventListener("click",function() {
      mode = 2
      brush = city
                      })

document.getElementById("mode3")
  .addEventListener("click",function() {
      mode = 3
      brush = town
                      })

document.getElementById("mode4")
  .addEventListener("click",function() {
      mode = 4
   brush = capital
                      })

document.getElementById("Shadow")
  .addEventListener("click",function() {
  (blendMode(MULTIPLY))

                      })

document.getElementById("Highlight")
  .addEventListener("click",function() {
  blendMode(DODGE)
                      })

document.getElementById("Regular")
  .addEventListener("click",function() {
 blendMode(BLEND)
                      })

document.getElementById("Overlay")
  .addEventListener("click",function() {
 blendMode(OVERLAY)
                      })

document.getElementById("Add")
  .addEventListener("click",function() {
 blendMode(ADD)
                      })

document.getElementById("Subtract")
  .addEventListener("click",function() {
 blendMode(SUBTRACT)
                      })

document.getElementById("Soft Light")
  .addEventListener("click",function() {
 blendMode(SOFT_LIGHT)
                      })

document.getElementById("Hard Light")
  .addEventListener("click",function() {
 blendMode(HARD_LIGHT)
                      })

document.getElementById("Replace")
  .addEventListener("click",function() {
 blendMode(REPLACE)
                      })

document.getElementById("Erase")
  .addEventListener("click",function() {
 blendMode(REMOVE)
                      })

document.getElementById("Difference")
  .addEventListener("click",function() {
 blendMode(DIFFERENCE)
                      })

document.getElementById("Screen")
  .addEventListener("click",function() {
 blendMode(SCREEN)
                      })

document.getElementById("Darkest")
  .addEventListener("click",function() {
 blendMode(DARKEST)
                      })

document.getElementById("Lightest")
  .addEventListener("click",function() {
 blendMode(LIGHTEST)
                      })

document.getElementById("Exclusion")
  .addEventListener("click",function() {
 blendMode(EXCLUSION)
                      })

document.getElementById("Burn")
  .addEventListener("click",function() {
 blendMode(BURN)
                      })

function keyTyped(){
 if( key == '1' ){
   brush = city;
 }
  
 if( key == '2' ){
   brush = town;
 }
  
 if( key == '3'){
   brush = capital;
 }
}

document.getElementById("screenshot")
  .addEventListener("click",function() {
  saveCanvas(cnv, 'myCanvas', 'jpg');
                      })

	
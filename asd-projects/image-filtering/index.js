// This is a small program. There are only two sections. This first section is what runs
// as soon as the page loads.
$(document).ready(function () {
  render($("#display"), image);
  $("#apply").on("click", applyAndRender);
  $("#reset").on("click", resetAndRender);
 $("#Reddify").on("click", applyreddify);
  $("#decBlue").on("click", applydecreaseBlue);
});


/////////////////////////////////////////////////////////
//////// event handler functions are below here /////////
/////////////////////////////////////////////////////////

// this function resets the image to its original value; do not change this function
function resetAndRender() {
  reset();
  render($("#display"), image);
}

// this function applies the filters to the image and is where you should call
// all of your apply functions
function applyreddify() {
 applyFilterNoBackground(reddify)
render($("#display"), image);
}
function applydecreaseBlue(){
  applyFilterNoBackground(decreaseBlue)
  render($("#display"), image);
}

function applyAndRender (){
applyFilterNoBackground(increaseGreenByBlue)
  render($("#display"), image);


}

function applyincreaseGreenByBlue(){
applyFilterNoBackground(increaseGreenByBlue)
render($("#display"), image);


}
/////////////////////////////////////////////////////////
// "apply" and "filter" functions should go below here //
/////////////////////////////////////////////////////////

// TODO 1, 2, 3 & 5: Create the applyFilter function here
function applyFilter(filterFunction){
for(var row = 0; row < image.length; row++){
  for(var col = 0; col < image[row].length;col++){
var pixel = image[row][col];
 var pixelArray =  rgbStringToArray(pixel);
 filterFunction(pixelArray)
var updatedPixel = rgbArrayToString(pixelArray);
 image[row][col] = updatedPixel
  
  }
 }
}

// TODO 9 Create the applyFilterNoBackground function
function applyFilterNoBackground(filterFunction){
var backgroundColor = image[0][0];
for(var row = 0; row < image.length; row++){
  for(var col = 0; col < image[row].length;col++){
 var pixel = image[row][col];
 if(pixel !== backgroundColor){
 var pixelArray =  rgbStringToArray(pixel);
 filterFunction(pixelArray)
var updatedPixel = rgbArrayToString(pixelArray);
 image[row][col] = updatedPixel
 }
  }
 }
}

// TODO 6: Create the keepInBounds function
function keepInBounds(num){
if(num < 0){
  return 0
}else if(num > 255){
  return 255
}else{
  return num;
}
}

console.log(keepInBounds(-20)); // should print 0
console.log(keepInBounds(300)); // should print 255
console.log(keepInBounds(125)); // should print 125


// TODO 4: Create reddify filter function
function reddify(pixelA){
 pixelA[RED] = 200;
}

// TODO 7 & 8: Create more filter functions
function decreaseBlue(pixel){
pixel[BLUE] -= 50;
pixel[BLUE] = keepInBounds(pixel[BLUE]);
}
function increaseGreenByBlue(pixel){
  pixel[GREEN] += 50;
  pixel[GREEN] =  keepInBounds(pixel[GREEN]);
}
// CHALLENGE code goes below here

function changeColor(){
 document.getElementById("heading").style.color = "blue";
}
function showMessage(){
 alert("Button Clicked Successfully");
}
function displayText(){
 let text =
 document.getElementById("textbox").value;
 document.getElementById("output").innerHTML =
 "You Typed: " + text;
}
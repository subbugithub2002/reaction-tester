var start ;
function getRandomcolor() {
var letters = "0123456789ABCDEF";
var color = "#";

for (var i=0;i<6;i++) {
    color += letters[Math.floor(Math.random()*16)];
}
return color;
}
function move(){
    var left;
    var top;
    var wh;
    left= Math.random()*500;
    top =Math.random()*300;
    wh = (Math.random()*200)+100;
    document.getElementById("shape").style.left = left + "px";
    document.getElementById("shape").style.top = top + "px";
    document.getElementById("shape").style.width = wh + "px";
    document.getElementById("shape").style.height = wh + "px";
    document.getElementById("shape").style.background = getRandomcolor();
    document.getElementById("shape").style.display="block";
    start = new Date().getTime();
}
move();
document.getElementById("shape").onclick = function(){
    document.getElementById("shape").style.display="none";
    var end=new Date().getTime();
    var timeTaken =(end-start)/1000;
    alert(timeTaken);
    move();
}



let currentShape="brush";


function setTool(tool){

    currentTool=tool;

}



document
.getElementById("line")
.onclick=()=>{

    currentTool="line";

};



document
.getElementById("rectangle")
.onclick=()=>{

    currentTool="rectangle";

};



document
.getElementById("circle")
.onclick=()=>{

    currentTool="circle";

};



document
.getElementById("arrow")
.onclick=()=>{

    currentTool="arrow";

};



document
.getElementById("text")
.onclick=()=>{

    currentTool="text";

};
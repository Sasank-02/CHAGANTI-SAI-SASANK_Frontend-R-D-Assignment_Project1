const brushBtn =
document.getElementById("brush");


const eraserBtn =
document.getElementById("eraser");


const colorPicker =
document.getElementById("colorPicker");


const strokeWidth =
document.getElementById("strokeWidth");



brushBtn.onclick=()=>{

    currentTool="brush";

};



eraserBtn.onclick=()=>{

    currentTool="eraser";

};



colorPicker.onchange=(e)=>{

    color=e.target.value;

};



strokeWidth.onchange=(e)=>{

    width =
    Number(e.target.value);

};



document
.getElementById("brush")
.onclick=()=>{

currentTool="brush";

};



document
.getElementById("eraser")
.onclick=()=>{

currentTool="eraser";

};


document
.getElementById("undo")
.onclick = ()=>{


    socket.emit(
        "undo"
    );


};





document
.getElementById("redo")
.onclick = ()=>{


    socket.emit(
        "redo"
    );


};






document
.getElementById("joinRoom")
.onclick=()=>{


    const room =

    document
    .getElementById("roomInput")
    .value
    .trim();



    if(room.length>0){


        joinRoom(room);


        saveLocalRoom(room);


    }


};




window.onload=()=>{


    const lastRoom =
    getLastRoom();



    if(lastRoom){


        document
        .getElementById("roomInput")
        .value = lastRoom;


    }


};
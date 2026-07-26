const imageInput =
document.getElementById(
"imageUpload"
);



imageInput.onchange=function(e){


const file =
e.target.files[0];



const reader =
new FileReader();



reader.onload=function(){



const operation={


id:Date.now(),

type:"image",

src:reader.result,

x:100,

y:100


};



drawImageOperation(
operation
);



socket.emit(
"draw",
operation
);



};



reader.readAsDataURL(file);


};





function drawImageOperation(operation){



const img =
new Image();



img.onload=function(){


ctx.drawImage(

img,

operation.x,

operation.y

);


};



img.src =
operation.src;


}
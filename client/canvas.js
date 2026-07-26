const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");


canvas.width = window.innerWidth - 220;
canvas.height = window.innerHeight - 120;



let drawing = false;

let currentTool = "brush";

let color = "#000000";

let width = 5;


let points = [];

let startPoint = null;



function getPosition(event){


    const rect =
    canvas.getBoundingClientRect();



    if(event.touches){


        return {

            x:event.touches[0].clientX - rect.left,

            y:event.touches[0].clientY - rect.top

        };


    }



    return {

        x:event.clientX - rect.left,

        y:event.clientY - rect.top

    };


}





function startDrawing(event){


    event.preventDefault();


    drawing=true;


    startPoint =
    getPosition(event);


    points=[];


    points.push(startPoint);



}





function drawMove(event){


    event.preventDefault();


    if(!drawing)
        return;



    let position =
    getPosition(event);



    points.push(position);



    if(
        currentTool==="brush" ||
        currentTool==="eraser"
    ){

        drawPreview();

    }



    socket.emit(
        "cursor-move",
        position
    );


}





function stopDrawing(){


    if(!drawing)
        return;



    drawing=false;



    let operation;



    if(
        currentTool==="brush" ||
        currentTool==="eraser"
    ){


        operation={

            id:Date.now(),

            type:currentTool,

            color:color,

            width:width,

            points:points

        };


    }


    else if(currentTool==="text"){


        let text =
        prompt(
            "Enter text"
        );


        operation={

            id:Date.now(),

            type:"text",

            text:text,

            x:startPoint.x,

            y:startPoint.y,

            color:color,

            fontSize:24

        };


    }


    else{


        operation={

            id:Date.now(),

            type:currentTool,

            color:color,

            width:width,

            start:startPoint,

            end:
            points[points.length-1]

        };


    }



    drawOperation(operation);



    socket.emit(
        "draw",
        operation
    );


}






function drawPreview(){

    let last = points[points.length - 1];
    let previous = points[points.length - 2];

    if(!previous) return;

    ctx.save();

    ctx.beginPath();

    ctx.moveTo(previous.x, previous.y);
    ctx.lineTo(last.x, last.y);

    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if(currentTool === "eraser"){
        ctx.globalCompositeOperation = "destination-out";
    }else{
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = color;
    }

    ctx.stroke();

    ctx.restore();

}





function drawOperation(operation){


    ctx.save();

ctx.beginPath();

ctx.lineWidth = operation.width || 2;

ctx.lineCap = "round";
ctx.lineJoin = "round";

if(operation.type === "eraser"){
    ctx.globalCompositeOperation = "destination-out";
}else{
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = operation.color;
}



    switch(operation.type){


        case "brush":


        case "eraser":


            operation.points.forEach(
                (p,index)=>{


                    if(index===0)

                    ctx.moveTo(
                        p.x,
                        p.y
                    );


                    else

                    ctx.lineTo(
                        p.x,
                        p.y
                    );


                }
            );


            ctx.stroke();


            break;




        case "line":


            ctx.moveTo(
                operation.start.x,
                operation.start.y
            );


            ctx.lineTo(
                operation.end.x,
                operation.end.y
            );


            ctx.stroke();


            break;




        case "rectangle":


            ctx.strokeRect(

                operation.start.x,

                operation.start.y,

                operation.end.x-operation.start.x,

                operation.end.y-operation.start.y

            );


            break;




        case "circle":


            let radius =
            Math.sqrt(

                Math.pow(
                operation.end.x-operation.start.x,
                2)

                +

                Math.pow(
                operation.end.y-operation.start.y,
                2)

            );


            ctx.arc(

                operation.start.x,

                operation.start.y,

                radius,

                0,

                Math.PI*2

            );


            ctx.stroke();


            break;



        case "arrow":

    ctx.beginPath();


    ctx.moveTo(
        operation.start.x,
        operation.start.y
    );


    ctx.lineTo(
        operation.end.x,
        operation.end.y
    );


    ctx.stroke();



    let angle =
    Math.atan2(
        operation.end.y - operation.start.y,
        operation.end.x - operation.start.x
    );



    let arrowLength = 15;



    ctx.beginPath();



    ctx.moveTo(
        operation.end.x,
        operation.end.y
    );



    ctx.lineTo(

        operation.end.x -
        arrowLength *
        Math.cos(angle - Math.PI / 6),


        operation.end.y -
        arrowLength *
        Math.sin(angle - Math.PI / 6)

    );



    ctx.lineTo(

        operation.end.x -
        arrowLength *
        Math.cos(angle + Math.PI / 6),


        operation.end.y -
        arrowLength *
        Math.sin(angle + Math.PI / 6)

    );



    ctx.closePath();



    ctx.fillStyle =
    operation.color;



    ctx.fill();



break;

        case "text":


            ctx.font =
            operation.fontSize+"px Arial";


            ctx.fillStyle =
            operation.color;


            ctx.fillText(

                operation.text,

                operation.x,

                operation.y

            );


            break;



    }

ctx.restore();

}





function drawRemoteOperation(operation){

    drawOperation(operation);

}







canvas.addEventListener(
"mousedown",
startDrawing
);


canvas.addEventListener(
"mousemove",
drawMove
);


canvas.addEventListener(
"mouseup",
stopDrawing
);



canvas.addEventListener(
"touchstart",
startDrawing,
{
passive:false
}
);



canvas.addEventListener(
"touchmove",
drawMove,
{
passive:false
}
);



canvas.addEventListener(
"touchend",
stopDrawing
);

function updateUsers(users){


    const list =
    document.getElementById(
        "userList"
    );


    if(!list)
        return;



    list.innerHTML="";



    users.forEach(
        user=>{


            let item =
            document.createElement(
                "li"
            );


            item.innerText =
            user.name;


            item.style.color =
            user.color;


            list.appendChild(item);


        }
    );


}
function clearCanvas(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

}




function reloadCanvas(operations){


    clearCanvas();



    operations.forEach(
        operation=>{


            drawOperation(
                operation
            );


        }
    );


}
const socket = io();


let roomId = null;



function joinRoom(id){


    roomId = id;


    socket.emit(
        "join-room",
        roomId
    );


    const currentRoom =
    document.getElementById(
        "currentRoom"
    );


    if(currentRoom){

        currentRoom.innerText = roomId;

    }

}




// Receive complete canvas state when joining room

socket.on(
"canvas-state",
(operations)=>{


    if(typeof reloadCanvas === "function"){

        reloadCanvas(
            operations
        );

    }


});





// Receive new drawing operation

socket.on(
"draw",
(operation)=>{


    if(typeof drawRemoteOperation === "function"){

        drawRemoteOperation(
            operation
        );

    }


});






// Global Undo update

socket.on(
"undo",
(operations)=>{


    if(typeof reloadCanvas === "function"){

        reloadCanvas(
            operations
        );

    }


});







// Global Redo update

socket.on(
"redo",
(operations)=>{


    if(typeof reloadCanvas === "function"){

        reloadCanvas(
            operations
        );

    }


});







// Cursor synchronization

socket.on(
"cursor-update",
(data)=>{


    if(typeof updateCursor === "function"){

        updateCursor(
            data
        );

    }


});







// User list update

socket.on(
"users-update",
(users)=>{


    if(typeof updateUsers === "function"){

        updateUsers(
            users
        );

    }




    const count =
    document.getElementById(
        "onlineUsers"
    );


    if(count){

        count.innerText =
        users.length;

    }


});






// Latency testing

socket.on(
"pong-test",
()=>{


    const latency =
    Date.now() - pingTime;



    const latencyElement =
    document.getElementById(
        "latency"
    );


    if(latencyElement){

        latencyElement.innerText =
        latency + " ms";

    }


});
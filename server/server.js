const database =
require("./database");

const express=require("express");
const http=require("http");
const {Server}=require("socket.io");
const path=require("path");
const {v4:uuid}=require("uuid");

const rooms=require("./rooms");


const app=express();


const server=http.createServer(app);


const io=new Server(server);



app.use(
    express.static(
        path.resolve(__dirname, "../client")
    )
);


app.get("/", (req,res)=>{
    res.sendFile(
        path.resolve(
            __dirname,
            "../client/index.html"
        )
    );
});



const colors=[

"#FF5733",
"#33FF57",
"#3357FF",
"#F333FF",
"#33FFF5",
"#FFC300"

];



let colorIndex=0;



io.on("connection",(socket)=>{

    socket.on(
"ping-test",
()=>{


    socket.emit(
        "pong-test"
    );


});


    const userId=uuid();


    const userColor=
        colors[colorIndex++ % colors.length];




    socket.on(
    "join-room",
    (roomId)=>{


        socket.join(roomId);



        const user={

            id:userId,

            name:"User-"+userId.substring(0,5),

            color:userColor

        };



        rooms.addUser(
            roomId,
            user
        );



        socket.roomId=roomId;



        const room=
        rooms.getRoom(roomId);



        socket.emit(
            "canvas-state",
            room.drawingState.getState()
        );



        io.to(roomId).emit(
            "users-update",
            rooms.getUsers(roomId)
        );


    }
);




    socket.on("draw",(operation)=>{


    const room =
    rooms.getRoom(socket.roomId);



    room.drawingState
    .addOperation(operation);



    // Save drawing permanently
    rooms.saveRoom(
        socket.roomId
    );



    socket.to(socket.roomId)
    .emit(
        "draw",
        operation
    );


});






    socket.on("cursor-move",(data)=>{


        socket.to(socket.roomId)
        .emit(
            "cursor-update",
            data
        );


    });







socket.on(
"undo",
()=>{


    const room =
    rooms.getRoom(
        socket.roomId
    );



    room.drawingState.undo();



    rooms.saveRoom(
        socket.roomId
    );



    io.to(socket.roomId)
    .emit(
        "undo",
        room.drawingState.getState()
    );


});




    socket.on(
"redo",
()=>{


    const room =
    rooms.getRoom(
        socket.roomId
    );



    room.drawingState.redo();



    rooms.saveRoom(
        socket.roomId
    );



    io.to(socket.roomId)
    .emit(
        "redo",
        room.drawingState.getState()
    );


});







    socket.on("disconnect",()=>{


        if(socket.roomId){


            rooms.removeUser(
                socket.roomId,
                userId
            );


            io.to(socket.roomId)
            .emit(
                "users-update",
                rooms.getUsers(socket.roomId)
            );


        }


    });



});






server.listen(3000,()=>{


    console.log(
        "Server running on http://localhost:3000"
    );


});
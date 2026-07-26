const DrawingState =
require("./drawing-state");


const database =
require("./database");



class RoomManager {


constructor(){

    this.rooms={};

}



createRoom(roomId){


    if(!this.rooms[roomId]){


        this.rooms[roomId]={


            users:{},


            drawingState:
            new DrawingState(
                database.loadSession(roomId)
            )


        };


    }



    return this.rooms[roomId];


}



addUser(roomId,user){


    const room =
    this.createRoom(roomId);


    room.users[user.id]=user;


}




removeUser(roomId,id){


    if(this.rooms[roomId]){


        delete this.rooms[roomId]
        .users[id];


    }


}




getRoom(roomId){


    return this.createRoom(roomId);


}




getUsers(roomId){


    return Object.values(
        this.getRoom(roomId)
        .users
    );


}

getUsers(roomId){


    return Object.values(
        this.getRoom(roomId)
        .users
    );


}


// ADD saveRoom() HERE


saveRoom(roomId){


    const room =
    this.getRoom(roomId);



    database.saveSession(

        roomId,

        room.drawingState.getState()

    );


}


}



module.exports =
new RoomManager();
function saveLocalRoom(roomId){


    localStorage.setItem(
        "lastRoom",
        roomId
    );


}



function getLastRoom(){


    return localStorage.getItem(
        "lastRoom"
    );


}
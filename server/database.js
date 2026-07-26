const fs = require("fs");
const path = require("path");


const SESSION_PATH =
path.join(__dirname,"sessions");



if(!fs.existsSync(SESSION_PATH)){

    fs.mkdirSync(
        SESSION_PATH
    );

}



class Database {



    saveSession(roomId,operations){


        const filePath =
        path.join(
            SESSION_PATH,
            `${roomId}.json`
        );


        const data={

            roomId:roomId,

            updatedAt:
            new Date().toISOString(),

            operations:operations

        };



        fs.writeFileSync(

            filePath,

            JSON.stringify(
                data,
                null,
                2
            )

        );


    }





    loadSession(roomId){


        const filePath =
        path.join(
            SESSION_PATH,
            `${roomId}.json`
        );



        if(!fs.existsSync(filePath)){

            return [];

        }



        const data =
        JSON.parse(
            fs.readFileSync(
                filePath
            )
        );



        return data.operations || [];


    }





    deleteSession(roomId){


        const filePath =
        path.join(
            SESSION_PATH,
            `${roomId}.json`
        );



        if(fs.existsSync(filePath)){


            fs.unlinkSync(
                filePath
            );


        }


    }



}



module.exports =
new Database();
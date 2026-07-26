class DrawingState {


constructor(initialState=[]){


    this.operations =
    initialState;


    this.redoStack=[];


}




addOperation(operation){


    this.operations.push(
        operation
    );


    this.redoStack=[];


}





undo(){


    if(this.operations.length===0)

        return null;



    const operation =
    this.operations.pop();



    this.redoStack.push(
        operation
    );



    return operation;


}





redo(){


    if(this.redoStack.length===0)

        return null;



    const operation =
    this.redoStack.pop();



    this.operations.push(
        operation
    );



    return operation;


}





getState(){


    return this.operations;


}



}



module.exports =
DrawingState;
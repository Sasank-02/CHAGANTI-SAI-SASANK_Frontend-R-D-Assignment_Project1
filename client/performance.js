let frameCount = 0;

let lastTime = performance.now();


let fps = 0;



function calculateFPS(){


    frameCount++;


    const currentTime =
    performance.now();



    if(
        currentTime-lastTime >=1000
    ){


        fps=frameCount;


        frameCount=0;


        lastTime=currentTime;



        document.getElementById(
            "fps"
        ).innerText=fps;



    }



    requestAnimationFrame(
        calculateFPS
    );


}



calculateFPS();





let pingTime=0;



function sendPing(){


    pingTime =
    Date.now();


    socket.emit(
        "ping-test"
    );


}



setInterval(
    sendPing,
    2000
);





socket.on(
"pong-test",
()=>{


    const latency =
    Date.now()-pingTime;



    document.getElementById(
        "latency"
    ).innerText =
    latency+" ms";


});
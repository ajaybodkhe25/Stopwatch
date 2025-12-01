let start =document.querySelector('#start');
let stop =document.querySelector('#stop');
let reset =document.querySelector('#reset');
let screen = document.querySelector('.stopwatch-screen');

let isRunning=false;

let timer=null;

let hours=0;
let minutes=0;
let seconds=0;


start.addEventListener('click',()=>{
    if(!isRunning){
        isRunning=true;
        timer = setInterval(() =>{
            seconds++;
            if(seconds===60){
                seconds=0;
                minutes++;
            }
            if(minutes===60){
                minutes=0;
                hours++;
            }
            updateScreen();
        }, 1000);

    }
});

stop.addEventListener('click',()=>{
    isRunning=false;
    clearInterval(timer);
    updateScreen();
});
reset.addEventListener('click',()=>{
    isRunning=false;
    clearInterval(timer);
    hours=0;
    minutes=0;
    seconds=0;
    updateScreen();
});
function updateScreen(){
    let h=hours<10 ? "0" + hours : hours;
    let m=minutes<10 ? "0" + minutes : minutes;
    let s=seconds<10 ? "0" + seconds : seconds;
    screen.innerText=`${h}:${m}:${s}`;
}
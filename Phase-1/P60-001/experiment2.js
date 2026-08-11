// Adding a timer 

console.log( " Welcome to my timer"); 
console.log(" the 10 sec timer starts now")

let current = 1; 
const maxTime = 10 

const timer = setInterval(() =>{
    console.log(current); 
    if (current === maxTime){
        clearInterval(timer); // stop the timer
    }

    current++;
}, 1000) 
// set interbal takes a delay parameter that runs the code
// at the interval of the delay. so each console log will run 
// every second. 


setTimeout(()=>{
console.log('will i interrupt? ');
},3000) 
// set time out deplay the execution of the console log by what was given in the delay parameters 
// in this example the log statement is delayed by 3 seconds 


// becuase the time out is running after 3 seconds
// it interrupts my inteval console at the 3 second mark. 

setTimeout(()=>{
console.log('will i run immediatly? ');
},0) 
// setting the delay at 0 doesnt mean run immediatly. 
// it should run after any syncranous tasks but 
// will not interrupt any scheduled asyncranous tasks 
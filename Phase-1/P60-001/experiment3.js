// adding promises 
console.log("promise test ")

setTimeout(()=>{
    console.log(" 3 seconds later ")
}, 3000)

Promise.resolve().then(()=>{
    console.log("promise resolved"); 
})

console.log("the end")

// the end will print before the promise because 
// "the end"is syncranous and the promise is asyncranous. 
// the promise does resolve before the time out because the asyncranous 
// task was completed before the time ran out 

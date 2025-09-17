// for(let i =1; i <= 10; i++) {
//     console.log(`Number: ${i}`);
// }

// for (let i = 1; i <=19; i=i+2) {
//     console.log(i);
// }

// console.log("Backwards");

// for (let i = 19; i >= 1; i = i-2)

//     console.log(i);
    

// for (let i = 2; i<=10; i = i+2)
//     console.log(i)

// console.log("Backard  class")

// for(let i = 10; i>=2; i=i-2)
//     console.log(i);


// for(i=1; i>=1; i++)
//     console.log(i);
    
    

const favmovie = "Avtar";
let guess = prompt("Guess my favotite movie:");

while((guess!=favmovie) && (guess!="quit")) {
    guess=prompt("Wrong guess, Please try again");
    
}

if(guess==favmovie){
    console.log("Congrats!");
    
}
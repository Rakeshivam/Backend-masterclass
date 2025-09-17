let a = 6;
let b = 12;
let c = 8;

//!Important
// Determine the largest of three numbers


if(a>b) {
    if (a>c) {
        console.log(a, "is largest");
    }
    else {
        console.log(c, "is largest");
    }
} else {
    if(b>c) {
        console.log(b, "is largest");
    }
    else {
        console.log(c, "is largest");
    }   
}

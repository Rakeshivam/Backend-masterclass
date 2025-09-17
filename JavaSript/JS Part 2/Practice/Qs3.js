let str = "apple";

// Check if the string starts with 'a' and has more than 3 characters


if(str[0] === "a" && str.length > 3) {
    console.log("It is a good string");
}
else{ 
    console.log("It is not a good string");
}



let color = "green";
// traffic light system

switch(color) {
    case "red":
        console.log("Stop! The color is red.");
        break;
    case "yellow":
        console.log("Slow down! the color is yellow.");
        break;
    case "green":
        console.log("Go! The color is green.");
        break;
    default:
        console.log("The light is not working.");
}
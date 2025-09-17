let day = 5;

// Using switch statement to print the day of the week using a number variable 'day'
// 1 for Monday, 2 for Tuesday, ..., 7 for Sunday

switch(day) {
    case 1:
        console.log("1=Monday");
        break;
    case 2:
        console.log("2=Tuesday");
        break;
    case 3:
        console.log("3=Wednesday");
        break;
    case 4:
        console.log("4=Thursday");
        break;  
    case 5:
        console.log("5=Friday");
        break;
    case 6:
        console.log("6=Saturday");
        break;
    case 7:
        console.log("7=Sunday, Fun day!");
        break;
    default:
        console.log("Invalid day number. Please enter a number between 1 and 7.");
        
}
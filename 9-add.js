// This script defines a function to add two integers and prints the result.

function add(a, b) {
    // Convert string arguments to integers using parseInt(). return parseInt(a) + parseInt(b);}

    // Get the two command-line arguments
    const num1 = process.argv[2];
    const num2 = process.argv[3];

    // Check if both arguments are provided
    if (num1 === undefined || num2 === undefined) {
        console.log("NaN");}
        else {
            // Call the add function and print the result.
            console.log(add(num1, num2));
        }
}
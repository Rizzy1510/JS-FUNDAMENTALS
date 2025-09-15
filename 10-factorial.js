function factorial(n) {
    // If the input is not a number or is NaN, return 1 as specified.
    if (isNaN(n) || typeof n !== 'number') {return 1;}
    // Convert the input to an integer to handle cases like "3.14".
    n = parseInt(n, 10);
    // Base case: The factorial of 0 and 1 is 1.
    if (n ===0 || n === 1) { return 1;}
    // Recursive step: n! = n * (n-1)!
    return n * factorial(n-1);}
    // Get the first command-line argument.
    // process.argv[0] is 'node', process.argv[1] is the script path,
    // and process.argv[2] is the first argument.
    const arg = process.argv[2];
    // Check if an argument was provided.
    if (arg === undefined) {
        console.log(1);}
    else {
    // Parse the argument as a number and compute the factorial.
    const num = Number(arg);
    const result = factorial(num);
    // Print the result to the console.
    console.log(result)
    }
    }
}
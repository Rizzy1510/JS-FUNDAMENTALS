const size = process.argv[2];

if (isNaN(parseInt(size))) {
    console.log("Missing size");}
    else {
        const parsedSize = parseInt(size);
if (parsedSize > 0) {
    for (let i = 0; i < parsedSize; i++) {
        let row = '';
        for (let j = 0; j < parsedSize; j++) {
            row += 'X';
        }
        console.log(row)
    }
}
    }
}
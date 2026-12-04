let n = 4;
for (let i = 1; i <= n; i++){

    for (let s = 0; s < n - i; s++){
        process.stdout.write(" ");
    }

    for (let j = 0; j < 2 * i - 1; j++){
        process.stdout.write("*");
    }

    console.log();
}
function div_3(n) {
    let sum = 0;
    for (let i = 3; i <= n; i += 3) {
        sum += i;
    }
    console.log(sum);
}

div_3(7);

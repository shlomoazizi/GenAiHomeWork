function IsModNumber(num1, num2) {
    console.log(num1 % num2 === 0 ? "Num1 no mod" : "Num1 is  mod");
    console.log(num2 % num1 === 0 ? "Num1 no mod" : "Num2 is  mod");
}
IsModNumber(400,400);

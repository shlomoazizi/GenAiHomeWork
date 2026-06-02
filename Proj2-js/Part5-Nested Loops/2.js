function getNumbersBetween(num1, num2) {
  const result = [];

  if (num1 === num2) {
   
    result.push(num1, num1);
  } else if (num1 < num2) {
   
    for (let i = num1; i <= num2; i++) {
      result.push(i);
    }
  } else {
   
    for (let i = num1; i >= num2; i--) {
      result.push(i);
    }
  }

  return result;
}

function processArrayOfTen(numbers) {
  const finalArray = [];

  for (let i = 0; i < numbers.length - 1; i++) {
    // מקבלים את המערך עבור הזוג הנוכחי
    const pairResult = getNumbersBetween(numbers[i], numbers[i + 1]);
    
    // אם זו לא הבדיקה של הזוג הראשון, נסיר את המספר הפותח כדי למנוע כפילות
    if (i > 0) {
      pairResult.shift(); 
    }
    
    // הוספת התוצאות למערך הכללי
    finalArray.push(...pairResult);
  }

  return finalArray;
}
const myNumbers = [2, 5, 4, 4, 2, 6, 8, 7, 9, 10];

// קריאה לפונקציה והדפסת התוצאה
const result = processArrayOfTen(myNumbers);
console.log("orignal array", myNumbers);
console.log(" ============== ");
console.log("new", result);
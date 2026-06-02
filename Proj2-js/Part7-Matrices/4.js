let currSumrow;
let highSumrow = 0; 
let indexRow = 0; 
let maxIndexRow; 

const myArray = [
  7, 2, 9, 4, 4, 1, 8, 3, 6, 5,
  3, 8, 1, 7, 2, 10, 9, 4, 5, 6,
  1, 5, 10, 2, 6, 8, 4, 9, 3, 6,
  9, 1, 6, 3, 8, 60, 2, 10, 7, 4,
  5, 9, 2, 8, 5, 4, 7, 10, 6, 3,
  8, 4, 7, 1, 10, 9, 5, 3, 2, 6,
  4, 10, 3, 9, 0, 2, 8, 1, 5, 7,
  2, 7, 5, 4, 9, 5, 3, 8, 10, 6,
  10, 3, 8, 5, 4, 7, 1, 6, 9, 2,
  6, 1, 4, 10, 3, 8, 9, 5, 7, 8
];

function Sumrow(numbers){
  let totalSum = 0; 
  for (let i = 0; i < numbers.length; i++) {
    totalSum += numbers[i]; 
  }
  return totalSum;
}

function main(arr) {
  let onerow = [];
  for (let i = 0; i < arr.length; i++) {
    
    // שימוש באופרטור || (או) וסידור הסוגריים
    if (arr[i] % 7 === 0 || arr[i] % 5 === 0) {
      onerow.push(0);
    } else {
      onerow.push(arr[i]);
    }
      
    if (onerow.length === 10) {
      indexRow++; // מקדמים את מספר השורה
      
      console.log(onerow); // מדפיס את השורה עם האפסים
      
      // מחשבים את סכום השורה המעודכנת כדי למצוא את המקסימום
      currSumrow = Sumrow(onerow);
      if (currSumrow > highSumrow) {
        highSumrow = currSumrow;
        maxIndexRow = indexRow;
      }
      
      onerow = []; // מאפסים את השורה לקראת העשירייה הבאה
    }
  }
  
  console.log("השורה עם הסכום הגבוה ביותר היא שורה מספר:", maxIndexRow, "והסכום שלה הוא:", highSumrow);
}

// קוראים לפונקציה בשם החדש שלה
main(myArray);
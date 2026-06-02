function print_frames() {
  let onerow = [];
  let numrow = 0; // עוקב אחרי מספר השורה הנוכחית (0 עד 9)

  for (let i = 0; i < 100; i++) {
    let numcol = onerow.length; // עוקב אחרי מספר העמודה הנוכחית (0 עד 9)
    
    // מחשבים את המרחק של התא הנוכחי מ-4 הקצוות של המטריצה
    let distTop = numrow;
    let distBottom = 9 - numrow;
    let distLeft = numcol;
    let distRight = 9 - numcol;
    
    // מוצאים מהו המרחק הקטן ביותר (הקצה הכי קרוב), ומוסיפים 1
    let cellValue = Math.min(distTop, distBottom, distLeft, distRight) + 1;
    
    // דוחפים את המספר שחישבנו לשורה במקום "x"
    onerow.push(cellValue);
    
    if (onerow.length === 10) {
      const withSpace = onerow.join(" ");
      console.log(withSpace);    
      
      onerow = []; // איפוס שורה
      numrow++;    // קידום מספר השורה
    }
  }
}

print_frames();
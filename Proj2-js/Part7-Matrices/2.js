function print_x() {
  
let onerow =[]
let numrow = 0
let numrowleft = 9
   for (let i = 0; i < 100; i++) {
    onerow.push("x");
    if (onerow.length === 10) {
      onerow[numrow] = "O";
      onerow[numrowleft] = "O";
      const withSpace = onerow.join(" ");
      console.log(withSpace);    
     
      onerow = []; 
      numrow++  
      numrowleft--
      
    }
  }
}

print_x()
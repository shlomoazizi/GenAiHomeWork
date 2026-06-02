function matrix() {
  const finalArray = [];
let onerow =[]
  
  
  
   for (let i = 0; i < 100; i++) {
    onerow.push(i);
    if (onerow.length === 10) {
      const withSpace = onerow.join(" ");
      console.log(withSpace);    
     
      onerow = [];   
    }
  }
}

matrix()
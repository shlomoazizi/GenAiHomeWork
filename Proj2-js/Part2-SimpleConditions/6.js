function calcSalary(salary) {
    let percent_5 = 0.05;
    let percent_10 = 0.10;
    let final_percent = 0;
    
    
    let newSalary_10 = salary + (salary * percent_10);
    let finalSalary; 

    
    if (newSalary_10 > 6000) {
        finalSalary = salary + (salary * percent_5);
        final_percent = percent_5;
    } else {
        finalSalary = salary + (salary * percent_10);
        final_percent = percent_10;
    } 
   
    console.log('Original:', salary, '| Final:', finalSalary , '| Raise:', (final_percent * 100), '%'); 
}

calcSalary(5500);
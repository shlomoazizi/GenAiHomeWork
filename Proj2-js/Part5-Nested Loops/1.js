
function schoolAverages() {
    let totalSchoolSum = 0;
    
    for (let i = 1; i <= 100; i++) {
        let studentSum = 0;
        for (let j = 1; j <= 10; j++) {
            // let grade = getGrade(); 
            let grade = 90; // דוגמה
            studentSum += grade;
        }
        let studentAvg = studentSum / 10;
        console.log(`Student ${i} average: ${studentAvg}`);
        totalSchoolSum += studentSum;
    }
    
    console.log(`Overall school average: ${totalSchoolSum / 1000}`);
}

schoolAverages()
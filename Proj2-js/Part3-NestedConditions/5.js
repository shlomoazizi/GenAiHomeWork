function calculateTax(name, originalIncome) {
  let income = originalIncome;
  let tax = 0;

  // חישוב מס שולי בשיטת Fall-through (ללא פקודת break)
  switch (true) {
    case income > 220000:
      tax += (income - 220000) * 0.50; // 50% על מה שמעל 220 אלף
      income = 220000;                 // מעדכנים את שארית ההכנסה למדרגה הבאה
      
    case income > 120000:
      tax += (income - 120000) * 0.40; // 40% על מה שמעל 120 אלף
      income = 120000;
      
    case income > 46000:
      tax += (income - 46000) * 0.30;  // 30% על מה שמעל 46 אלף
      income = 46000;
      
    case income > 22000:
      tax += (income - 22000) * 0.20;  // 20% על מה שמעל 22 אלף
      income = 22000;
      
    case income > 0:
      tax += income * 0.10;            // 10% על ה-22 אלף הראשונים
  }

  let netIncome = originalIncome - tax;
  console.log('Mr', name, '| Gross Salary:', originalIncome, '| Net Salary:', netIncome);
  
  return netIncome;
}
calculateTax('ttttt', 45000) {

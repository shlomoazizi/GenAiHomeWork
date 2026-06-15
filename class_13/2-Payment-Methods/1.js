// 1. הגדרת פונקציית הבנאי (Constructor)
function PaymentMethod(ownerName) {
  this.ownerName = ownerName; // תכונה: שם בעל אמצעי התשלום
}

// 2. הוספת מתודת ה-Prototype בשם pay(amount)
// מתודה זו משמשת כ"מקום שמור" (Placeholder) ונועדה להידרס על ידי הבנים
PaymentMethod.prototype.pay = function(amount) {
  console.log("pay() not implemented");
};

// 3. הוספת מתודת ה-Prototype בשם receipt(amount)
// מתודה זו משותפת לכל אמצעי התשלום ומנהלת את תהליך הפקת הקבלה
PaymentMethod.prototype.receipt = function(amount) {
  this.pay(amount); // הפעלת מתודת התשלום (בזמן ריצה יופעל ה-pay הספציפי של הבן)
  console.log(`Receipt sent to ${this.ownerName}`);
};

// ==========================================
// בדיקה והרצה (כדי לראות פלט בקונסול)
// ==========================================
const genericPayment = new PaymentMethod("ישראל ישראלי");

// קריאה למתודה receipt שמפעילה גם את pay
genericPayment.receipt(500);
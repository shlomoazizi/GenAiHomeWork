// ==========================================
// 1. הגדרת בנאי הבסיס (האבא) - PaymentMethod
// ==========================================
function PaymentMethod(ownerName) {
  this.ownerName = ownerName;
}

PaymentMethod.prototype.pay = function(amount) {
  console.log("pay() not implemented");
};

PaymentMethod.prototype.receipt = function(amount) {
  this.pay(amount); // כאן יופעל ה-pay הדרוס של כרטיס האשראי
  console.log(`Receipt sent to ${this.ownerName}`);
};


// ==========================================
// 2. הגדרת הבנאי היורש (הבן) - CreditCard
// ==========================================
function CreditCard(ownerName, cardNumber) {
  // א. הורשת התכונה ownerName מ-PaymentMethod באמצעות call
  PaymentMethod.call(this, ownerName);
  
  // ב. הוספת התכונה הייחודית של כרטיס אשראי
  this.cardNumber = cardNumber; // נניח שמדובר במחרוזת (String) של ספרות
}

// ג. הורשת מתודות ה-Prototype מ-PaymentMethod
CreditCard.prototype = Object.create(PaymentMethod.prototype);

// ד. איפוס ה-constructor שיצביע חזרה על CreditCard
CreditCard.prototype.constructor = CreditCard;

// ה. דריסת (Override) המתודה pay(amount) במיוחד עבור כרטיס אשראי
CreditCard.prototype.pay = function(amount) {
  // המרת מספר הכרטיס למחרוזת ושימוש ב-slice(-4) כדי לקחת רק את 4 הספרות האחרונות
  const last4Digits = String(this.cardNumber).slice(-4);
  console.log(`Charging ${amount} NIS to card ending in ${last4Digits}`);
};


// ==========================================
// 3. יצירת האובייקט והפעלה (כדי שידפיס!)
// ==========================================

// יצירת מופע חדש של כרטיס אשראי (עם מספר כרטיס לדוגמה)
const myCard = new CreditCard("יוסי כהן", "4580123456789922");

// קריאה למתודה receipt() שהורשה מהאבא, שמפעילה את ה-pay() הדרוס של הבן
myCard.receipt(250);
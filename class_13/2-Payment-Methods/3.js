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
  this.pay(amount); // כאן יופעל ה-pay הדרוס של PayPal
  console.log(`Receipt sent to ${this.ownerName}`);
};


// ==========================================
// 2. הגדרת הבנאי היורש (הבן) - PayPal
// ==========================================
function PayPal(ownerName, email) {
  // א. הורשת התכונה ownerName מ-PaymentMethod באמצעות call
  PaymentMethod.call(this, ownerName);
  
  // ב. הוספת התכונה הייחודית של PayPal
  this.email = email;
}

// ג. הורשת מתודות ה-Prototype מ-PaymentMethod
PayPal.prototype = Object.create(PaymentMethod.prototype);

// ד. איפוס ה-constructor שיצביע חזרה על PayPal
PayPal.prototype.constructor = PayPal;

// ה. דריסת (Override) המתודה pay(amount) במיוחד עבור PayPal
PayPal.prototype.pay = function(amount) {
  console.log(`Sending ${amount} NIS via PayPal to ${this.email}`);
};


// ==========================================
// 3. יצירת האובייקט והפעלה (כדי שידפיס!)
// ==========================================

// יצירת מופע חדש של חשבון PayPal
const myPayPal = new PayPal("דנה לוי", "dana@example.com");

// קריאה למתודה receipt() שהורשה מהאבא, שמפעילה את ה-pay() הדרוס של PayPal
myPayPal.receipt(500);
// =================================================================
// 1. הגדרת בנאי הבסיס (האבא) והמתודות שלו
// =================================================================
function PaymentMethod(ownerName) {
  this.ownerName = ownerName;
}

PaymentMethod.prototype.pay = function(amount) {
  console.log("pay() not implemented");
};

PaymentMethod.prototype.receipt = function(amount) {
  this.pay(amount); // קריאה דינמית ל-pay (כאן קורה הקסם הפולימורפי!)
  console.log(`Receipt sent to ${this.ownerName}`);
};

// =================================================================
// 2. הגדרת שלושת הבנאים היורשים (הבנים) ודריסת מתודת ה-pay
// =================================================================

// א. כרטיס אשראי
function CreditCard(ownerName, cardNumber) {
  PaymentMethod.call(this, ownerName);
  this.cardNumber = cardNumber;
}
CreditCard.prototype = Object.create(PaymentMethod.prototype);
CreditCard.prototype.constructor = CreditCard;
CreditCard.prototype.pay = function(amount) {
  const last4Digits = String(this.cardNumber).slice(-4);
  console.log(`Charging ${amount} NIS to card ending in ${last4Digits}`);
};

// ב. פייפאל
function PayPal(ownerName, email) {
  PaymentMethod.call(this, ownerName);
  this.email = email;
}
PayPal.prototype = Object.create(PaymentMethod.prototype);
PayPal.prototype.constructor = PayPal;
PayPal.prototype.pay = function(amount) {
  console.log(`Sending ${amount} NIS via PayPal to ${this.email}`);
};

// ג. העברה בנקאית
function BankTransfer(ownerName, iban) {
  PaymentMethod.call(this, ownerName);
  this.iban = iban;
}
BankTransfer.prototype = Object.create(PaymentMethod.prototype);
BankTransfer.prototype.constructor = BankTransfer;
BankTransfer.prototype.pay = function(amount) {
  console.log(`Transferring ${amount} NIS from IBAN ${this.iban}`);
};


// =================================================================
// 3. הפעלת הפולימורפיזם: יצירת המערך והלולאה
// =================================================================

// יצירת מערך המכיל מופע (Instance) אחד מכל סוג תשלום
const paymentMethodsArray = [
  new CreditCard("יוסי כהן", "4580123456789922"),
  new PayPal("דנה לוי", "dana@example.com"),
  new BankTransfer("אבי לוי", "IL9301200000000123456789")
];

console.log("--- תחילת ריצה על הלולאה הפולימורפית --- \n");

// ריצה בלולאה על המערך וקריאה לאותה מתודה בדיוק עבור כל איבר
paymentMethodsArray.forEach(method => {
  method.receipt(500); // פקודה אחידה לחלוטין לכולם!
  console.log("-----------------------------------------"); // קו מפריד ויזואלי
});
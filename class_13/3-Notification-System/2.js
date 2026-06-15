// ==========================================
// 1. בנאי הבסיס (האבא) - מהסעיף הקודם
// ==========================================
function Notification(sender, message) {
  this.sender = sender;
  this.message = message;
  this.sent = false;
}

Notification.prototype.send = function() {
  console.log("send() not implemented");
};

Notification.prototype.log = function() {
  this.send(); // כאן יופעל ה-send הדרוס של המייל!
  this.sent = true;
  console.log(`[LOG] notification from ${this.sender} sent: ${this.sent}`);
};


// ==========================================
// 2. הגדרת הבנאי היורש - EmailNotification
// ==========================================
function EmailNotification(sender, message, toEmail) {
  // א. הורשת התכונות (sender, message) מ-Notification באמצעות call
  Notification.call(this, sender, message);
  
  // ב. הוספת התכונה הייחודית החדשה
  this.toEmail = toEmail;
}

// ג. הורשת מתודות ה-Prototype מ-Notification
EmailNotification.prototype = Object.create(Notification.prototype);

// ד. איפוס ה-constructor שיצביע חזרה על EmailNotification
EmailNotification.prototype.constructor = EmailNotification;

// ה. דריסת (Override) המתודה send() במיוחד עבור מייל
EmailNotification.prototype.send = function() {
  console.log(`Email to ${this.toEmail}: ${this.message}`);
};


// ==========================================
// 3. יצירת האובייקט והפעלה (כדי שידפיס!)
// ==========================================

// יצירת מופע (Instance) חדש של התראת מייל
const myEmail = new EmailNotification("גוגל", "יש לך התראה חדשה", "user@example.com");

// הפעלת מתודת הלוג שמריצה את הכל ומדפיסה לקונסול
myEmail.log();
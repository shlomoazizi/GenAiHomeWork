// ==========================================
// 1. בנאי הבסיס (האבא) - Notification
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
  this.send();       // כאן יופעל ה-send הדרוס של ה-SMS!
  this.sent = true;
  console.log(`[LOG] notification from ${this.sender} sent: ${this.sent}`);
};


// ==========================================
// 2. הגדרת הבנאי היורש (הבן) - SMSNotification
// ==========================================
function SMSNotification(sender, message, phone) {
  // א. הורשת התכונות (sender ו-message) מ-Notification באמצעות call
  Notification.call(this, sender, message);
  
  // ב. הוספת התכונה החדשה: phone
  this.phone = phone;
}

// ג. הורשת מתודות ה-Prototype מ-Notification
SMSNotification.prototype = Object.create(Notification.prototype);

// ד. איפוס ה-constructor שיצביע חזרה על SMSNotification
SMSNotification.prototype.constructor = SMSNotification;

// ה. דריסת המתודה send() במיוחד עבור SMS
SMSNotification.prototype.send = function() {
  console.log(`SMS to ${this.phone}: ${this.message}`);
};


// ==========================================
// 3. יצירת האובייקט והפעלה (כדי שידפיס!)
// ==========================================

// יצירת מופע (Instance) חדש של התראת SMS
const mySms = new SMSNotification("מערכת", "הקוד עובד ומדפיס בהצלחה!", "050-1234567");

// הפעלת מתודת הלוג שמריצה את הכל ומדפיסה לקונסול
mySms.log();
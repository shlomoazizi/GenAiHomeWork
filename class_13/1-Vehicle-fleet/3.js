// ==========================================
// 1. הגדרת בנאי הבסיס (האבא) - Notification
// ==========================================
function Notification(sender, message) {
  this.sender = sender;
  this.message = message;
  this.sent = false; // ברירת מחדל: ההודעה עדיין לא נשלחה
}

// מתודה כללית ב-Prototype של האבא
Notification.prototype.send = function() {
  console.log("send() not implemented");
};

// מתודה ב-Prototype של האבא שמנהלת את הלוג והשליחה
Notification.prototype.log = function() {
  this.send();       // הפעלת פונקציית השליחה (כאן יופעל ה-send הדרוס של ה-SMS)
  this.sent = true;  // עדכון הסטטוס ל-true
  console.log(`[LOG] notification from ${this.sender} sent: ${this.sent}`);
};


// ==========================================
// 2. הגדרת הבנאי היורש (הבן) - SMSNotification
// ==========================================
function SMSNotification(sender, message, phone) {
  // א. הורשת התכונות (sender ו-message) מ-Notification באמצעות call
  Notification.call(this, sender, message);
  
  // ב. הוספת התכונה הייחודית של ה-SMS
  this.phone = phone;
}

// ג. הורשת מתודות ה-Prototype מ-Notification באמצעות Object.create
SMSNotification.prototype = Object.create(Notification.prototype);

// ד. איפוס ה-constructor שיצביע חזרה על SMSNotification
SMSNotification.prototype.constructor = SMSNotification;

// ה. דריסת (Override) המתודה send() במיוחד עבור SMS
SMSNotification.prototype.send = function() {
  console.log(`SMS to ${this.phone}: ${this.message}`);
};


// ==========================================
// 3. יצירת האובייקט והפעלה (כדי שידפיס!)
// ==========================================

// יצירת מופע (Instance) חדש של הודעת SMS
const mySms = new SMSNotification("מערכת הבנק", "חשבונך חויב ב-50 שקלים", "050-1234567");

// קריאה למתודה log() שמפעילה את הכל ומדפיסה לקונסול
mySms.log();
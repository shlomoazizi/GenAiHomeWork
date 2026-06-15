// ==========================================
// 1. הגדרת בנאי הבסיס - Notification
// ==========================================
function Notification(sender, message) {
  this.sender = sender;
  this.message = message;
  this.sent = false; // ברירת מחדל
}

// מתודת prototype של בסיס - ברירת מחדל במקרה שלא נדרסה
Notification.prototype.send = function() {
  console.log("send() not implemented");
};

// מתודת prototype שמפעילה את send ומעדכנת סטטוס
Notification.prototype.log = function() {
  this.send(); // כאן יבוא לידי ביטוי הפולימורפיזם
  this.sent = true;
  console.log(`[LOG] notification from ${this.sender} sent: ${this.sent}`);
};


// ==========================================
// 2. הגדרת הבנאי היורש - EmailNotification
// ==========================================
function EmailNotification(sender, message, toEmail) {
  // הורשת התכונות (Properties) מ-Notification
  // משתמשים ב-call כדי להריץ את בנאי האב על האובייקט הנוכחי
  Notification.call(this, sender, message);
  
  // הוספת התכונה הייחודית למייל
  this.toEmail = toEmail;
}

// הורשת מתודות ה-Prototype מ-Notification
EmailNotification.prototype = Object.create(Notification.prototype);

// איפוס ה-constructor שיצביע חזרה על EmailNotification
EmailNotification.prototype.constructor = EmailNotification;

// דריסת (Override) המתודה send() עבור אימייל
EmailNotification.prototype.send = function() {
  console.log(`Email to ${this.toEmail}: ${this.message}`);
};


// ==========================================
// בדיקה והרצה (Verification)
// ==========================================
const myEmail = new EmailNotification("גוגל", "יש לך התראה חדשה", "user@example.com");

// קריאה ל-log() שהורשה מ-Notification
myEmail.log(); 

/* פלט צפוי בקונסול:
Email to user@example.com: יש לך התראה חדשה
[LOG] notification from גוגל sent: true
*/
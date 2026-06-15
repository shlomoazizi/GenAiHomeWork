// 1. הגדרת פונקציית הבנאי (Constructor) עם התכונות הנדרשות
function Notification(sender, message) {
  this.sender = sender;   // שם השולח
  this.message = message; // תוכן ההודעה
  this.sent = false;      // סטטוס שליחה (ברירת מחדל false)
}

// 2. הגדרת מתודת הפרוטוטייפ send()
Notification.prototype.send = function() {
  console.log("send() not implemented");
};

// 3. הגדרת מתודת הפרוטוטייפ log()
Notification.prototype.log = function() {
  this.send();       // קריאה למתודת ה-send (שתשתנה באופן דינמי אצל הבנים)
  this.sent = true;  // עדכון הסטטוס ל-true
  console.log(`[LOG] notification from ${this.sender} sent: ${this.sent}`);
};


// ==========================================
// דוגמת הרצה (כדי לוודא הדפסה בקונסול!)
// ==========================================
const myNotice = new Notification("System", "Hello World");
myNotice.log();
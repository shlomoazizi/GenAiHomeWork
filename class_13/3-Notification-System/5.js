// 1. הגדרת המחלקה (כולל תיקון שם המתודה ל-log)
class PushNotification {
  constructor(sender, message, deviceId) {
    this.sender = sender;
    this.message = message;
    this.deviceId = deviceId;
  }

  // הגדרת המתודה log כפי שנדרש בלולאה
  log() {
    console.log(`Push to device ${this.deviceId}: ${this.message}`);
  }
}

// 2. יצירת מערך של שלושה אובייקטים (Instances)
const notifications = [
  new PushNotification("AppTeam", "Welcome to the app!", "Device-1"),
  new PushNotification("AppTeam", "You have a new friend request.", "Device-2"),
  new PushNotification("AppTeam", "Battery is running low.", "Device-3")
];

// 3. ריצה בלולאה וקריאה ל-()log עבור כל אחד מהם
for (const notification of notifications) {
  notification.log();
}
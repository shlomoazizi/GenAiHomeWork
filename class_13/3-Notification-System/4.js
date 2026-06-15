// Base class (assumed)
class Notification {
  constructor(sender, message) {
    this.sender = sender;
    this.message = message;
  }

  send() {
    console.log(`Default sending: ${this.message}`);
  }
}

// 1. Define PushNotification inheriting from Notification
class PushNotification extends Notification {
  constructor(sender, message, deviceId) {
    // Call the parent class's constructor
    super(sender, message); 
    
    // 2. Add deviceId property
    this.deviceId = deviceId; 
  }

  // 3. Override send() method
  send() {
    console.log(`Push to device ${this.deviceId}: ${this.message}`);
  }
}

// Example Usage:
const pushStr = new PushNotification("AppTeam", "Update available!", "Device-XYZ-123");
pushStr.send(); // Output: Push to device Device-XYZ-123: Update available!
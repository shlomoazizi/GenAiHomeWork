// הגדרת פונקציית הבנאי (Constructor)
function Vehicle(brand, speed) {
  this.brand = brand;
  this.speed = speed;
  this.running = false; // ברירת המחדל היא שהרכב לא מונע
}

// הוספת מתודת start לאובייקט ה-Prototype
Vehicle.prototype.start = function() {
  this.running = true;
  console.log(`${this.brand} engine started`);
};

// הוספת מתודת stop לאובייקט ה-Prototype
Vehicle.prototype.stop = function() {
  this.running = false;
  console.log(`${this.brand} engine stopped`);
};

// --- ביצוע (דוגמה לשימוש) ---
const myCar = new Vehicle("Toyota", 120);

console.log(myCar.running); // false
myCar.start();              // מדפיס: Toyota engine started
console.log(myCar.running); // true
myCar.stop();               // מדפיס: Toyota engine stopped
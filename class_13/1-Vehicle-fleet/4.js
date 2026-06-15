// =================================================================
// א. הגדרת הבנאים ושרשרת ההורשה (מבוסס על הסעיפים הקודמים)
// =================================================================

// 1. רמה ראשונה - קבוצת הבסיס: Vehicle
function Vehicle(brand, speed) {
  this.brand = brand;
  this.speed = speed;
  this.running = false;
}
Vehicle.prototype.start = function() {
  this.running = true;
  console.log(`${this.brand} engine started`);
};
Vehicle.prototype.stop = function() {
  this.running = false;
  console.log(`${this.brand} engine stopped`);
};

// 2. רמה שנייה - יורש ראשון: Car
function Car(brand, speed, doors) {
  Vehicle.apply(this, [brand, speed]); // הורשת תכונות
  this.doors = doors;
}
Car.prototype = Object.create(Vehicle.prototype); // הורשת מתודות
Car.prototype.constructor = Car; // איפוס בנאי
Car.prototype.openTrunk = function() {
  console.log(`${this.brand} trunk is open`);
};

// 3. רמה שלישית - יורש שני: ElectricCar
function ElectricCar(brand, speed, doors, batteryLevel) {
  Car.apply(this, [brand, speed, doors]); // הורשת תכונות מ-Car (וממילא מ-Vehicle)
  this.batteryLevel = Math.min(Math.max(batteryLevel, 0), 100); // הגבלה לטווח 0-100
}
ElectricCar.prototype = Object.create(Car.prototype); // הורשת מתודות מ-Car
ElectricCar.prototype.constructor = ElectricCar; // איפוס בנאי
ElectricCar.prototype.charge = function() {
  this.batteryLevel = 100;
  console.log(`${this.brand} is fully charged`);
};


// =================================================================
// ב. שלב 4 - יצירת מופעים (Instances) ואימות הדרישות
// =================================================================

console.log("--- 1. יצירת המופעים ---");
const genericVehicle = new Vehicle("Generic Truck", 80);
const gasCar = new Car("Toyota Corolla", 140, 4);
const tesla = new ElectricCar("Tesla Model 3", 200, 4, 45);

// -----------------------------------------------------------------
console.log("\n--- 2. בדיקה: שלושתם יכולים לקרוא ל-start() ו-stop() ---");
genericVehicle.start();
gasCar.start();
tesla.start();

genericVehicle.stop();
gasCar.stop();
tesla.stop();

// -----------------------------------------------------------------
console.log("\n--- 3. בדיקה: Car ו-ElectricCar יכולים לקרוא ל-openTrunk() ---");
gasCar.openTrunk();   // יעבוד בהצלחה
tesla.openTrunk();    // יעבוד בהצלחה (ירש מ-Car)

try {
  genericVehicle.openTrunk(); // ייכשל! ל-Vehicle אין פרוטוטייפ כזה
} catch (error) {
  console.log(`אימות הצליח: Vehicle לא יכול לפתוח תא מטען. (שגיאה: ${error.message})`);
}

// -----------------------------------------------------------------
console.log("\n--- 4. בדיקה: רק ElectricCar יכול לקרוא ל-charge() ---");
tesla.charge(); // יעבוד בהצלחה

try {
  gasCar.charge(); // ייכשל! לרכב בנזין רגיל אין מטען
} catch (error) {
  console.log(`אימות הצליח: Car לא יכול להיטען. (שגיאה: ${error.message})`);
}

// -----------------------------------------------------------------
console.log("\n--- 5. בדיקה: בדיקת instanceof לכל שלוש הרמות ---");

console.log("בדיקות עבור genericVehicle:");
console.log(genericVehicle instanceof Vehicle);     // true
console.log(genericVehicle instanceof Car);         // false
console.log(genericVehicle instanceof ElectricCar); // false

console.log("\nבדיקות עבור gasCar (רכב בנזין):");
console.log(gasCar instanceof Vehicle);             // true  (כי Car יורש מ-Vehicle)
console.log(gasCar instanceof Car);                 // true
console.log(gasCar instanceof ElectricCar);         // false

console.log("\nבדיקות עבור tesla (רכב חשמלי):");
console.log(tesla instanceof Vehicle);              // true  (יורש דרך שרשרת הפרוטוטייפ)
console.log(tesla instanceof Car);                  // true  (יורש ישיר מ-Car)
console.log(tesla instanceof ElectricCar);          // true
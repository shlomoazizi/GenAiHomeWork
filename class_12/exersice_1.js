class CarWash {
  // משתנה סטטי השייך למחלקה כולה, ולא למופעים ספציפיים
  static totalWashes = 0;

  constructor(carModel, washType) {
    this.carModel = carModel;
    this.washType = washType;
  }

  // מתודות פרטיות - ניתן לקרוא להן רק מתוך המחלקה
  #spray() {
    console.log("Spraying water...");
  }

  #applysoap() {
    console.log("Applying soap...");
  }

  #dry() {
    console.log("Drying car...");
  }

  // מתודה פומבית שמפעילה את תהליך השטיפה
  startWash() {
    this.#spray();
    this.#applysoap();

    // בדיקה האם סוג השטיפה הוא 'full'
    if (this.washType === 'full') {
      this.#dry();
    }

    // הגדלת המונה הסטטי ב-1
    CarWash.totalWashes++;
    
    // הדפסת הודעת הסיום
    console.log(`${this.carModel} wash complete. Total washes today: ${CarWash.totalWashes}`);
  }
}

// === בדיקת הקוד כדי לקבל את הפלט המבוקש ===

const car1 = new CarWash('Toyota', 'basic');
car1.startWash();

const car2 = new CarWash('BMW', 'full');
car2.startWash();
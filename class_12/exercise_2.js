class ATM {
  // משתנה סטטי משותף לכל המופעים
  static totalTransactions = 0;

  constructor(bankName, initialBalance) {
    this.bankName = bankName;
    this.balance = initialBalance;
  }

  // מתודות פרטיות
  #verifyPin(pin) {
    if (pin === 1234) {
      return true;
    } else {
      console.log("Wrong PIN");
      return false;
    }
  }

  #updateBalance(amount) {
    this.balance -= amount;
  }

  #printReceipt(amount) {
    console.log(`Receipt: withdrew ${amount}. Remaining: ${this.balance}`);
  }

  // מתודה פומבית
  withdraw(pin, amount) {
    // 1. אימות קוד סודי
    if (!this.#verifyPin(pin)) {
      return; // עצירת הפעולה אם הקוד שגוי
    }

    // 2. בדיקת יתרה
    if (amount > this.balance) {
      console.log("Insufficient funds");
      return; // עצירת הפעולה אם אין מספיק כסף
    }

    // 3. ביצוע הפעולה אם הכל תקין
    this.#updateBalance(amount);
    this.#printReceipt(amount);
    
    // 4. הגדלת מונה הפעולות הכללי
    ATM.totalTransactions++;
  }
}

// === דוגמה לבדיקת הקוד ===

const myATM = new ATM('BankHapoalim', 1000);

// ניסיון משיכה עם קוד שגוי
myATM.withdraw(9999, 200); 
// פלט צפוי: Wrong PIN

// ניסיון משיכה עם סכום גדול מדי
myATM.withdraw(1234, 1500); 
// פלט צפוי: Insufficient funds

// משיכה תקינה
myATM.withdraw(1234, 300); 
// פלט צפוי: Receipt: withdrew 300. Remaining: 700

// בדיקת המונה הסטטי
console.log(`Total transactions globally: ${ATM.totalTransactions}`); 
// פלט צפוי: Total transactions globally: 1
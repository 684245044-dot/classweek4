class BankAccount {
  ownerName: string;
  balance: number;

  constructor(ownerName: string, balance: number) {
    this.ownerName = ownerName;
    this.balance = balance;
  }

  displayBalance() {
    console.log(`Account: ${this.ownerName}, Balance: $${this.balance}`);
  }

  deposit(amount: number) {
    this.balance += amount;
  }

  withdraw(amount: number) {
    if (amount > this.balance) {
      console.log("Insufficient funds");
    } else {
      this.balance -= amount;
    }
  }
}

const account = new BankAccount("John Doe", 1000);
account.displayBalance();

account.deposit(200);
account.displayBalance();
account.withdraw(2000);
account.displayBalance();



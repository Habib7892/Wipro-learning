class Account {
  private int accBalance;
  private String name;
  private String accType;
  private String accNo;

  public void setAccDetails(String accNo, String name, String accType, int accBalance) {
    this.accNo = accNo;
    this.name = name;
    this.accType = accType;
    this.accBalance = accBalance;
  }

  public void displayAccDetails() {
    System.out.println("Account Number: " + accNo);
    System.out.println("Name: " + name);
    System.out.println("Account Type: " + accType);
    System.out.println("Account Balance: " + accBalance);
  }
}

class Main {
  public static void main(String[] args) {
    Account myAcc = new Account();
    myAcc.setAccDetails("1234567890", "John Doe", "Savings", 5000);
    myAcc.displayAccDetails();

  }
}
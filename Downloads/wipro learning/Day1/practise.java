import java.util.Scanner;

class First {
  // Main Method
  public static void main(String[] ag) {
    // Input from the user
    Scanner myInput = new Scanner(System.in);
    System.out.println("Enter 1st number: ");
    int num1 = myInput.nextInt();
    System.out.println("Enter 2nd number: ");
    int num2 = myInput.nextInt();
    int sum = num1 + num2;
    System.out.println("The sum of the two numbers is: " + sum);
  }
}
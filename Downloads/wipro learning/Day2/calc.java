import java.util.Scanner;

public class calc {

  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    System.out.println("Enter number1");
    int num1 = sc.nextInt();
    System.out.println("Enter number2");
    int num2 = sc.nextInt();
    int choice;

    do {
      System.out.println("1.Addition\n2.Substraction\n3.Multiplication\n4.Division\n5.Modulus\n6.exit");
      System.out.println("Enter your choice:");
      choice = sc.nextInt();
      switch (choice) {
        case 1:
          addition(num1, num2);

          break;
        case 2:
          difference(num1, num2);

          break;
        case 3:
          multi(num1, num2);

          break;
        case 4:
          division(num1, num2);

          break;
        case 5:
          mod(num1, num2);

          break;
        case 6:
          System.out.println("exit");
          return;

        default:
          System.out.println("Invalid choice");
          break;
      }
    } while (choice != 6);

  }

  static void addition(int i, int j) {
    int sum = i + j;
    System.out.println("additon of 2 numbers is: " + sum);
  }

  static void difference(int i, int j) {
    int diff = i - j;
    System.out.println("difference of 2 numbers is: " + diff);
  }

  static void multi(int i, int j) {
    int m = i * j;
    System.out.println("multi of 2 numbers is: " + m);
  }

  static void division(int i, int j) {
    int d = i / j;
    System.out.println("division of 2 numbers is: " + d);
  }

  static void mod(int i, int j) {
    int m = i % j;
    System.out.println("Modulus of 2 numbers is: " + m);
  }
}

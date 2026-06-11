import java.util.Scanner;

class Example {
  // Main Method
  public static void main(String[] args) {
    String names[] = new String[10];
    Scanner myInput = new Scanner(System.in);
    for (int index = 0; index < names.length; index++) {
      System.out.println("Enter name at index " + index + ": ");
      names[index] = myInput.next();
    }
    for (int index = 0; index < names.length; index++) {
      System.out.println("Name at index " + index + ": " + names[index]);
    }
  }
}
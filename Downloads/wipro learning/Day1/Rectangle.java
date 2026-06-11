import java.util.Scanner;
import java.util.ArrayList;
import java.util.List;

class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    double length = sc.nextDouble();
    double width = sc.nextDouble();
    Rectangle rectangle1 = new Rectangle(length, width);
    double area1 = rectangle1.calculateArea();
    double perimeter1 = rectangle1.calculatePerimeter();

    System.out.println("Rectangle 1: ");
    System.out.println("Length: " + rectangle1.getLength());
    System.out.println("Width: " + rectangle1.getWidth());
    System.out.println("Area: " + area1);
    System.out.println("Perimeter: " + perimeter1);
  }
}

class Rectangle {
  double l;
  double w;

  Rectangle(double l, double w) {
    this.l = l;
    this.w = w;
  }

  public double calculateArea() {
    double area = this.l * this.w;
    return area;
  }

  public double calculatePerimeter() {
    double perimeter = 2 * (this.l + this.w);
    return perimeter;
  }

  public double getLength() {
    return this.l;
  }

  public double getWidth() {
    return this.w;
  }
}

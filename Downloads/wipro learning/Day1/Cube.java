import java.util.Scanner;

public class Cube {

  public static void main(String[] args) {
    Scanner s = new Scanner(System.in);
    Constructor cuboid1 = new Constructor();
    System.out.println("Constructor without parameter");
    cuboid1.displayVolume();

    System.out.println("Constructor with parameter");
    int l = s.nextInt();
    int w = s.nextInt();
    int h = s.nextInt();

    Constructor cuboid2 = new Constructor(l, w, h);
    cuboid2.displayVolume();
    s.close();
  }
}

class Constructor {
  double x;
  double y;
  double z;

  Constructor() {
    this.x = 10.0;
    this.y = 10.0;
    this.z = 10.0;
  }

  Constructor(double x, double y, double z) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  public void displayVolume() {
    double volume = this.x * this.y * this.z;
    System.out.println("Volume is " + volume);
  }

}

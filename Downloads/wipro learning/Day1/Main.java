public class Main {

  public static void main(String[] args) {

    Book book1 = new Book();
    Book book2 = new Book("Java Programming", "Sakshi", 2024);
    System.out.println("Book 1:");
    book1.displayInfo();

    System.out.println("Book 2:");
    book2.displayInfo();
  }

}

class Book {
  String title;
  String Author;
  int year;

  Book() {
    this.title = "Not specified";
    this.Author = "Unknown";
    this.year = 0;
  }

  Book(String title, String Author, int year) {
    this.title = title;
    this.Author = Author;
    this.year = year;
  }

  public void displayInfo() {
    System.out.println("Title: " + title);
    System.out.println("Author: " + Author);
    System.out.println("Year: " + year);
    System.out.println();
  }
}

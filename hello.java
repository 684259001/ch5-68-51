import java.util.Scanner;

public class hello {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("👤 กรุณาใส่ชื่อของคุณ: ");
        String name = scanner.nextLine();
        System.out.println("ชื่อ: " + name);

        // ปิด scanner (Optional but good practice)
        scanner.close();
    }
}
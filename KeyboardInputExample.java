import java.util.Scanner;

public class KeyboardInputExample {
    public static void main(String[] args) {
        // 1. สร้าง object Scanner รับค่าจาก System.in (คีย์บอร์ด)
        Scanner scanner = new Scanner(System.in);

        // 2. รับข้อมูลประเภทข้อความ (String)
        System.out.println("--- โปรแกรมเก็บข้อมูลนักเรียน ---");
        System.out.print("กรุณากรอกชื่อ-นามสกุล: ");
        String fullName = scanner.nextLine();

        // 3. รับข้อมูลประเภทตัวเลขจำนวนเต็ม (int)
        System.out.print("กรุณากรอกอายุ: ");
        int age = scanner.nextInt();

        // 4. รับข้อมูลประเภทตัวเลขทศนิยม (double)
        System.out.print("กรุณากรอกเกรดเฉลี่ย (GPA): ");
        double content = scanner.nextDouble();

        // แสดงผลข้อมูลที่ได้รับ
        System.out.println("\n-----------------------------");
        System.out.println("ข้อมูลที่คุณกรอกคือ:");
        System.out.println("ชื่อ: " + fullName);
        System.out.println("อายุ: " + age + " ปี");
        System.out.println("เกรดเฉลี่ย: " + content);
        System.out.println("-----------------------------");

        // ปิด Scanner
        scanner.close();
    }
}

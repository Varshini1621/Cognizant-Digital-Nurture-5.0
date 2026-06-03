public class TypeCastingExample7 {
    public static void main(String[] args) {

        double d = 99.99;
        int i = (int) d;

        System.out.println("Double Value: " + d);
        System.out.println("After Casting to int: " + i);

        int num = 50;
        double d2 = (double) num;

        System.out.println("Integer Value: " + num);
        System.out.println("After Casting to double: " + d2);
    }
}

import java.util.List;

record Person(String name, int age) {}

public class Records29 {
    public static void main(String[] args) {

        Person p1 = new Person("Ravi", 25);
        Person p2 = new Person("Anu", 17);
        Person p3 = new Person("Kiran", 30);

        System.out.println(p1);
        System.out.println(p2);
        System.out.println(p3);

        List<Person> people = List.of(p1, p2, p3);

        System.out.println("\nAge >= 18");

        people.stream()
              .filter(person -> person.age() >= 18)
              .forEach(System.out::println);
    }
}

import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

class Person {
    String name;
    int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

public int getAge(){
    return this.age;
}

    @Override
    public String toString() {
        return name + " (" + age + ")";
    }

}

public class Main{

    public static void main(String args[]){
        Integer arr[] = {1,2,3,4,5,6};
        
      List<Integer> numsList=  Arrays.stream(arr).map(num -> num * 2).collect(Collectors.toList());

    //   numsList.stream().filter(num -> num > 6).forEach(System.out::print);

      List<Integer> numsArrayList = Arrays.asList(1,2,3,4,5,6);

    //   numsArrayList.stream().sorted(Comparator.reverseOrder()).forEach(System.out::println);


      List<Person> personList = Arrays.asList(new Person("Arup", 24),
       new Person("Subham", 25), new Person("Priyesh",24), 
       new Person("kushal",27), new Person("Gourav", 28),
       new Person("Arup",24), new Person("Gourav", 28));


       personList.stream().sorted(Comparator.comparingInt(Person::getAge).reversed()).distinct()
       .forEach(System.out::println);
    }
}
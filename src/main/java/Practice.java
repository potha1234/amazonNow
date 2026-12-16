public class Practice {

    private int salary;

    public void setSalary(int salary) {
        if (salary > 0) {
            this.salary = salary;
        }
    }

    public int getSalary() {
        return salary;

    }
public static void main (String[] args) {
Practice practice = new Practice();
practice.setSalary(50000);
System.out.println(practice.getSalary());

System.out.println("Developer B changes");
System.out.println("Developer A changes");

}

}

import java.nio.file.*;
import java.util.*;
public class GateTest {
    static void check(String actual, String expected) {
        if (!actual.equals(expected)) throw new AssertionError(actual + " != " + expected);
    }
    public static void main(String[] args) throws Exception {
        var rows = Files.readAllLines(Path.of("jobs.csv"));
        check(Gate.evaluate(rows, "a1b72fc"), "阻止合并 unit=failed package=skipped");
        check(Gate.evaluate(rows, "b80fe24"), "可进入评审");
        check(Gate.evaluate(List.of(), "x"), "阻止合并 compile=missing unit=missing package=missing");
        for (String status : List.of("manual", "canceled", "running", "skipped", "failed")) {
            var retry = new ArrayList<>(rows);
            retry.add(0,"999,b80fe24,unit," + status);
            check(Gate.evaluate(retry, "b80fe24"), "阻止合并 unit=" + status);
        }
        System.out.println("8 项门禁检查通过");
    }
}

import java.io.*;
import java.nio.file.*;
import java.util.*;

/** Check a GitLab pipeline jobs fixture. Records of retries must use a higher job id. */
public class Gate {
    record Job(int id, String status) {}
    static String evaluate(List<String> lines, String sha) {
        Map<String, Job> latest = new TreeMap<>();
        for (String line : lines) {
            if (line.isBlank() || line.startsWith("#")) continue;
            String[] a = line.split(",", -1);
            if (a.length != 4) throw new IllegalArgumentException("需要 id,sha,name,status");
            if (!a[1].equals(sha)) continue;
            Job job = new Job(Integer.parseInt(a[0]), a[3]);
            latest.merge(a[2], job, (x,y) -> x.id > y.id ? x : y);
        }
        List<String> blocked = new ArrayList<>();
        for (String name : List.of("compile", "unit", "package")) {
            String s = latest.getOrDefault(name, new Job(0,"missing")).status;
            if (!s.equals("success")) blocked.add(name + "=" + s);
        }
        return blocked.isEmpty() ? "可进入评审" : "阻止合并 " + String.join(" ", blocked);
    }
    public static void main(String[] args) throws Exception {
        if (args.length != 2 || args[1].isBlank()) throw new IllegalArgumentException("java Gate.java jobs.csv 提交号");
        String result = evaluate(Files.readAllLines(Path.of(args[0])), args[1]);
        System.out.println(result);
        if (result.startsWith("阻止")) System.exit(1);
    }
}

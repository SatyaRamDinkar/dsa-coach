import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

public class Solution {
    // Brute force: cross off matching letters one by one from a character array.
    public boolean bruteForce(String s, String t) {
        if (s == null || t == null || s.length() != t.length()) {
            return false; // Different lengths cannot be anagrams.
        }
        char[] tChars = t.toCharArray(); // Copy second word so we can cross letters out.
        boolean[] used = new boolean[tChars.length]; // Track which letters are already used.
        for (int i = 0; i < s.length(); i++) { // Pick each letter in s.
            char ch = s.charAt(i);
            boolean matched = false;
            for (int j = 0; j < tChars.length; j++) { // Search for it in t.
                if (!used[j] && tChars[j] == ch) {
                    used[j] = true; // Cross off this letter.
                    matched = true;
                    break;
                }
            }
            if (!matched) {
                return false; // Letter was missing in t.
            }
        }
        return true; // Every letter matched.
    }

    // Better: sort both words and compare them letter by letter.
    public boolean better(String s, String t) {
        if (s == null || t == null || s.length() != t.length()) {
            return false; // Different lengths cannot be anagrams.
        }
        char[] a = s.toCharArray(); // Turn first word into a list of letters.
        char[] b = t.toCharArray(); // Turn second word into a list of letters.
        Arrays.sort(a); // Sort first word alphabetically.
        Arrays.sort(b); // Sort second word alphabetically.
        return Arrays.equals(a, b); // Check if both sorted lists match.
    }

    // Optimal: count each letter using a HashMap (letter -> count).
    public boolean optimal(String s, String t) {
        if (s == null || t == null || s.length() != t.length()) {
            return false; // Different lengths cannot be anagrams.
        }
        Map<Character, Integer> count = new HashMap<>(); // Notebook of letter counts.
        for (int i = 0; i < s.length(); i++) {
            char c1 = s.charAt(i); // Add 1 for letter from s.
            char c2 = t.charAt(i); // Subtract 1 for letter from t.
            count.put(c1, count.getOrDefault(c1, 0) + 1);
            count.put(c2, count.getOrDefault(c2, 0) - 1);
        }
        for (int val : count.values()) {
            if (val != 0) {
                return false; // Counts did not balance to zero.
            }
        }
        return true; // All letter counts match perfectly.
    }
}

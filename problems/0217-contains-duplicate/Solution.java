import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

public class Solution {
    // Brute force: compare every number with every number after it.
    public boolean bruteForce(int[] nums) {
        if (nums == null || nums.length < 2) {
            return false; // Zero or one number cannot have a duplicate.
        }
        for (int i = 0; i < nums.length; i++) { // Pick first number.
            for (int j = i + 1; j < nums.length; j++) { // Pick a later number.
                if (nums[i] == nums[j]) { // Are they the same?
                    return true; // Duplicate found!
                }
            }
        }
        return false; // Every number was unique.
    }

    // Better: sort the array so any duplicates stand next to each other.
    public boolean better(int[] nums) {
        if (nums == null || nums.length < 2) {
            return false; // Zero or one number cannot have a duplicate.
        }
        int[] copy = Arrays.copyOf(nums, nums.length); // Keep original safe.
        Arrays.sort(copy); // Sort from smallest to largest.
        for (int i = 1; i < copy.length; i++) { // Check neighbors.
            if (copy[i] == copy[i - 1]) { // Same as the one right before it?
                return true; // Duplicate found!
            }
        }
        return false; // No duplicates found.
    }

    // Optimal: use a HashSet (a basket that remembers numbers we already saw).
    public boolean optimal(int[] nums) {
        if (nums == null || nums.length < 2) {
            return false; // Zero or one number cannot have a duplicate.
        }
        Set<Integer> seen = new HashSet<>(); // Basket of seen numbers.
        for (int num : nums) { // Look at each number once.
            if (seen.contains(num)) { // Already in the basket?
                return true; // Duplicate found!
            }
            seen.add(num); // Put it in the basket.
        }
        return false; // All numbers were unique.
    }
}

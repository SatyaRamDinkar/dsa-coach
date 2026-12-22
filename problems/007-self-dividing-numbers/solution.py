from typing import List


class Solution:
    def bruteForce(self, left: int, right: int) -> List[int]:
        ans = []
        for num in range(left, right + 1):
            if num <= 0:
                continue
            if all(c != "0" and num % int(c) == 0 for c in str(num)):
                ans.append(num)
        return ans

    def better(self, left: int, right: int) -> List[int]:
        ans = []
        for num in range(left, right + 1):
            if num <= 0:
                continue
            copy, ok = num, True
            while copy > 0:
                d = copy % 10
                if d == 0 or num % d != 0:
                    ok = False
                    break
                copy //= 10
            if ok:
                ans.append(num)
        return ans

    def optimal(self, left: int, right: int) -> List[int]:
        def is_self_dividing(num: int) -> bool:
            if 0 < num < 10:
                return True
            copy = num
            while copy > 0:
                d = copy % 10
                if d == 0 or num % d != 0:
                    return False
                copy //= 10
            return num > 0

        return [n for n in range(left, right + 1) if is_self_dividing(n)]

"""
given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number.
Let these two numbers be numbers[index1] and numbers[index2] where 1 <= index1 < index2 <= numbers.length. Return the indices of the two numbers, index1 and index2, added by one as an integer array [index1, index2] of length 2.
The tests are generated such that there is exactly one solution. You may not use the same element twice.

"""

nums = [2,7,11,15]
target = 9

class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        n = len(nums)
        i,j = 0, n-1
        while i < j:
            s = nums[i] + nums[j]
            if s == target:
                return [i+1,j+1]
            elif s < target:
                i += 1
            else:
                j -= 1

obj = Solution()
print(obj.twoSum(nums, target))
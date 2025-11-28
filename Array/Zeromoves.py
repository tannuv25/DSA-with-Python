"""Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.
Note that you must do this in-place without making a copy of the array."""

nums = [0,1,0,3,12]

class Solution:
    def moveZeros(self, nums: list[int])-> None:
        Start = 0
        n = len(nums)
        for i in range(n):
            if nums[i]!=0:
                nums[i], nums[Start] = nums[Start], nums[i]
                Start += 1

obj = Solution()
obj.moveZeros(nums)
print(nums)
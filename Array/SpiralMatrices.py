"""
Print matrix in spiral form
Given an m x n matrix, return all elements of the matrix in spiral order.
"""
matrix = [[1,2,3],[4,5,6],[7,8,9]]
class Solution:
    def spiralOrder(self, matrix):
        n = len(matrix)
        m = len(matrix[0])

        row_start, row_end = 0, n - 1
        col_start, col_end = 0, m - 1

        ans = []

        while row_start <= row_end and col_start <= col_end:

            # 1. left to right
            for i in range(col_start, col_end + 1):
                ans.append(matrix[row_start][i])
            row_start += 1

            # 2. top to bottom
            for i in range(row_start, row_end + 1):
                ans.append(matrix[i][col_end])
            col_end -= 1

            # 3. right to left
            if row_start <= row_end:
                for i in range(col_end, col_start - 1, -1):
                    ans.append(matrix[row_end][i])
                row_end -= 1

            # 4. bottom to top
            if col_start <= col_end:
                for i in range(row_end, row_start - 1, -1):
                    ans.append(matrix[i][col_start])
                col_start += 1

        return ans


obj = Solution()
print(obj.spiralOrder(matrix))

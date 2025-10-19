from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
        
class Solution:
    def diameterOfBinaryTree(self, root: TreeNode) -> int:
        diameter = 0
        
        if root.left == None and root.right == None:
            return diameter
        elif root.left and root.right == None:
            diameter = diameter + 1
            return diameter + self.diameterOfBinaryTree(root.left)
        elif root.right  and root.left == None:
            diameter = diameter + 1
            return diameter + self.diameterOfBinaryTree(root.right)
        else:
            return diameter + self.diameterOfBinaryTree(root.right) + self.diameterOfBinaryTree(root.left)
    

treeRoot: TreeNode = TreeNode(1, TreeNode(2, None))
treeRoot2: TreeNode = TreeNode(1, TreeNode(2, TreeNode(4, None), TreeNode(5, None)), TreeNode(3, None))
treeRoot3: TreeNode = TreeNode(1)

solution = Solution()
print(solution.diameterOfBinaryTree(treeRoot))
print(solution.diameterOfBinaryTree(treeRoot2))
print(solution.diameterOfBinaryTree(treeRoot3))
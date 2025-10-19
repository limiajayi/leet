class Solution:
    def addZeroes(self, number: str, length):
        newNum = number[::-1] + (length * "0")
        return newNum[::-1]
        
        
    def addBinary(self, a: str, b: str) -> str:
        shorter = (self.addZeroes(a if len(a) < len(b) else b, abs(len(a) - len(b))))
        longer =( b if len(a) < len(b) else a)
        
        extraOne = 0
        newNum = ""
        
        for i in range(len(shorter) - 1, -1, -1):
            currDigS = shorter[i]
            currDigL = longer[i]
            
            if currDigS == "1" and currDigL == "1":
                if extraOne == 0:
                    extraOne = 1
                    newNum = "0" + newNum
                else:
                    extraOne = 0
                    newNum = "1"+ newNum
                
            elif (currDigS == "1" and currDigL == "0") or (currDigS == "0" and currDigL == "1"):
                newNum = ( "1" + newNum if extraOne == 0 else "0" + newNum)

            elif currDigS == "0" and currDigL == "0":
                newNum = ( "0" + newNum if extraOne == 0 else "1" + newNum )
                extraOne = 0 if extraOne == 1 else 1
                    
        if extraOne == 1:
            newNum = "1" + newNum
        
        print(shorter)
        print(longer)
        return newNum
    
    
solution = Solution()
print("\n")
print(solution.addBinary("1011", "1010"))
    
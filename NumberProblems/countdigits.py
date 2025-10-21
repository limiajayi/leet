def countDigits(number):
    n = 0
    while number > 0:
        n = n + 1
        number = number // 10
        
    return n

print(countDigits(234567))

#optimal solution
import math
def countDigitsOpt(number):
    n = 0
    newNum = int(math.log10(number)) + 1
    return n + newNum

print(countDigitsOpt(234567))
def stairCase(number):
    
    for i in range(number):
        for _ in range(i):
            print("*", end="")
            
        print(" ")
        
stairCase(10)
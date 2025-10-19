def printNbyN(number):
    
    for _ in range(number):
        for _ in range(number):
            print("* ", end="")
            
        print(" ")
        
printNbyN(5)
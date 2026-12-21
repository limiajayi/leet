import Data.List (group)

groupNums :: Eq a => [a] -> [[a]]
groupNums list = group list

duplicates :: [[a]] -> Bool
duplicates [] = False
duplicates [x] = ((length x) > 1)
duplicates (x:xs) = not (and (((length x) > 1) : [duplicates xs]))

main :: IO ()
main = do
        let test1 = "[1, 2, 3, 4] should show False, it shows " ++ show (duplicates(groupNums [1..3]))
        let test2 = "[1, 2, 3, 3, 4] should show True, it shows " ++ show (duplicates(groupNums [1, 2, 3, 3, 4]))
        print test1
        print test2
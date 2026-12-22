// so maybe take each elt out of the array and slice out that number
// then loop through the rest?
export {}

function twoSum(nums: number[], target: number): number[] {
    const indices: number[] = []

    for (let i = 0; i < nums.length; i++) {
        for (let j = 0; j < nums.length; j++) {
            if (j != i) { // don't want to check the same index
                if (nums[i] + nums[j] === target) {
                    indices.push(i);
                    indices.push(j);
                    return indices; // return early to avoid a greater index infront of the other
                }
            }
        }        
    }
    return indices
};

// units first:
function printUnitResult(arr: number[], target: number, assert: number[], result: number[]): void {
    console.log(`Array [${arr}] has a target of ${target}\nEXPECTED RESULT: [${assert}]\nACTUAL RESULT: [${result}]\n`)
}

const test1 =[2,7,11,15] 
const target1 = 9
const assert1 = [0, 1]

printUnitResult(test1, target1, assert1, twoSum(test1, target1));

const test2 = [3, 2, 4] 
const target2 = 6
const assert2 = [1, 2]

printUnitResult(test2, target2, assert2, twoSum(test2, target2));
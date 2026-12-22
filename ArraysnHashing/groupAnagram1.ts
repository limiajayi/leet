function turnToNumber(s: string) {
    // misleading function name but okay
    const aToZ = "0"
        .repeat(26)
        .split("")
        .map((c) => Number(c)); // new Array(26).fill(0)

    for (const char of s) {
        const index = char.charCodeAt(0) - 97; // key assumption, everything is a small letter
        aToZ[index] += 1;
    }

    return aToZ.join();
}

function groupAnagrams(strs: string[]) {
    const grouped = Object.groupBy(strs, (word) => turnToNumber(word));
    return Object.values(grouped);
}

function unit(strs: string[], exp: string[][], actual: string[][]): void {
    console.log(`FOR [${strs}]`);
    process.stdout.write("EXPECTED: ");
    console.log(exp);
    process.stdout.write("ACTUAL: ");
    console.log(actual);
    console.log("");
}

const test1 = ["eat", "tea", "tan", "ate", "nat", "bat"];
const exp1 = [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]];
unit(test1, exp1, groupAnagrams(test1));

const test2 = [""];
const exp2 = [[""]];
unit(test2, exp2, groupAnagrams(test2));

const test3 = ["", "", "", "banana"];
const exp3 = [["", "", ""], ["banana"]];
unit(test3, exp3, groupAnagrams(test3));

const test4 = ["", "", ""];
const exp4 = [["", "", ""]];
unit(test4, exp4, groupAnagrams(test4));

const test5 = ["tea", "and", "ace", "ad", "eat", "dans"];
const exp5 = [["dans"], ["ad"], ["ace"], ["and"], ["eat", "tea"]];
unit(test5, exp5, groupAnagrams(test5));

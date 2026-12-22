// so im thinking a function that checks if two strings are valid anagrams, mapping that across
// a whole array and returning the list of things that are valid anagrams,
// then recursively calling the final function to append new ones to each other!

export {};

function count(s: string) {
    const obj: Record<string, number> = {};

    for (const char of s.split("").sort().join()) {
        obj[char] = (obj[char] || 0) + 1;
    }
    return obj;
}

function validAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) {
        return false;
    }
    const org = count(s);
    const cmp = count(t);
    let counter = true;

    for (const [key, value] of Object.entries(org)) {
        if (cmp[key] !== value) {
            counter = false;
            return counter;
        }
    }
    return counter;
}

// i now need a (map filter) such that i take one word... then filter the rest for none annagrams

function returnAnagrams(s: string, arr: string[]): string[] {
    const newArr = arr.filter((word) => validAnagram(s, word) === true);
    return newArr;
}

function groupAnagrams(strs: string[]): string[][] {
    const final: string[][] = [];

    if (strs.length < 1) {
        return final;
    }

    if (strs.length === 1) {
        final.push(strs);
        return final;
    }

    const init = strs[0];
    if (!init) {
        const first = strs.filter((w) => !w === true);
        const next = strs.filter((w) => !first.includes(w));
        final.push(first);

        return final.concat(groupAnagrams(next));
    }

    const first = returnAnagrams(init, strs);
    const next = strs.filter((w) => !first.includes(w));
    final.push(first);

    return final.concat(groupAnagrams(next));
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

console.log(turnToNumber("eat"));
console.log(turnToNumber("tea"));
console.log(turnToNumber("tan"));

// maybe like a way to 
// count occurences for every letter
// { r: 1, a: 1, t: 1 } 
// then loop through both and compare adjacently?
// QUESTION: are you gonna back your breathren

// this does occurences per letter... by coalescing to either a char thats been counted before 
// or 0 if it hasnt been counted before
function count(s: string) {
    const obj: Record<string, number> = {}

    for (const char of s) {
        obj[char] = (obj[char] || 0) + 1
    }
    return obj
}

function isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) {
        return false
    }
    const org = count(s);
    const cmp = count(t);

    for (const [key, value] of Object.entries(org)) {
        if (org[key] !== cmp[key]) {
            return false;
        }
    }

    return true;
};

function unit(s: string, t: string, result: boolean): void {
    console.log(`${s} and ${t} is meant to return ${result}, it returns ${isAnagram(s, t)}\n`)
}

unit("anagram", "nagaram", true);
unit("racecar", "carrace", true);
unit("x", "x", true);
unit("a", "ab", false)
unit("jar", "jam", false)
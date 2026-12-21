class Solution {
	/**
	 * @param {number[]} nums
	 * @return {boolean}
	 */
	hasDuplicate(nums: number[]): boolean {
		const grouped = Object.groupBy(nums, (num) => {
			return num;
		});
		let counter = false;
		for (const [key, value] of Object.entries(grouped)) {
			console.log([key, value]);
			if (value!.length > 1) {
				counter = true;
			}
		}
		return counter;
	}

	// a better solution
	hasDuplicate1(nums: number[]): boolean {
		return new Set(nums).size !== nums.length;
	}
}

const sol = new Solution();
console.log(
	Object.groupBy([1, 2, 3, 4], (num) => {
		return num;
	}),
);
console.log(
	`[1, 2, 3, 3] should be TRUE\n shows ${sol.hasDuplicate([1, 2, 3, 3])}\n`,
);
console.log(
	`[1, 2, 3, 4] should be FALSE\n shows ${sol.hasDuplicate([1, 2, 3, 4])}`,
);

//https://www.freecodecamp.org/learn/daily-coding-challenge/12-07

//You can solve this by splitting the sentence into words and counting consecutive duplicates.

//String Compression

### **JavaScript Solution**

```

function compressString(sentence) {
  const words = sentence.split(" ");
  const result = [];

  let count = 1;

  for (let i = 0; i < words.length; i++) {
    if (words[i] === words[i + 1]) {
      count++;
    } else {
      if (count > 1) {
        result.push(`${words[i]}(${count})`);
      } else {
        result.push(words[i]);
      }
      count = 1;
    }
  }

  return result.join(" ");
}

```

### **How it works**

1. Split the sentence into an array of words.
2. Initialize `count = 1`.
3. Compare each word with the next word.
4. If they are equal, increase `count`.
5. If they are different, add the current word to the result:
   - If `count > 1`, append the count in parentheses.
   - Otherwise, add the word normally.
6. Join the result array with spaces.

### **Test cases**

| Input                                                           | Expected output                |
| --------------------------------------------------------------- | ------------------------------ |
| `"yes yes yes please"`                                          | `"yes(3) please"`              |
| `"I have have have apples"`                                     | `"I have(3) apples"`           |
| `"one one three and to the the the the"`                        | `"one(2) three and to the(4)"` |
| `"route route route route route route tee tee tee tee tee tee"` | `"route(6) tee(6)"`            |

**Time Complexity:** \\(O(n)\\), where n is the number of words.

**Space Complexity:** \\(O(n)\\), for the words and result arrays.

All four test cases should pass!

console.log(compressString("yes yes yes please"));
// yes(3) please

console.log(compressString("I have have have apples"));
// I have(3) apples

console.log(compressString("one one three and to the the the the"));
// one(2) three and to the(4)

console.log(compressString("route route route route route route tee tee tee tee tee tee"));
// route(6) tee(6)


describe("compressString", () => {
  test("compresses consecutive duplicate words", () => {
    expect(compressString("yes yes yes please"))
      .toBe("yes(3) please");
  });

  test("compresses duplicates in the middle", () => {
    expect(compressString("I have have have apples"))
      .toBe("I have(3) apples");
  });

  test("compresses multiple groups of duplicates", () => {
    expect(compressString("one one three and to the the the the"))
      .toBe("one(2) three and to the(4)");
  });

  test("compresses consecutive duplicate groups", () => {
    expect(compressString("route route route route route route tee tee tee tee tee tee"))
      .toBe("route(6) tee(6)");
  });

  test("returns the same sentence when there are no duplicates", () => {
    expect(compressString("hello world"))
      .toBe("hello world");
  });

  test("handles a single word", () => {
    expect(compressString("hello"))
      .toBe("hello");
  });

  test("handles all words being identical", () => {
    expect(compressString("hi hi hi hi"))
      .toBe("hi(4)");
  });

  test("does not compress non-consecutive duplicates", () => {
    expect(compressString("hello world hello"))
      .toBe("hello world hello");
  });
});

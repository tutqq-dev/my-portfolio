# 04 Password Tool Specification (Annex D)

| Item        | Value                                                                                     |
| ----------- | ----------------------------------------------------------------------------------------- |
| Version     | 2.0 (draft for Owner review)                                                              |
| Date        | 2026-12-13                                                                                |
| Requirement | R17 (algorithm), R18 (interface), constraint C4                                           |
| Verification | All vectors in section 5 were produced by running the algorithm of section 4 in Node.js v26.14.0 on 2026-12-13. The same code is the legacy `src/utils/passwordGenerator.js`. |
| Status      | Normative. Do not change the algorithm without the Owner's written approval, because earlier passwords must stay reproducible. |

## 1. Business purpose

The Owner uses a deterministic generator to turn a numeric string (for example a number the Owner can remember) into a readable password made of two IT words, a symbol, and the last digit. The same input always gives the same password, so nothing needs to be stored. The tool is hidden: no menu entry, no route (R1.4, R18.5, BR-4). The function must keep working so the Owner can publish the tool later.

## 2. Inputs and outputs

| Item            | Definition                                                                                         |
| --------------- | -------------------------------------------------------------------------------------------------- |
| Input           | A string typed by the user                                                                         |
| Valid input     | Matches the pattern `^\d+$` where `\d` means one ASCII digit `0` to `9` only                        |
| Output          | An object with two fields: `password` (text or `null`) and `error` (text or `null`)                |
| Success output  | `password` = the generated text, `error` = `null`                                                  |
| Failure output  | `password` = `null`, `error` = `❌ Please enter digits only.` (starts with U+274C)                  |

Examples of invalid input (all verified to be rejected): empty string, `a`, `12a`, a space followed by digits, digits followed by a newline, and non-ASCII digits such as the Devanagari string `१२३`.

## 3. Constants

| Name    | Value (in this order, index from 0)                                                                              |
| ------- | ---------------------------------------------------------------------------------------------------------------- |
| WORDS   | 0 `cloud`, 1 `server`, 2 `python`, 3 `docker`, 4 `sql`, 5 `node`, 6 `api`, 7 `html`, 8 `css`, 9 `git`, 10 `debug`, 11 `network` (12 words) |
| SYMBOLS | 0 `@`, 1 `#`, 2 `$`, 3 `%`, 4 `&` (5 symbols)                                                                    |
| ERROR   | `❌ Please enter digits only.`                                                                                    |

## 4. Algorithm

### 4.1 Hash

```
hash(text):
    h = 0
    for each UTF-16 code unit c of text, in order:
        h = (toInt32(h) << 5) - h + c
    return h
```

Precise meaning of the step (this is where ports go wrong):

1. Convert the current `h` to a 32-bit signed integer (wrap-around), shift it left by 5 bits as a 32-bit signed integer (the shifted result wraps to 32 bits again).
2. Subtract the original `h` (not the wrapped value) using ordinary 64-bit floating-point arithmetic.
3. Add the code unit `c` (for a digit string, the value 48 to 57).
4. Do not wrap the result to 32 bits. The running value can leave the 32-bit range, for example the hash of `2147483647` is `3935196204`, and the hash of `12345678901234567890` is `-1902336138`.

The running value stays below 2^53 for inputs shorter than about 2 million characters, so 64-bit floating point is exact. Longer inputs are outside the verified range.

### 4.2 Generate

```
generate(input):
    if input does not fully match ^[0-9]+$ :
        return { password: null, error: ERROR }

    H     = abs(hash(input))
    word1 = WORDS[H mod 12]
    word2 = WORDS[(H + 1) mod 12]
    sym   = SYMBOLS[length(input) mod 5]
    last  = last character of input
    base  = word1 + word2 + sym + last

    U     = H mod length(base)
    password = base with the character at index U converted to upper case
               (all other characters unchanged)
    return { password: password, error: null }
```

### 4.3 Rules

| ID    | Rule                                                                                                                                              |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| PW-1  | The pattern must match the whole input. A trailing newline is not allowed. In languages where `$` accepts a trailing newline (Python, Java, PCRE), use a full-match function. |
| PW-2  | `\d` means ASCII digits only. Do not use a Unicode-aware digit class.                                                                              |
| PW-3  | `abs` applies to the hash before every `mod` use. `H` is never negative.                                                                          |
| PW-4  | Length of the input counts UTF-16 code units, which equals the character count for ASCII digits.                                                  |
| PW-5  | Exactly one character position (index `U`) is converted to upper case. If that character is a symbol or a digit, the text does not change, so the password has no upper-case letter. Example: input `007` gives `htmlcss%7` and input `5555555555555555555555` gives `cloudserver$5`. |
| PW-6  | The generator is a pure function: no randomness, no time, no storage, no user-interface dependency.                                                |
| PW-7  | The length of the password is `len(word1) + len(word2) + 2`, from 8 (`css` + `git`) to 14 (`server` + `python`, `python` + `docker`, or `network` + `cloud`: for example 7 + 5 + 2). |

Note: word lengths are `cloud` 5, `server` 6, `python` 6, `docker` 6, `sql` 3, `node` 4, `api` 3, `html` 4, `css` 3, `git` 3, `debug` 5, `network` 7. Only neighboring pairs of the list occur (word `i` and word `i + 1`), plus the wrap-around pair `network` + `cloud`, so the 12 possible bases (before symbol and digit) are fixed.

## 5. Verified test vectors

All results were produced by executing the algorithm. `H` is the absolute hash. `W1` and `W2` are the word indexes `H mod 12` and `(H + 1) mod 12`. `S` is the symbol index `length mod 5`. `U` is the upper-case index.

| #  | Input                      | Raw hash     | H          | W1 | W2 | S | Base                | U  | Password            |
| -- | -------------------------- | ------------ | ---------- | -- | -- | - | ------------------- | -- | ------------------- |
| 1  | `0`                        | 48           | 48         | 0  | 1  | 1 | `cloudserver#0`     | 9  | `cloudservEr#0`     |
| 2  | `7`                        | 55           | 55         | 7  | 8  | 1 | `htmlcss#7`         | 1  | `hTmlcss#7`         |
| 3  | `123`                      | 48690        | 48690      | 6  | 7  | 3 | `apihtml%3`         | 0  | `Apihtml%3`         |
| 4  | `2024`                     | 1537280      | 1537280    | 8  | 9  | 4 | `cssgit&4`          | 0  | `Cssgit&4`          |
| 5  | `123456`                   | 1450575459   | 1450575459 | 3  | 4  | 1 | `dockersql#6`       | 3  | `docKersql#6`       |
| 6  | `0000000000`               | 1419845120   | 1419845120 | 8  | 9  | 0 | `cssgit@0`          | 0  | `Cssgit@0`          |
| 7  | `99999999999999999999`     | 9850494784   | 9850494784 | 4  | 5  | 0 | `sqlnode@9`         | 4  | `sqlnOde@9`         |
| 8  | `1`                        | 49           | 49         | 1  | 2  | 1 | `serverpython#1`    | 7  | `serverpYthon#1`    |
| 9  | `9`                        | 57           | 57         | 9  | 10 | 1 | `gitdebug#9`        | 7  | `gitdebuG#9`        |
| 10 | `42`                       | 1662         | 1662       | 6  | 7  | 2 | `apihtml$2`         | 6  | `apihtmL$2`         |
| 11 | `007`                      | 47671        | 47671      | 7  | 8  | 3 | `htmlcss%7`         | 7  | `htmlcss%7` (no visible upper case, rule PW-5) |
| 12 | `2147483647`               | 3935196204   | 3935196204 | 0  | 1  | 0 | `cloudserver@7`     | 4  | `clouDserver@7`     |
| 13 | `12345678901234567890`     | -1902336138  | 1902336138 | 6  | 7  | 0 | `apihtml@0`         | 0  | `Apihtml@0`         |
| 14 | `5555555555555555555555`   | -2811711264  | 2811711264 | 0  | 1  | 2 | `cloudserver$5`     | 11 | `cloudserver$5` (no visible upper case, rule PW-5) |
| 15 | `00`                       | 1536         | 1536       | 0  | 1  | 2 | `cloudserver$0`     | 2  | `clOudserver$0`     |
| 16 | `987654321`                | -6557910219  | 6557910219 | 3  | 4  | 4 | `dockersql&1`       | 3  | `docKersql&1`       |
| 17 | `31415926`                 | 762624963    | 762624963  | 3  | 4  | 3 | `dockersql%6`       | 1  | `dOckersql%6`       |
| 18 | `1000000`                  | -2336953999  | 2336953999 | 7  | 8  | 2 | `htmlcss$0`         | 4  | `htmlCss$0`         |
| 19 | `2025`                     | 1537281      | 1537281    | 9  | 10 | 4 | `gitdebug&5`        | 1  | `gItdebug&5`        |
| 20 | `77777`                    | 52486775     | 52486775   | 11 | 0  | 0 | `networkcloud@7`    | 5  | `netwoRkcloud@7`    |

Vector 20 shows the wrap-around pair (`network` then `cloud`). Vectors 12 to 16 and 18 cover hashes outside the 32-bit range and negative hashes.

### 5.1 Worked trace for vector 3 (`123`)

1. Code units are 49, 50, 51.
2. Step 1: `h = (0 << 5) - 0 + 49 = 49`.
3. Step 2: `h = (49 << 5) - 49 + 50 = 1568 - 49 + 50 = 1569`.
4. Step 3: `h = (1569 << 5) - 1569 + 51 = 50208 - 1569 + 51 = 48690`.
5. `H = 48690`. `48690 mod 12 = 6` gives `api`. `(48690 + 1) mod 12 = 7` gives `html`.
6. Length 3, `3 mod 5 = 3` gives `%`. Last character is `3`. Base is `apihtml%3` (9 characters).
7. `48690 mod 9 = 0`, so the character at index 0 becomes upper case: `Apihtml%3`.

### 5.2 Invalid input vectors

| Input         | Result                                                   |
| ------------- | -------------------------------------------------------- |
| `` (empty)    | `{ password: null, error: "❌ Please enter digits only." }` |
| `a`           | Same                                                     |
| `12a`         | Same                                                     |
| ` 12` (leading space) | Same                                             |
| `12` + newline | Same                                                    |
| `१२३`         | Same                                                     |

## 6. Frozen baseline (reference implementation)

The legacy file `src/utils/__fixtures__/baselinePasswordAlgorithm.js` holds the original algorithm from commit `0a0cdec`. Its only differences from the current function are the output shape for invalid input (`password` is the text `-` and `error` is the error text) and for valid input (`error` is the empty string `""`). The computation is identical. The file is a test fixture and no one edits it. A rebuild must keep an equivalent frozen copy (or this document's vectors) as the reference.

Reference implementation of the current function (JavaScript, for porting only):

```javascript
const WORDS = ["cloud","server","python","docker","sql","node","api","html","css","git","debug","network"];
const SYMBOLS = ["@", "#", "$", "%", "&"];
const hashString = (str) =>
  [...str].reduce((hash, char) => (hash << 5) - hash + char.charCodeAt(0), 0);
const generatePassword = (input) => {
  if (!/^\d+$/.test(input)) return { password: null, error: "❌ Please enter digits only." };
  const hash = Math.abs(hashString(input));
  const base = WORDS[hash % 12] + WORDS[(hash + 1) % 12] + SYMBOLS[input.length % 5] + input.slice(-1);
  const u = hash % base.length;
  const password = base.split("").map((c, i) => (i === u ? c.toUpperCase() : c)).join("");
  return { password, error: null };
};
```

Port note: `[...str]` iterates by Unicode code point, and `charCodeAt(0)` of each element returns its first UTF-16 code unit. For valid input (ASCII digits) this equals iterating UTF-16 code units. Invalid input never reaches the hash.

## 7. Interface rules (hidden tool)

| ID    | Rule                                                                                                                                       |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| PI-1  | Initial state: empty input, no result, result line shows `-`.                                                                              |
| PI-2  | Typing changes the input only. A result appears only after selecting `Generate Password`.                                                  |
| PI-3  | A successful run shows the password in the result line and no error line.                                                                  |
| PI-4  | A rejected run shows `-` in the result line and the error text in red below it.                                                            |
| PI-5  | A later successful run removes the error line. A later rejected run replaces a previous password with `-`.                                 |
| PI-6  | The result line has the element identifier `password-result`; the input has the identifier `input`; the error has the class `password-error`. |

## 8. Required automated tests

| ID    | Test                                                            | Type                    | Runs        |
| ----- | --------------------------------------------------------------- | ----------------------- | ----------- |
| PT-1  | For every digit string of length 1 to 64, the function equals the frozen baseline (password equal, error `null`). | Property-based | 100 or more |
| PT-2  | For every digit string, lower-cased password equals word + word + symbol + last digit for some words and symbol in the lists. | Property-based | 100 or more |
| PT-3  | For every digit string, the password has at most one upper-case letter. | Property-based  | 100 or more |
| PT-4  | For every string with at least one non-digit character, the result is `password: null` and the error text. | Property-based | 100 or more |
| PT-5  | The empty string is rejected.                                    | Example                 | 1           |
| PT-6  | The 20 vectors of section 5 return the listed passwords.         | Example                 | 20          |
| PT-7  | The 6 invalid vectors of section 5.2 return the error.           | Example                 | 6           |
| PT-8  | The tool shows the password for digits-only input and shows `-` plus the error for rejected input (R18). | Component  | 2 or more   |

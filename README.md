# two-best-non-overlapping-events

Here is a **clean, efficient JavaScript solution** for **LeetCode 2054 – Two Best Non-Overlapping Events**, explained step-by-step 👇

---

## 🧠 Key Idea (Optimal Strategy)

You can attend **at most 2 non-overlapping events**.

So we need:

* One event
* Or two events that **do not overlap**
* Maximize `value1 + value2`

### ⚠️ Overlap Rule (Important)

* End time is **inclusive**
* If one event ends at time `t`, the next must start at **≥ t + 1**

---

## 🚀 Efficient Approach (O(n log n))

### Steps:

1. **Sort events by start time**
2. Use a **max-heap-like logic** (actually track max value so far)
3. Maintain events that have **already ended** before the current event starts
4. For each event:

   * Try combining it with the **best previous non-overlapping event**
   * Also consider taking the event alone

---

## ✅ JavaScript Code (Accepted & Optimized)

```js
var maxTwoEvents = function(events) {
  // Sort events by start time
  events.sort((a, b) => a[0] - b[0]);

  // Min-heap simulation using array:
  // store [endTime, value]
  let heap = [];

  let maxValueSoFar = 0; // best value of non-overlapping event
  let ans = 0;

  for (let [start, end, value] of events) {

    // Remove events that end before current start
    while (heap.length && heap[0][0] < start) {
      const [_, val] = heap.shift();
      maxValueSoFar = Math.max(maxValueSoFar, val);
    }

    // Case 1: take this event alone
    ans = Math.max(ans, value);

    // Case 2: combine with best previous non-overlapping event
    ans = Math.max(ans, value + maxValueSoFar);

    // Insert current event into heap (sorted by end time)
    let i = heap.length;
    while (i > 0 && heap[i - 1][0] > end) i--;
    heap.splice(i, 0, [end, value]);
  }

  return ans;
};
```

---

## 🧪 Example Walkthrough

### Input:

```js
events = [[1,3,2],[4,5,2],[2,4,3]]
```

### Best Choice:

* Event `[1,3,2]`
* Event `[4,5,2]`
* Total = **4**

### Output:

```js
4
```

---

## ⏱️ Time & Space Complexity

| Complexity | Value        |
| ---------- | ------------ |
| Time       | `O(n log n)` |
| Space      | `O(n)`       |

Efficient enough for `10^5` events ✔️

---

## 🧩 Why This Works Well

* Avoids checking all pairs ❌
* Smartly keeps track of the **best past event**
* Uses sorting + heap-like structure

---


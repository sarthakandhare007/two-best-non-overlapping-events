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

window.TIMINGS = {
 "intro": {
  "dur": 9.984,
  "marks": {
   "title": 0.104
  },
  "cues": [
   [
    0.104,
    "Chapter three: the simplex method."
   ],
   [
    2.617,
    "We turn a linear program into equations, then move from one feasible corner to a better one, one pivot at a time."
   ]
  ]
 },
 "model": {
  "dur": 11.976,
  "marks": {
   "goal": 0.104,
   "c1": 3.581,
   "c2": 6.953,
   "nonneg": 10.026
  },
  "cues": [
   [
    0.104,
    "Maximise three x one plus two x two."
   ],
   [
    3.581,
    "Subject to x one plus x two at most five,  and two x one plus x two at most eight."
   ],
   [
    10.026,
    "Both variables are non-negative."
   ]
  ]
 },
 "standard": {
  "dur": 14.088,
  "marks": {
   "slack1": 0.104,
   "slack2": 6.133,
   "basis": 10.182
  },
  "cues": [
   [
    0.104,
    "Add a slack to each inequality: x one plus x two plus s one equals five."
   ],
   [
    6.133,
    "And two x one plus x two plus s two equals eight."
   ],
   [
    10.182,
    "Right-hand sides are positive, so the slacks start in the basis."
   ]
  ]
 },
 "tableau": {
  "dur": 11.952,
  "marks": {
   "grid": 0.117,
   "rows": 5.195
  },
  "cues": [
   [
    0.117,
    "The tableau has a basis label, one column per variable, and the right-hand side."
   ],
   [
    5.195,
    "The objective row holds the negatives of the objective coefficients; the constraint rows hold the equations."
   ]
  ]
 },
 "q1": {
  "dur": 3.144,
  "marks": {},
  "cues": [
   [
    0.117,
    "Quick check."
   ],
   [
    1.107,
    "Which variable enters first?"
   ]
  ]
 },
 "pivot1": {
  "dur": 45.384,
  "marks": {
   "enter1": 0.104,
   "ratio1": 12.969,
   "leave1": 21.406,
   "pivotrow1": 26.237,
   "clear1": 32.305,
   "tableau2": 38.88
  },
  "cues": [
   [
    0.104,
    "Under x one the objective row shows minus three; under x two, minus two."
   ],
   [
    5.742,
    "The most negative is minus three, which is the largest positive objective coefficient."
   ],
   [
    11.419,
    "So x one enters."
   ],
   [
    12.969,
    "Divide each right-hand side by the entry in that column, where it is positive."
   ],
   [
    17.812,
    "Five over one is five; eight over two is four."
   ],
   [
    21.406,
    "The smaller ratio is four."
   ],
   [
    23.268,
    "So s two leaves, and the pivot is two."
   ],
   [
    26.237,
    "Divide that row by two: one, one half, zero, one half, four."
   ],
   [
    32.305,
    "Clear the column."
   ],
   [
    33.398,
    "Add three times the new row to the objective row, and subtract it from the s one row."
   ],
   [
    38.88,
    "The new objective row reads zero, minus one half, zero, three halves, twelve."
   ]
  ]
 },
 "pivot2": {
  "dur": 40.152,
  "marks": {
   "enter2": 0.104,
   "ratio2": 5.69,
   "leave2": 11.732,
   "pivotrow2": 16.081,
   "clear2": 22.188,
   "tableau3": 29.596
  },
  "cues": [
   [
    0.104,
    "The only negative entry left is minus one half under x two, so x two enters."
   ],
   [
    5.69,
    "The ratios are one over one half, which is two, and four over one half, which is eight."
   ],
   [
    11.732,
    "Two is smaller: s one leaves, and the pivot is one half."
   ],
   [
    16.081,
    "Divide that row by one half: zero, one, two, minus one, two."
   ],
   [
    22.188,
    "Clear the x two column by adding half of the new row to the objective row and subtracting half from the x one row."
   ],
   [
    29.596,
    "The objective row ends as zero, zero, one, one, thirteen, and the x one row as one, zero, minus one, one, three."
   ]
  ]
 },
 "optimal": {
  "dur": 27.552,
  "marks": {
   "done": 0.104,
   "answer": 6.641,
   "check": 12.461,
   "beyond": 18.646
  },
  "cues": [
   [
    0.104,
    "No negative entry is left in the objective row, so no pivot can improve the answer."
   ],
   [
    5.443,
    "We are optimal."
   ],
   [
    6.641,
    "Read the right-hand side: x one is three, x two is two, and Z is thirteen."
   ],
   [
    12.461,
    "Check: three times three plus two times two is thirteen, and both constraints are tight."
   ],
   [
    18.646,
    "If no ratio exists, the objective grows without limit; an extra starting variable must be driven to zero."
   ],
   [
    26.458,
    "Both come later."
   ]
  ]
 },
 "q2": {
  "dur": 3.456,
  "marks": {},
  "cues": [
   [
    0.104,
    "Second quick check."
   ],
   [
    1.445,
    "What is the final value of Z?"
   ]
  ]
 },
 "wrap": {
  "dur": 18.768,
  "marks": {
   "w1": 0.169,
   "w2": 3.893,
   "w3": 13.568
  },
  "cues": [
   [
    0.169,
    "First, slacks give equations and a starting basis."
   ],
   [
    3.893,
    "Second, the most negative entry in the objective row, the largest positive objective coefficient, enters; the smallest positive ratio leaves."
   ],
   [
    13.568,
    "Third, stop when no negative entry remains, then read the right-hand side."
   ]
  ]
 },
 "final1": {
  "dur": 5.016,
  "marks": {
   "practice": 0.156
  },
  "cues": [
   [
    0.156,
    "Full practice."
   ],
   [
    1.354,
    "Four cells in the final tableau are blank."
   ],
   [
    4.167,
    "Fill them in."
   ]
  ]
 },
 "finish": {
  "dur": 2.544,
  "marks": {},
  "cues": [
   [
    0.104,
    "Well done."
   ],
   [
    1.029,
    "That is the end of the lesson."
   ]
  ]
 }
};

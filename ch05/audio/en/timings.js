window.TIMINGS = {
 "intro": {
  "dur": 12.216,
  "marks": {
   "title": 0.104
  },
  "cues": [
   [
    0.104,
    "Chapter five, matrix form of a linear program."
   ],
   [
    3.464,
    "Today we write a problem as matrices, pick a basis, then read the basic solution, its value, and the test that tells us it is best."
   ]
  ]
 },
 "standard": {
  "dur": 39.408,
  "marks": {
   "goal": 0.13,
   "c1": 4.818,
   "c2": 10.143,
   "matrix": 17.461,
   "identity": 23.724
  },
  "cues": [
   [
    0.13,
    "Here is our problem."
   ],
   [
    1.341,
    "Maximise three x one plus two x two."
   ],
   [
    4.818,
    "The first constraint is x one plus x two plus x three equals four."
   ],
   [
    10.143,
    "The second is two x one plus x two plus x four equals six, and every variable is non-negative."
   ],
   [
    17.461,
    "In matrix form, A holds the two original columns, one, two and one, one."
   ],
   [
    23.724,
    "The identity is on the right: x three has column one, zero, and x four has column zero, one."
   ],
   [
    30.378,
    "The system is A, I, X equals b, with b as four, six, and c as three, two, zero, zero."
   ]
  ]
 },
 "basis": {
  "dur": 25.968,
  "marks": {
   "columns": 0.104,
   "choose": 4.596,
   "det": 9.635,
   "highlight": 19.805
  },
  "cues": [
   [
    0.104,
    "Read the system column by column."
   ],
   [
    2.135,
    "Each variable contributes one column."
   ],
   [
    4.596,
    "There are two equations, so a basis is any two independent columns."
   ],
   [
    9.635,
    "Take x one and x two."
   ],
   [
    11.523,
    "The determinant is one times one minus one times two, which is minus one."
   ],
   [
    16.706,
    "That is not zero, so the pair is independent."
   ],
   [
    19.805,
    "We frame those two columns inside A on the screen."
   ],
   [
    23.151,
    "The slack columns wait outside the basis."
   ]
  ]
 },
 "inverse": {
  "dur": 25.344,
  "marks": {
   "partition": 0.117,
   "inverse": 6.406,
   "check": 14.206,
   "product": 19.232
  },
  "cues": [
   [
    0.117,
    "With the slack variables at zero, the system collapses to B times X sub B equals b."
   ],
   [
    6.406,
    "For our two by two basis, the inverse is minus one, one on the first row, and two, minus one on the second."
   ],
   [
    14.206,
    "Multiply the basis by its inverse and you get the identity, so it is correct."
   ],
   [
    19.232,
    "Now multiply the inverse by b."
   ],
   [
    21.432,
    "Minus four plus six is two."
   ],
   [
    23.659,
    "Eight minus six is two."
   ]
  ]
 },
 "q1": {
  "dur": 5.856,
  "marks": {},
  "cues": [
   [
    0.143,
    "First quick check."
   ],
   [
    1.367,
    "Can this pair of columns be a basis, and what basic solution does it give?"
   ]
  ]
 },
 "solution": {
  "dur": 26.808,
  "marks": {
   "xb": 0.117,
   "nonbasic": 5.43,
   "feasible": 11.016,
   "verify": 16.016,
   "z": 22.161
  },
  "cues": [
   [
    0.117,
    "That product is the basic solution: x one equals two, and x two equals two."
   ],
   [
    5.43,
    "The slack variables x three and x four are zero, because they are outside the basis."
   ],
   [
    11.016,
    "Both basic values are non-negative, so this is a basic feasible solution."
   ],
   [
    16.016,
    "Check the equations: two plus two equals four, and two times two plus two equals six."
   ],
   [
    22.161,
    "The objective is three times two plus two times two, which is ten."
   ]
  ]
 },
 "reduced": {
  "dur": 26.808,
  "marks": {
   "costrow": 0.104,
   "z3": 8.19,
   "z4": 15.768,
   "basiczero": 21.927
  },
  "cues": [
   [
    0.104,
    "Is ten the best we can do?"
   ],
   [
    1.823,
    "Form the row C sub B times B inverse."
   ],
   [
    4.87,
    "Three, two times our inverse gives one, one."
   ],
   [
    8.19,
    "For the first slack column, one, zero, the reduced cost, z three minus c three, is one."
   ],
   [
    15.768,
    "For the second slack column, zero, one, z four minus c four is also one."
   ],
   [
    21.927,
    "The two basic columns would give zero, which is exactly what the theory promises."
   ]
  ]
 },
 "q2": {
  "dur": 6.576,
  "marks": {},
  "cues": [
   [
    0.104,
    "Second quick check."
   ],
   [
    1.419,
    "A non-basic column has a reduced cost of minus two."
   ],
   [
    5.117,
    "What does that sign tell you?"
   ]
  ]
 },
 "optimal": {
  "dur": 30.984,
  "marks": {
   "test": 0.117,
   "positive": 10.104,
   "best": 14.232,
   "revised": 24.036
  },
  "cues": [
   [
    0.117,
    "We use z j minus c j, and for a maximisation problem the rule is: optimal when every reduced cost is greater than or equal to zero."
   ],
   [
    10.104,
    "Both of our non-basic reduced costs are one, positive."
   ],
   [
    14.232,
    "So no slack column can improve the objective."
   ],
   [
    17.161,
    "The solution x one equals two, x two equals two is optimal, and the best value is ten."
   ],
   [
    24.036,
    "Notice what we needed: the basis inverse and the original data."
   ],
   [
    28.073,
    "That is the idea behind revised simplex."
   ]
  ]
 },
 "wrap": {
  "dur": 17.544,
  "marks": {
   "w1": 0.169,
   "w2": 4.245,
   "w3": 10.716
  },
  "cues": [
   [
    0.169,
    "First, write the problem as A, I, X equals b."
   ],
   [
    4.245,
    "Second, a basis is two independent columns, and X sub B equals B inverse b."
   ],
   [
    10.716,
    "Third, if every z j minus c j is non-negative, the maximisation problem is solved."
   ]
  ]
 },
 "final1": {
  "dur": 11.544,
  "marks": {},
  "cues": [
   [
    0.156,
    "Full practice."
   ],
   [
    1.315,
    "A fresh problem, two equations and two slacks."
   ],
   [
    5.039,
    "Work through the basis, the basic solution and the reduced costs, then decide whether it is optimal."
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

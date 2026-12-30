window.TIMINGS = {
 "intro": {
  "dur": 13.248,
  "marks": {
   "title": 0.104
  },
  "cues": [
   [
    0.104,
    "Chapter four: duality in linear programming."
   ],
   [
    3.529,
    "Every linear program has a companion problem, called its dual."
   ],
   [
    7.396,
    "Build it, and its feasible answers put a ceiling on the original \u2014 sometimes an exact one."
   ]
  ]
 },
 "primal": {
  "dur": 21.024,
  "marks": {
   "goal": 0.104,
   "c1": 5.573,
   "c2": 8.958,
   "nonneg": 12.37,
   "shape": 14.974
  },
  "cues": [
   [
    0.104,
    "Let us make a small problem."
   ],
   [
    1.693,
    "We want the largest value of three x plus five y."
   ],
   [
    5.573,
    "The first limit says x plus y is at most six."
   ],
   [
    8.958,
    "The second says x plus two y is at most eight."
   ],
   [
    12.37,
    "Neither x nor y may be negative."
   ],
   [
    14.974,
    "On the graph, the teal lines are the limits; the green region holds every acceptable point."
   ]
  ]
 },
 "dual": {
  "dur": 36.552,
  "marks": {
   "build": 0.104,
   "transpose": 3.294,
   "swap": 14.089,
   "flip": 21.758,
   "direction": 25.0
  },
  "cues": [
   [
    0.104,
    "Now build the companion problem."
   ],
   [
    2.227,
    "Four moves."
   ],
   [
    3.294,
    "First, lay the coefficient grid on its side: rows become columns."
   ],
   [
    8.242,
    "One dual variable for each primal limit, one dual constraint for each primal variable."
   ],
   [
    14.089,
    "Second, swap the two number lists: six and eight become the dual costs, three and five become its right-hand sides."
   ],
   [
    21.758,
    "Third, turn each at most into an at least."
   ],
   [
    25.0,
    "Fourth, turn largest into smallest."
   ],
   [
    27.721,
    "The dual asks for the smallest value of six u plus eight v, with u plus v at least three, and u plus two v at least five."
   ]
  ]
 },
 "q1": {
  "dur": 4.8,
  "marks": {},
  "cues": [
   [
    0.117,
    "Quick check."
   ],
   [
    1.107,
    "Which constraint must the dual satisfy for the variable x?"
   ]
  ]
 },
 "bound": {
  "dur": 16.872,
  "marks": {
   "feasible": 0.117,
   "ceiling": 7.734,
   "above": 11.328
  },
  "cues": [
   [
    0.117,
    "Here is the payoff."
   ],
   [
    1.393,
    "Choose any point that satisfies every dual constraint."
   ],
   [
    5.143,
    "Its value is a ceiling, not a guess."
   ],
   [
    7.734,
    "Mark that value on the number line as a horizontal bar."
   ],
   [
    11.328,
    "No acceptable point of the original problem can rise above it."
   ],
   [
    15.286,
    "That is weak duality."
   ]
  ]
 },
 "boundstory": {
  "dur": 20.88,
  "marks": {
   "loose": 0.117,
   "highbar": 7.096,
   "tighten": 9.062,
   "drop": 15.99
  },
  "cues": [
   [
    0.117,
    "Take the dual point two, one and a half."
   ],
   [
    2.891,
    "It satisfies both constraints, and its value is twenty-four."
   ],
   [
    7.096,
    "The ceiling sits at twenty-four."
   ],
   [
    9.062,
    "Now take the dual point one, two."
   ],
   [
    11.458,
    "It also satisfies both constraints, and its value is twenty-two."
   ],
   [
    15.99,
    "The ceiling drops to twenty-two, closer to the best the original problem can do."
   ]
  ]
 },
 "q2": {
  "dur": 5.28,
  "marks": {},
  "cues": [
   [
    0.104,
    "Second quick check."
   ],
   [
    1.445,
    "A feasible dual point gives twenty-four."
   ],
   [
    4.076,
    "What does that tell you?"
   ]
  ]
 },
 "certify": {
  "dur": 21.6,
  "marks": {
   "meet": 0.104,
   "pair": 6.706,
   "equal": 11.719,
   "done": 13.307
  },
  "cues": [
   [
    0.104,
    "Now return to the original problem."
   ],
   [
    2.253,
    "The point four, two is acceptable, and its value is twenty-two."
   ],
   [
    6.706,
    "The dual point one, two is acceptable, and its value is twenty-two too."
   ],
   [
    11.719,
    "The two values meet."
   ],
   [
    13.307,
    "When a feasible point on each side gives the same value, neither can improve."
   ],
   [
    18.073,
    "Both are optimal, with no need to check every corner."
   ]
  ]
 },
 "wrap": {
  "dur": 22.872,
  "marks": {
   "w1": 0.169,
   "w2": 6.25,
   "w3": 11.081,
   "tableau": 15.703
  },
  "cues": [
   [
    0.169,
    "First, build the dual with four moves: transpose, swap, reverse, switch."
   ],
   [
    6.25,
    "Second, any feasible dual value is a ceiling on the original maximum."
   ],
   [
    11.081,
    "Third, equal feasible values on the two sides certify the optimum."
   ],
   [
    15.703,
    "And the final row of a simplex tableau carries the other problem's numbers \u2014 solving one side reveals the other."
   ]
  ]
 },
 "final1": {
  "dur": 6.624,
  "marks": {
   "practice": 0.156
  },
  "cues": [
   [
    0.156,
    "Full practice."
   ],
   [
    1.328,
    "Build the dual of a new problem, then pick the pair of points that certifies its answer."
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

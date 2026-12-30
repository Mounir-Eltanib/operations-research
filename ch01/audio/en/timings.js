window.TIMINGS = {
 "intro": {
  "dur": 16.512,
  "marks": {
   "title": 0.104
  },
  "cues": [
   [
    0.104,
    "Chapter one, convex sets."
   ],
   [
    2.344,
    "In this lesson, take two points in a set, draw the segment between them, and ask one question: does the whole segment stay inside?"
   ],
   [
    10.703,
    "That single test leads to half-planes, a feasible region, and the corners that matter later."
   ]
  ]
 },
 "meaning": {
  "dur": 28.944,
  "marks": {
   "points": 0.13,
   "segment": 4.818,
   "slide": 7.383,
   "stays": 11.12
  },
  "cues": [
   [
    0.13,
    "Here is a filled region."
   ],
   [
    1.628,
    "Pick any two points in it; call them A and B."
   ],
   [
    4.818,
    "Draw the straight segment from A to B."
   ],
   [
    7.383,
    "Slide a point along that segment, all the way from A to B."
   ],
   [
    11.12,
    "At every position it is still inside the region."
   ],
   [
    14.115,
    "That is what convex means: take any two points, and the whole segment stays in the set."
   ],
   [
    19.909,
    "It has to work for every pair, not just one lucky pair."
   ],
   [
    23.815,
    "If even a small piece of the segment leaves the set, the set is not convex."
   ]
  ]
 },
 "halfplanes": {
  "dur": 38.256,
  "marks": {
   "line": 0.091,
   "shade": 6.289,
   "second": 16.406,
   "overlap": 21.341,
   "theorem": 27.174
  },
  "cues": [
   [
    0.091,
    "A linear inequality draws a straight line and keeps one whole side of it."
   ],
   [
    4.596,
    "That side is a half-plane."
   ],
   [
    6.289,
    "Every half-plane is convex."
   ],
   [
    8.49,
    "Pick two points on the accepted side, and the segment between them never crosses the boundary line, so it stays on the accepted side."
   ],
   [
    16.406,
    "Take a second half-plane, with its own boundary and its own accepted side."
   ],
   [
    21.341,
    "A point that satisfies both inequalities lies in the overlap of the two half-planes."
   ],
   [
    27.174,
    "The intersection of convex sets is convex."
   ],
   [
    30.638,
    "So any finite overlap of half-planes is convex as well, and we can keep adding constraints without losing that property."
   ]
  ]
 },
 "region": {
  "dur": 54.072,
  "marks": {
   "axes": 0.13,
   "first": 2.24,
   "slant": 7.396,
   "cut": 16.823,
   "region": 20.104,
   "corners": 28.737,
   "combination": 42.461
  },
  "cues": [
   [
    0.13,
    "Here are the x and y axes."
   ],
   [
    2.24,
    "Keep x at least zero and y at least zero, and we are in the first quadrant."
   ],
   [
    7.396,
    "Add x plus y at most four."
   ],
   [
    9.453,
    "Its boundary line crosses the axes at four, zero and zero, four, and we keep the side below it."
   ],
   [
    16.823,
    "Add x at most three, a vertical cut on the right."
   ],
   [
    20.104,
    "The green overlap of all four half-planes is our set P."
   ],
   [
    24.258,
    "Because P is an intersection of half-planes, it is convex."
   ],
   [
    28.737,
    "Its four corners are zero, zero; three, zero; three, one; and zero, four."
   ],
   [
    36.328,
    "Each one is where two boundary lines meet, and each one satisfies every inequality."
   ],
   [
    42.461,
    "Watch the interior point one, one."
   ],
   [
    44.857,
    "It is halfway between the origin and two, two, which lies on the slanted edge."
   ],
   [
    50.69,
    "A point inside can be built from other points of the set."
   ]
  ]
 },
 "q1": {
  "dur": 4.728,
  "marks": {},
  "cues": [
   [
    0.117,
    "Quick check."
   ],
   [
    1.094,
    "Is the point three, zero point five a vertex of P?"
   ]
  ]
 },
 "disks": {
  "dur": 37.584,
  "marks": {
   "centres": 0.104,
   "disks": 8.294,
   "chosen": 12.122,
   "midpoint": 18.385,
   "slide2": 21.25,
   "outside": 23.815
  },
  "cues": [
   [
    0.104,
    "Now for a contrast."
   ],
   [
    1.641,
    "Take two disks of radius one: one centred at the origin, the other centred at three, zero."
   ],
   [
    8.294,
    "Our set is their union, everything inside either disk."
   ],
   [
    12.122,
    "Choose one, zero in the left disk and two, zero in the right disk."
   ],
   [
    17.096,
    "Both are in the set."
   ],
   [
    18.385,
    "Their midpoint is one point five, zero."
   ],
   [
    21.25,
    "Slide a point along the segment between them."
   ],
   [
    23.815,
    "At the midpoint it sits in the gap, one point five units from both centres, so it is in neither disk."
   ],
   [
    30.091,
    "Part of the segment has left the set."
   ],
   [
    32.409,
    "The union of the two disks is not convex, even though each disk on its own is."
   ]
  ]
 },
 "q2": {
  "dur": 4.272,
  "marks": {},
  "cues": [
   [
    0.104,
    "Second quick check."
   ],
   [
    1.458,
    "Which half-plane cuts off the point four, zero?"
   ]
  ]
 },
 "wrap": {
  "dur": 18.456,
  "marks": {
   "w1": 0.169,
   "w2": 5.625,
   "w3": 12.24
  },
  "cues": [
   [
    0.169,
    "First, convex means every segment between two points of the set stays inside it."
   ],
   [
    5.625,
    "Second, each half-plane is convex, and the overlap of finitely many half-planes is convex."
   ],
   [
    12.24,
    "Third, a vertex is a corner you cannot write as a midpoint of two different points of the set."
   ]
  ]
 },
 "final1": {
  "dur": 5.928,
  "marks": {
   "practice": 0.156
  },
  "cues": [
   [
    0.156,
    "Full practice."
   ],
   [
    1.315,
    "A fresh region, one point to classify."
   ],
   [
    4.062,
    "The card has all the details."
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

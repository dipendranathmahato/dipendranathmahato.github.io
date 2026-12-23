"""Course map for MATH 2413 Calculus I at UTRGV (Spring 2027, Section 813): section titles, motivating questions,
and the bridges that connect one section to the next. Section numbers and order follow the "Tentative Calendar of
Activities" in the syllabus. The textbook is OpenStax Calculus Volume 1, whose numbering is different: BOOK gives the
matching textbook section(s) for each syllabus section.

To add a section: add it to SECTIONS, BOOK, RECAP and NEXT, write src/sections/<slug>.html and .js, then run build.py.
To show weeks: set WEEK1 to the Monday of week 1 and fill WEEKS ({"3.2": 1, …}). Then the cards get week tags, and
the "This week" button and the week-by-week panel appear by themselves."""
import datetime as dt

COURSE = "MATH 2413"
SECTION = "813"
TERM = "Spring 2027"
SLUG = "calculus1-spring2027"
BASE = f"/courses/{SLUG}/"
NAME = "Calculus I"
UNIVERSITY = "University of Texas Rio Grande Valley"
UNI_SUB = "Edinburg, Texas · Spring 2027"
HERO_LINE = "UNIVERSITY OF TEXAS RIO GRANDE VALLEY · SPRING 2027 · MATH 2413-813"
MEETINGS = []       # e.g. ["Tue &amp; Thu · 9:30–10:45 AM", "EMAGC 1.206"]: shown under the title when filled in
WEEK1 = None        # e.g. dt.date(2027, 1, 18)
WEEKS = {}          # e.g. {"3.2": 5, "3.3": 5, …}
SCHEDULE_NOTE = "The calendar is tentative. Exam dates and review days are in the syllabus."

TEXTBOOK = "https://openstax.org/books/calculus-volume-1/pages/"
TEXTBOOK_HOME = "https://openstax.org/details/books/calculus-volume-1"

CHAPTERS = [
    ("3", "Chapter 3 · Derivatives", "fa-wave-square"),
    ("4", "Chapter 4 · Applications of Derivatives", "fa-mountain-sun"),
    ("5", "Chapter 5 · Integrals", "fa-chart-area"),
]

# matching sections of OpenStax Calculus Volume 1
B = {"3.2": "3-2-the-derivative-as-a-function", "3.3": "3-3-differentiation-rules", "3.4": "3-4-derivatives-as-rates-of-change",
     "3.5": "3-5-derivatives-of-trigonometric-functions", "3.6": "3-6-the-chain-rule", "3.7": "3-7-derivatives-of-inverse-functions",
     "3.8": "3-8-implicit-differentiation", "3.9": "3-9-derivatives-of-exponential-and-logarithmic-functions",
     "4.1": "4-1-related-rates", "4.2": "4-2-linear-approximations-and-differentials", "4.3": "4-3-maxima-and-minima",
     "4.4": "4-4-the-mean-value-theorem", "4.5": "4-5-derivatives-and-the-shape-of-a-graph",
     "4.6": "4-6-limits-at-infinity-and-asymptotes", "4.7": "4-7-applied-optimization-problems", "4.8": "4-8-lhopitals-rule",
     "4.9": "4-9-newtons-method", "4.10": "4-10-antiderivatives", "5.1": "5-1-approximating-areas", "5.2": "5-2-the-definite-integral",
     "5.3": "5-3-the-fundamental-theorem-of-calculus", "5.4": "5-4-integration-formulas-and-the-net-change-theorem",
     "5.5": "5-5-substitution", "5.6": "5-6-integrals-involving-exponential-and-logarithmic-functions", "6.1": "6-1-areas-between-curves"}
BOOK = {"3.2": ["3.2"], "3.3": ["3.3"], "3.4": ["3.4"], "3.5": ["3.5"], "3.6": ["3.6"], "3.7": ["3.8"], "3.8": ["3.7", "3.9"], "3.9": ["3.7"],
        "3.10": ["4.1"], "3.11": ["4.2"], "4.1": ["4.3"], "4.2": ["4.4"], "4.3": ["4.5"], "4.4": ["4.5", "4.6"], "4.5": ["4.8"], "4.6": ["4.7"],
        "4.7": ["4.9"], "4.8": ["4.10"], "5.1": ["5.1"], "5.3": ["5.2"], "5.4": ["5.3", "5.4"], "5.5": ["5.5", "5.6"], "5.6": ["5.5", "6.1"]}

# id, slug, title, chapter, big question, card blurb (in the order taught)
SECTIONS = [
    ("3.2", "3-2", "The Derivative as a Function", "3",
     "If every point has a slope, what does the <b>slope function</b> look like?",
     "f′(x) from the limit definition, graphing f′ from f, where a function fails to be differentiable, and higher derivatives."),
    ("3.3", "3-3", "Differentiation Rules", "3",
     "How can we find derivatives <b>without</b> computing a limit every time?",
     "The constant, power, sum, and constant-multiple rules, the product and quotient rules, and combining the rules."),
    ("3.4", "3-4", "The Derivative as a Rate of Change", "3",
     "What does the derivative say about <b>motion</b> and change?",
     "Estimating change, position, velocity, speed, and acceleration, speeding up and slowing down, and marginal cost."),
    ("3.5", "3-5", "Derivatives of Trigonometric Functions", "3",
     "Why is the slope of sin x given by <b>cos x</b>?",
     "The derivatives of sin x and cos x, the other four trigonometric functions, and higher derivatives of sine and cosine."),
    ("3.6", "3-6", "The Chain Rule", "3",
     "How do we differentiate a <b>function inside a function</b>?",
     "Inside and outside functions, powers and trigonometric functions of a function, repeated chains, and tables of values."),
    ("3.7", "3-7", "Implicit Differentiation", "3",
     "How do we find a slope when we <b>cannot solve for y</b>?",
     "Differentiating both sides of an equation in x and y, tangent and normal lines to curves, and second derivatives."),
    ("3.8", "3-8", "Derivatives of Inverse Functions and Logarithms", "3",
     "If we know the slope of f, do we know the slope of <b>f⁻¹</b>?",
     "Reciprocal slopes at mirror points, the derivatives of eˣ, aˣ, ln x, and log<sub>a</sub> x, and logarithmic differentiation."),
    ("3.9", "3-9", "Inverse Trigonometric Functions", "3",
     "How fast does an <b>angle</b> change when a ratio changes?",
     "Derivatives of sin⁻¹x, tan⁻¹x, sec⁻¹x and their partners, with the chain rule, and a viewing-angle problem."),
    ("3.10", "3-10", "Related Rates", "3",
     "If one quantity changes at a known rate, how fast does a <b>connected</b> quantity change?",
     "A strategy for related rates with sliding ladders, spreading circles, filling tanks, moving cars, shadows, and angles."),
    ("3.11", "3-11", "Linearization and Differentials", "3",
     "How well does the <b>tangent line</b> stand in for the curve?",
     "Linear approximation near a point, choosing a good base point, differentials dy and dx, and propagated error."),
    ("4.1", "4-1", "Extreme Values of Functions on Closed Intervals", "4",
     "Where can the <b>largest and smallest</b> values of a function occur?",
     "Absolute and local extrema, the Extreme Value Theorem, critical points, and the closed interval method."),
    ("4.2", "4-2", "The Mean Value Theorem", "4",
     "If you average 80 mph, must your speedometer read <b>80 at some moment</b>?",
     "Rolle's theorem, the Mean Value Theorem, when it fails, and its consequences for functions with equal derivatives."),
    ("4.3", "4-3", "Monotonic Functions and the First Derivative Test", "4",
     "How do we read hills and valleys from the <b>sign of f′</b>?",
     "Intervals of increase and decrease, sign charts, the first derivative test, and reading f from the graph of f′."),
    ("4.4", "4-4", "Concavity and Curve Sketching", "4",
     "What does the <b>second derivative</b> add to the picture?",
     "Concavity, inflection points, the second derivative test, asymptotes, and a complete recipe for sketching a graph."),
    ("4.5", "4-5", "Indeterminate Forms and L'Hôpital's Rule", "4",
     "What is a limit of the form <b>0/0</b> really asking?",
     "L'Hôpital's rule for 0/0 and ∞/∞, rewriting the other indeterminate forms, and comparing growth rates."),
    ("4.6", "4-6", "Applied Optimization", "4",
     "How do we find the <b>best</b> choice when quantities compete?",
     "Turning a word problem into a function of one variable, and finding its absolute maximum or minimum."),
    ("4.7", "4-7", "Newton's Method", "4",
     "How does a calculator find <b>√5</b>?",
     "Following tangent lines to a root, how fast the digits arrive, and what can go wrong."),
    ("4.8", "4-8", "Antiderivatives", "4",
     "Which functions have a <b>given derivative</b>?",
     "The general antiderivative F(x) + C, basic formulas, checking by differentiating, and initial-value problems."),
    ("5.1", "5-1", "Area and Estimating with Finite Sums", "5",
     "How can <b>rectangles</b> approximate the area under a curve?",
     "Left, right, and midpoint sums, sigma notation and sum formulas, and the exact area as a limit of sums."),
    ("5.3", "5-3", "The Definite Integral", "5",
     "What exact number do the <b>Riemann sums</b> approach?",
     "The definite integral as a limit, net signed area, properties of the integral, and the average value of a function."),
    ("5.4", "5-4", "The Fundamental Theorem of Calculus", "5",
     "Why does an <b>antiderivative</b> compute an area?",
     "The accumulation function, both parts of the Fundamental Theorem, the Mean Value Theorem for integrals, and net change."),
    ("5.5", "5-5", "Indefinite Integrals and the Substitution Method", "5",
     "How do we undo the <b>chain rule</b>?",
     "Choosing u, rewriting the whole integral in u, and integrands with powers, trigonometric functions, exponentials, and logarithms."),
    ("5.6", "5-6", "Definite Integral Substitutions and the Area Between Curves", "5",
     "How do we measure the area <b>between two graphs</b>?",
     "Changing the limits in a substitution, even and odd functions, and areas between curves in x and in y."),
]

# quoted at the top of the next section: "In 3.2 · The Derivative as a Function, <RECAP>."
RECAP = {
    "3.2": "we turned the slope at a point into a new function, f′",
    "3.3": "we replaced the limit definition by rules for powers, sums, products, and quotients",
    "3.4": "we read derivatives as rates: velocity, acceleration, and marginal cost",
    "3.5": "we found the derivatives of the six trigonometric functions",
    "3.6": "we differentiated compositions with the chain rule",
    "3.7": "we differentiated equations in x and y without solving for y",
    "3.8": "we differentiated inverse functions, exponentials, and logarithms",
    "3.9": "we found the derivatives of the inverse trigonometric functions",
    "3.10": "we connected the rates of quantities that change together",
    "3.11": "we used the tangent line to estimate values and errors",
    "4.1": "we found absolute extrema by comparing critical points and endpoints",
    "4.2": "we proved that a differentiable function somewhere has its average rate of change as its slope",
    "4.3": "we used the sign of f′ to find where a function rises, falls, and turns",
    "4.4": "we added concavity and asymptotes and sketched complete graphs",
    "4.5": "we evaluated indeterminate limits with L'Hôpital's rule",
    "4.6": "we solved optimization problems",
    "4.7": "we approximated roots by following tangent lines",
    "4.8": "we reversed differentiation and found antiderivatives",
    "5.1": "we approximated areas with left, right, and midpoint sums",
    "5.3": "we defined the definite integral as the limit of Riemann sums",
    "5.4": "we connected integrals and antiderivatives with the Fundamental Theorem of Calculus",
    "5.5": "we reversed the chain rule with substitution",
}
NEXT = {
    "3.2": "Computing every derivative from the limit is slow. A few rules do the work for us.",
    "3.3": "With the rules in hand we can ask what derivatives mean: how fast things move and change.",
    "3.4": "Many motions repeat: springs, tides, sound. For those we need the derivatives of sine and cosine.",
    "3.5": "We can differentiate sin x and x², but not yet sin(x²). The chain rule handles functions inside functions.",
    "3.6": "The chain rule also works when y is hidden inside an equation that we cannot solve for y.",
    "3.7": "Implicit differentiation gives the derivative of an inverse function, and with it the derivative of ln x.",
    "3.8": "The same idea works for the inverses of sine, tangent, and secant.",
    "3.9": "When several quantities depend on time, the chain rule connects their rates.",
    "3.10": "Near a point, a curve is almost its tangent line. That gives quick estimates of values and errors.",
    "3.11": "Now we use derivatives to answer a different question: where is a function largest or smallest?",
    "4.1": "Next comes the theorem behind almost everything that f′ tells us about f.",
    "4.2": "One consequence of the Mean Value Theorem: the sign of f′ decides whether f rises or falls.",
    "4.3": "Two graphs can rise on the same interval and still bend in different ways. The second derivative tells them apart.",
    "4.4": "Some limits that appear at the ends of a graph have the form 0/0 or ∞/∞. Derivatives can evaluate them.",
    "4.5": "We can now find extreme values and check end behavior. Next we use them to make the best choice in applied problems.",
    "4.6": "Optimization leads to equations f′(x) = 0 that we may not be able to solve exactly. Newton's method approximates the solution.",
    "4.7": "So far we went from f to f′. Now we go back.",
    "4.8": "Antiderivatives turn out to compute areas. First we estimate areas with rectangles.",
    "5.1": "Taking more and more rectangles leads to an exact number: the definite integral.",
    "5.3": "Computing integrals as limits of sums is slow. The Fundamental Theorem connects them to antiderivatives.",
    "5.4": "To use the theorem we need antiderivatives. Many of them come from the chain rule, read backwards.",
    "5.5": "Next we use substitution in definite integrals and measure areas between curves.",
    "5.6": "That is the last section of the calendar. Use the course home to go back to any section before the final exam.",
}


def by_id(sid):
    for s in SECTIONS:
        if s[0] == sid:
            return dict(id=s[0], slug=s[1], title=s[2], ch=s[3], week=WEEKS.get(sid), q=s[4], blurb=s[5],
                        books=[(n, TEXTBOOK + B[n]) for n in BOOK[sid]])
    raise KeyError(sid)


def label(sid):
    return sid


def order():
    return [s[0] for s in SECTIONS]


def week_dates(w):
    start = WEEK1 + dt.timedelta(days=7 * (w - 1))
    return start, start + dt.timedelta(days=6)

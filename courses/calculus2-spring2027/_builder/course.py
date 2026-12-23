"""Course map for MATH 2414 Calculus II at UTRGV (Spring 2027, Section 06): section titles, motivating
questions, and the bridges that connect one section to the next. The order follows the "Tentative Calendar of
Activities". Textbook: OpenStax Calculus Volume 2.

To add a section: add it to SECTIONS, RECAP and NEXT, write src/sections/<slug>.html and .js, then run build.py.
To show weeks: set WEEK1 to the Monday of week 1 and fill WEEKS ({"1.1": 1, …}). Then the cards get week tags, and
the "This week" button and the week-by-week panel appear by themselves."""
import datetime as dt

COURSE = "MATH 2414"
SECTION = "06"
TERM = "Spring 2027"
SLUG = "calculus2-spring2027"
BASE = f"/courses/{SLUG}/"
NAME = "Calculus II"
UNIVERSITY = "University of Texas Rio Grande Valley"
UNI_SUB = "Edinburg, Texas · Spring 2027"
HERO_LINE = "UNIVERSITY OF TEXAS RIO GRANDE VALLEY · SPRING 2027 · MATH 2414-06"
MEETINGS = []       # e.g. ["Tue &amp; Thu · 9:30–10:45 AM", "EMAGC 1.206"]: shown under the title when filled in
WEEK1 = None        # e.g. dt.date(2027, 1, 18)
WEEKS = {}          # e.g. {"1.1": 1, "1.2": 1, …}
SCHEDULE_NOTE = "The calendar is tentative. Exam dates and review days are in the syllabus."

TEXTBOOK = "https://openstax.org/books/calculus-volume-2/pages/"
TEXTBOOK_HOME = "https://openstax.org/details/books/calculus-volume-2"

CHAPTERS = [
    ("1", "Chapter 1 · Integration", "fa-chart-area"),
    ("2", "Chapter 2 · Applications of Integration", "fa-cubes"),
]
REVIEW = {"1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7"}   # marked "(Review)" in the calendar
SOLIDS = {"2.2", "2.3", "2.4"}                               # pages that load the 3D library

# id, slug, title, chapter, textbook slug, big question, card blurb (in the order taught)
SECTIONS = [
    ("1.1", "1-1", "Approximating Areas", "1", "1-1-approximating-areas",
     "How can <b>rectangles</b> approximate the area under a curve?",
     "Sigma notation and sum formulas, left, right, and midpoint approximations, and the exact area as a limit of sums."),
    ("1.2", "1-2", "The Definite Integral", "1", "1-2-the-definite-integral",
     "What exact number do the <b>Riemann sums</b> approach?",
     "The definite integral as a limit of Riemann sums, net signed area, properties of the integral, and the average value of a function."),
    ("1.3", "1-3", "The Fundamental Theorem of Calculus", "1", "1-3-the-fundamental-theorem-of-calculus",
     "Why does an <b>antiderivative</b> compute an area?",
     "The accumulation function, both parts of the Fundamental Theorem, and the Mean Value Theorem for integrals."),
    ("1.4", "1-4", "Integration Formulas and the Net Change Theorem", "1", "1-4-integration-formulas-and-the-net-change-theorem",
     "How does integrating a <b>rate</b> give the total change?",
     "Basic integration formulas, the net change theorem, displacement versus total distance, and integrals of even and odd functions."),
    ("1.5", "1-5", "Substitution", "1", "1-5-substitution",
     "How do we undo the <b>chain rule</b>?",
     "Choosing u, rewriting the whole integral in u, and changing the limits in definite integrals."),
    ("1.6", "1-6", "Integrals Involving Exponential and Logarithmic Functions", "1", "1-6-integrals-involving-exponential-and-logarithmic-functions",
     "Which integral produces a <b>logarithm</b>?",
     "Integrals of eˣ and bˣ, the integral of 1/x = ln|x|, substitution with exponentials and logarithms, and a price-demand application."),
    ("1.7", "1-7", "Integrals Resulting in Inverse Trigonometric Functions", "1", "1-7-integrals-resulting-in-inverse-trigonometric-functions",
     "Which integrals give <b>inverse trigonometric</b> functions?",
     "Integrals of 1/√(a² − u²), 1/(a² + u²), and 1/(u√(u² − a²)), and substitution into these forms."),
    ("2.2", "2-2", "Determining Volumes by Slicing", "2", "2-2-determining-volumes-by-slicing",
     "If we know the area of <b>every slice</b>, do we know the volume?",
     "Volume as the integral of cross-sectional area, solids on a given base, and the disk and washer methods for solids of revolution."),
    ("2.3", "2-3", "Volumes of Revolution: Cylindrical Shells", "2", "2-3-volumes-of-revolution-cylindrical-shells",
     "What if we slice a solid into <b>nested tubes</b> instead of flat disks?",
     "Unrolling a thin shell, V = ∫ 2πx f(x) dx, shells about other axes, and choosing between disks, washers, and shells."),
    ("2.4", "2-4", "Arc Length of a Curve and Surface Area", "2", "2-4-arc-length-of-a-curve-and-surface-area",
     "How long is a <b>curve</b>, and how much paint covers the surface it sweeps out?",
     "Arc length from short line segments, curves y = f(x) and x = g(y), and the area of a surface of revolution from thin slanted bands."),
    ("2.5", "2-5", "Physical Applications", "2", "2-5-physical-applications",
     "How can integrals compute <b>mass, work, and force</b>?",
     "Mass from density, work done by a variable force, springs, pumping liquid out of tanks, and the force of water on a submerged plate."),
]

# quoted at the top of the next section: "In 1.1 · Approximating Areas, <RECAP>."
RECAP = {
    "1.1": "we approximated areas with left, right, and midpoint Riemann sums",
    "1.2": "we defined the definite integral as the limit of Riemann sums",
    "1.3": "we connected integrals and antiderivatives with the Fundamental Theorem of Calculus",
    "1.4": "we collected the basic formulas and integrated rates to find net change",
    "1.5": "we evaluated integrals with u-substitution",
    "1.6": "we integrated exponential functions and 1/x",
    "1.7": "we found integrals that produce inverse trigonometric functions, which finishes the review of integration",
    "2.2": "we found volumes by adding up flat slices: cross-sections, disks, and washers",
    "2.3": "we found volumes by adding up cylindrical shells",
    "2.4": "we measured curves with short segments and surfaces with thin bands",
}
NEXT = {
    "1.1": "Taking more and more rectangles leads to the exact area: the definite integral.",
    "1.2": "Computing integrals as limits of sums is slow. The Fundamental Theorem of Calculus connects them to antiderivatives.",
    "1.3": "With the Fundamental Theorem, integrals of rates give net change. Next we collect the basic formulas and the net change theorem.",
    "1.4": "Many integrands come from the chain rule. Substitution undoes it.",
    "1.5": "Substitution together with the exponential and logarithm rules handles a new family of integrals.",
    "1.6": "A few more integrals produce inverse trigonometric functions.",
    "1.7": "The review is done. Now the same idea, slice, add, and take the limit, moves up one dimension: from areas to volumes.",
    "2.2": "Some solids are awkward to cut into washers. Cutting them into thin tubes can turn a hard integral into an easy one.",
    "2.3": "We have measured areas and volumes. Next we measure lengths of curves and areas of curved surfaces.",
    "2.4": "Slicing and adding also works for quantities that are not geometric at all: mass, work, and force.",
    "2.5": "You can now set up an integral for any quantity that can be sliced into simple pieces. Use the course home to go back to any section.",
}


def by_id(sid):
    for s in SECTIONS:
        if s[0] == sid:
            return dict(id=s[0], slug=s[1], title=s[2], ch=s[3], week=WEEKS.get(sid), book=TEXTBOOK + s[4], q=s[5], blurb=s[6], review=sid in REVIEW)
    raise KeyError(sid)


def label(sid):
    return sid


def number(sid):
    return sid


def order():
    return [s[0] for s in SECTIONS]


def week_dates(w):
    start = WEEK1 + dt.timedelta(days=7 * (w - 1))
    return start, start + dt.timedelta(days=6)

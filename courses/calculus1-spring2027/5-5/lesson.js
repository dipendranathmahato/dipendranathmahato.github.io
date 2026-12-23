/* Section 5.5 · Indefinite Integrals and the Substitution Method — interactive activities */
(() => {
'use strict';
const {num} = CA;

/* ---------- 01 · choose u ---------- */
const CH = [
  {t: '∫ x(x² + 1)⁵ dx', ch: [
    {u: 'x² + 1', du: 'du = 2x dx, so x dx = du/2', rw: '∫ u⁵ · du/2', v: 'works', res: 'u⁶/12 + C = (x² + 1)⁶/12 + C'},
    {u: 'x', du: 'du = dx', rw: '∫ u(u² + 1)⁵ du', v: 'fails', res: 'nothing changed: the integral is the same as before'},
    {u: '(x² + 1)⁵', du: 'du = 10x(x² + 1)⁴ dx', rw: '∫ u · du/(10(x² + 1)⁴): x is still there', v: 'fails', res: 'x remains in the integral'}]},
  {t: '∫ cos²θ sin θ dθ', ch: [
    {u: 'cos θ', du: 'du = −sin θ dθ', rw: '∫ u² (−du)', v: 'works', res: '−u³/3 + C = −cos³θ/3 + C'},
    {u: 'sin θ', du: 'du = cos θ dθ', rw: '∫ (1 − u²) u du/cos θ: θ is still there', v: 'fails', res: 'a factor 1/cos θ is left over'},
    {u: 'cos²θ', du: 'du = −2 cos θ sin θ dθ', rw: '∫ u · du/(−2 cos θ) = −½ ∫ √u du', v: 'works with more effort', res: '−u<sup>3/2</sup>/3 + C = −cos³θ/3 + C (same answer, more algebra)'}]},
  {t: '∫ eˣ√(1 + eˣ) dx', ch: [
    {u: '1 + eˣ', du: 'du = eˣ dx', rw: '∫ √u du', v: 'works', res: '(2/3)u<sup>3/2</sup> + C = (2/3)(1 + eˣ)<sup>3/2</sup> + C'},
    {u: 'eˣ', du: 'du = eˣ dx', rw: '∫ √(1 + u) du', v: 'works with more effort', res: 'a second substitution v = 1 + u finishes it: (2/3)(1 + eˣ)<sup>3/2</sup> + C'},
    {u: '√(1 + eˣ)', du: 'u² = 1 + eˣ, so 2u du = eˣ dx', rw: '∫ u · 2u du', v: 'works', res: '(2/3)u³ + C = (2/3)(1 + eˣ)<sup>3/2</sup> + C'}]},
  {t: '∫ 3x² e^(2x³) dx', ch: [
    {u: '2x³', du: 'du = 6x² dx, so 3x² dx = du/2', rw: '½ ∫ eᵘ du', v: 'works', res: '½eᵘ + C = ½e<sup>2x³</sup> + C'},
    {u: 'x³', du: 'du = 3x² dx', rw: '∫ e<sup>2u</sup> du', v: 'works', res: '½e<sup>2u</sup> + C = ½e<sup>2x³</sup> + C'},
    {u: '3x²', du: 'du = 6x dx', rw: 'x and e<sup>2x³</sup> remain', v: 'fails', res: 'the derivative of 3x² does not match the rest'}]},
  {t: '∫ 7/(7x + 5) dx', ch: [
    {u: '7x + 5', du: 'du = 7 dx', rw: '∫ du/u', v: 'works', res: 'ln|u| + C = ln|7x + 5| + C'},
    {u: '7x', du: 'du = 7 dx', rw: '∫ du/(u + 5)', v: 'works with more effort', res: 'one more substitution: ln|u + 5| + C = ln|7x + 5| + C'},
    {u: '1/(7x + 5)', du: 'du = −7/(7x + 5)² dx', rw: '∫ −du/u', v: 'works with more effort', res: '−ln|u| + C = ln|7x + 5| + C'}]},
  {t: '∫ sin(x²) dx', ch: [
    {u: 'x²', du: 'du = 2x dx, but there is no factor x', rw: '∫ sin u · du/(2√u)', v: 'fails', res: 'no elementary antiderivative exists; substitution cannot help'},
    {u: 'sin(x²)', du: 'du = 2x cos(x²) dx', rw: 'x and cos(x²) remain', v: 'fails', res: 'no elementary antiderivative exists'},
    {u: 'x', du: 'du = dx', rw: '∫ sin(u²) du', v: 'fails', res: 'the same integral'}]}
];
const choose = CA.lab('choose-lab', {
  controls: [{type: 'select', key: 'p', label: 'Integral', value: '0', options: CH.map((c, i) => [String(i), c.t])}, {type: 'seg', key: 'c', label: 'Choose u', value: '0', options: [['0', 'choice 1'], ['1', 'choice 2'], ['2', 'choice 3']]}],
  readouts: [['u', 'u ='], ['du', 'du'], ['rw', 'rewritten'], ['r', 'result']]
}, (lab, st) => {
  const C = CH[+st.p], c = C.ch[+st.c];
  const btns = document.querySelectorAll('#choose-lab .ca-seg button'); C.ch.forEach((o, i) => { if (btns[i]) btns[i].innerHTML = 'u = ' + o.u; });
  lab.read('u', c.u); lab.read('du', c.du); lab.read('rw', c.rw); lab.read('r', c.res);
  lab.out(c.v === 'works' ? 'A good choice: only u and du remain.' : c.v === 'fails' ? 'This choice does not simplify the integral.' : 'This works, but needs extra steps. The usual choice is simpler.', c.v === 'works' ? 'ca-correct' : c.v === 'fails' ? 'ca-incorrect' : '');
});

/* ---------- 02 · examples ---------- */
CA.stepLab('sub-steps', [
  {t: '∫ (7x + 9)⁸ dx', res: '(7x + 9)⁹/63 + C', check: ['(7x + 9)^9/63', '(7x + 9)^8', -1.2], steps: [['Choose u', 'u = 7x + 9, du = 7 dx, so dx = du/7'], ['Rewrite', '∫ u⁸ · du/7 = (1/7)∫ u⁸ du'], ['Integrate', '(1/7) · u⁹/9 + C = u⁹/63 + C'], ['Back to x', '(7x + 9)⁹/63 + C']]},
  {t: '∫ 7/(7x + 5) dx', res: 'ln|7x + 5| + C', check: ['ln(abs(7x + 5))', '7/(7x + 5)', 0.4], steps: [['Choose u', 'u = 7x + 5, du = 7 dx'], ['Rewrite', '∫ (7/u) · du/7 = ∫ du/u'], ['Integrate', 'ln|u| + C'], ['Back to x', 'ln|7x + 5| + C']]},
  {t: '∫ cos²θ sin θ dθ', res: '−cos³θ/3 + C', check: ['-cos(x)^3/3', 'cos(x)^2 sin(x)', 0.7], steps: [['Choose u', 'u = cos θ, du = −sin θ dθ, so sin θ dθ = −du'], ['Rewrite', '∫ u²(−du) = −∫ u² du'], ['Integrate', '−u³/3 + C'], ['Back to θ', '−cos³θ/3 + C']]},
  {t: '∫ x√(x² − 4) dx', res: '(1/3)(x² − 4)<sup>3/2</sup> + C', check: ['(x^2 - 4)^(1.5)/3', 'x sqrt(x^2 - 4)', 2.6], steps: [['Choose u', 'u = x² − 4, du = 2x dx, so x dx = du/2'], ['Rewrite', '½∫ u<sup>1/2</sup> du'], ['Integrate', '½ · (2/3)u<sup>3/2</sup> = (1/3)u<sup>3/2</sup> + C'], ['Back to x', '(1/3)(x² − 4)<sup>3/2</sup> + C']]},
  {t: '∫ sec²(5x) dx', res: '(1/5) tan 5x + C', check: ['tan(5x)/5', '1/cos(5x)^2', 0.1], steps: [['Choose u', 'u = 5x, du = 5 dx'], ['Rewrite', '(1/5)∫ sec²u du'], ['Integrate and back', '(1/5) tan u + C = (1/5) tan 5x + C']]},
  {t: '∫ x/(x + 1)⁴ dx (solve for x)', res: '−1/(2(x + 1)²) + 1/(3(x + 1)³) + C', check: ['-1/(2(x + 1)^2) + 1/(3(x + 1)^3)', 'x/(x + 1)^4', 0.8], steps: [['Choose u', 'u = x + 1, du = dx, and x = u − 1'], ['Rewrite', '∫ (u − 1)/u⁴ du = ∫ (u⁻³ − u⁻⁴) du'], ['Integrate', '−u⁻²/2 + u⁻³/3 + C'], ['Back to x', '−1/(2(x + 1)²) + 1/(3(x + 1)³) + C']]}
]);
CA.antiCheckLab('sub-check', {f: 'x(x^2 + 1)^5', F: '(x^2 + 1)^6/12', win: {xmin: -1.5, xmax: 1.5}});

/* ---------- 03 · exponential ---------- */
CA.stepLab('exp-steps', [
  {t: '∫ eˣ√(1 + eˣ) dx (u = 1 + eˣ)', res: '(2/3)(1 + eˣ)<sup>3/2</sup> + C', check: ['(2/3)(1 + e^x)^(1.5)', 'e^x sqrt(1 + e^x)', 0.4], steps: [['Choose u', 'u = 1 + eˣ, du = eˣ dx'], ['Rewrite', '∫ √u du = ∫ u<sup>1/2</sup> du'], ['Integrate', 'u<sup>3/2</sup>/(3/2) = (2/3)u<sup>3/2</sup> + C'], ['Back to x', '(2/3)(1 + eˣ)<sup>3/2</sup> + C']]},
  {t: '∫ eˣ√(1 + eˣ) dx (u = eˣ, then v = 1 + u)', res: '(2/3)(1 + eˣ)<sup>3/2</sup> + C', check: ['(2/3)(1 + e^x)^(1.5)', 'e^x sqrt(1 + e^x)', -0.6], steps: [['First substitution', 'u = eˣ, du = eˣ dx: ∫ √(1 + u) du'], ['Second substitution', 'v = 1 + u, dv = du: ∫ √v dv'], ['Integrate', '(2/3)v<sup>3/2</sup> + C'], ['Back to x', '(2/3)(1 + eˣ)<sup>3/2</sup> + C: the same answer']]},
  {t: '∫ 3x² e^(2x³) dx', res: '½e<sup>2x³</sup> + C', check: ['e^(2x^3)/2', '3x^2 e^(2x^3)', 0.5], steps: [['Observe', 'the exponent 2x³ has derivative 6x², and 3x² is half of that'], ['Choose u', 'u = 2x³, du = 6x² dx, so 3x² dx = du/2'], ['Rewrite', '½∫ eᵘ du'], ['Result', '½eᵘ + C = ½e<sup>2x³</sup> + C']]},
  {t: '∫ e^(1/x)/x² dx', res: '−e<sup>1/x</sup> + C', check: ['-e^(1/x)', 'e^(1/x)/x^2', 1.3], steps: [['Choose u', 'u = 1/x, du = −dx/x²'], ['Rewrite', '−∫ eᵘ du'], ['Result', '−e<sup>1/x</sup> + C']]},
  {t: '∫ 2^(3x) dx', res: '2<sup>3x</sup>/(3 ln 2) + C', check: ['2^(3x)/(3ln(2))', '2^(3x)', 0.5], steps: [['Rule', '∫ b<sup>ax</sup> dx = b<sup>ax</sup>/(a ln b) + C with b = 2, a = 3'], ['Result', '2<sup>3x</sup>/(3 ln 2) + C']]}
]);

CA.stepLab('log-steps', [
  {t: '∫ dx/(x + 2)', res: 'ln|x + 2| + C', check: ['ln(abs(x + 2))', '1/(x + 2)', 0.3], steps: [['Choose u', 'u = x + 2, du = dx'], ['Rewrite', '∫ du/u'], ['Result', 'ln|u| + C = ln|x + 2| + C']]},
  {t: '∫ x/(x² + 1) dx', res: '½ ln(x² + 1) + C', check: ['ln(x^2 + 1)/2', 'x/(x^2 + 1)', 0.7], steps: [['Choose u', 'u = x² + 1, du = 2x dx'], ['Rewrite', '½∫ du/u'], ['Result', '½ ln|u| + C = ½ ln(x² + 1) + C (x² + 1 > 0)']]},
  {t: '∫ tan x dx', res: '−ln|cos x| + C = ln|sec x| + C', check: ['-ln(abs(cos(x)))', 'tan(x)', 0.6], steps: [['Rewrite', 'tan x = sin x/cos x'], ['Choose u', 'u = cos x, du = −sin x dx'], ['Rewrite', '−∫ du/u'], ['Result', '−ln|cos x| + C = ln|sec x| + C']]},
  {t: '∫ (2x + 3)/(x² + 3x − 1) dx', res: 'ln|x² + 3x − 1| + C', check: ['ln(abs(x^2 + 3x - 1))', '(2x + 3)/(x^2 + 3x - 1)', 1.5], steps: [['Notice', 'the numerator is the derivative of the denominator'], ['Result', 'ln|x² + 3x − 1| + C']]}
]);

/* ---------- guided problems ---------- */
CA.guided('55', [
  {q: 'For ∫ 2x cos(x²) dx, the best choice is:', opts: ['u = x²', 'u = 2x', 'u = cos(x²)', 'u = cos x'], correct: 0, hint: 'Whose derivative appears?', why: 'du = 2x dx.', ref: {panel: 'idea', what: 'choosing u', body: '<p>Choose the inside function whose derivative also appears.</p>'}},
  {q: '∫ 2x cos(x²) dx = ?', opts: ['sin(x²) + C', 'x² sin(x²) + C', '−sin(x²) + C', '2 sin(x²) + C'], correct: 0, hint: '∫ cos u du.', why: 'sin u + C.'},
  {q: '∫ (7x + 9)⁸ dx = ?', opts: ['(7x + 9)⁹/63 + C', '(7x + 9)⁹/9 + C', '7(7x + 9)⁹/9 + C', '(7x + 9)⁹/7 + C'], correct: 0, hint: 'dx = du/7.', why: 'u⁹/(9 · 7).', ref: {panel: 'examples', what: 'the worked examples', body: '<p>u = 7x + 9, du = 7 dx.</p>'}},
  {q: '∫ 3x² e<sup>2x³</sup> dx = ?', opts: ['½e<sup>2x³</sup> + C', 'e<sup>2x³</sup> + C', '6x e<sup>2x³</sup> + C', '3e<sup>2x³</sup> + C'], correct: 0, hint: 'u = 2x³, du = 6x² dx.', why: '½∫ eᵘ du.'},
  {q: '∫ cos²θ sin θ dθ = ?', opts: ['−cos³θ/3 + C', 'cos³θ/3 + C', 'sin³θ/3 + C', '−sin²θ cos θ + C'], correct: 0, hint: 'u = cos θ, du = −sin θ dθ.', why: '−u³/3.'},
  {q: '∫ x(x² + 1)⁵ dx = ?', opts: ['(x² + 1)⁶/12 + C', '(x² + 1)⁶/6 + C', 'x²(x² + 1)⁶/12 + C', '(x² + 1)⁶/2 + C'], correct: 0, hint: 'x dx = du/2.', why: '½ · u⁶/6.'},
  {q: '∫ (ln x)²/x dx = ?', opts: ['(ln x)³/3 + C', '(ln x)³ + C', '2 ln x/x + C', 'ln(x³)/3 + C'], correct: 0, hint: 'u = ln x, du = dx/x.', why: '∫ u² du.'},
  {q: '∫ tan x dx = ?', opts: ['−ln|cos x| + C', 'sec²x + C', 'ln|sin x| + C', '−ln|sin x| + C'], correct: 0, hint: 'sin x/cos x with u = cos x.', why: '−∫ du/u.'},
  {q: 'Why does u = x² not help with ∫ sin(x²) dx?', opts: ['there is no factor x to pair with du = 2x dx', 'sin cannot be substituted', 'x² is not continuous', 'it does help'], correct: 0, hint: 'du = 2x dx.', why: 'The integral has no elementary antiderivative.'},
  {q: '∫ e<sup>sin x</sup> cos x dx = ?', opts: ['e<sup>sin x</sup> + C', 'e<sup>cos x</sup> + C', 'e<sup>sin x</sup> sin x + C', '−e<sup>sin x</sup> + C'], correct: 0, hint: 'u = sin x.', why: '∫ eᵘ du.'}
]);
})();

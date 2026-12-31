import { Fragment } from 'react';

/** The parts of a formula: a command, a number, or one sign */
const PART = /frac|sqrt|vec|cos|\d+(?:,\d+)?°?|\s+|./gsu;
const NUMBER = /^\d/;
const LETTER = /^[a-zα-ω]$/i;
const MINUS = '−';
/** On both sides of a vector: its length */
const LENGTH_LINE = '|';
const NO_SPACE = { lspace: '0', rspace: '0' };
/** Between a function and its argument */
const FUNCTION_SPACE = '0.17em';
/** After these a minus is the sign of a number, without a space. */
const BEFORE_SIGN = ['=', '(', '{', ';'];
/** Where a long formula in a text can go to the next line */
const BREAK = /(?= = )/;
/** Shorter ones stay on one line. */
const LONG_FORMULA = 20;

/**
 * Reads formulas like `x_1 = frac{−b ± sqrt{D}}{2a}` and `x^2` into MathML, which browsers and search
 * engines understand without a library.
 */
function readFormula(text) {
  const parts = text.match(PART).filter((part) => part.trim());
  let at = 0;

  const readGroup = () => {
    if (parts[at] !== '{') return readOne();
    at += 1;
    const content = readUntil('}');
    at += 1;
    return <mrow>{content}</mrow>;
  };
  function readOne() {
    const part = parts[at];
    at += 1;
    if (part === 'frac') {
      const top = readGroup();
      return (
        <mfrac>
          {top}
          {readGroup()}
        </mfrac>
      );
    }
    if (part === 'sqrt') return <msqrt>{readGroup()}</msqrt>;
    if (part === 'vec') {
      return (
        <mover>
          {readGroup()}
          <mo>→</mo>
        </mover>
      );
    }
    if (part === 'cos') {
      return (
        <>
          <mi>{part}</mi>
          <mspace width={FUNCTION_SPACE} />
        </>
      );
    }
    if (part === LENGTH_LINE) {
      return (
        <mo stretchy="false" {...NO_SPACE}>
          {part}
        </mo>
      );
    }
    // Together with what is inside, so that a power belongs to both brackets.
    if (part === '(') {
      const start = at;
      const content = readUntil(')');
      // Only fractions need larger brackets.
      const size = { ...NO_SPACE, stretchy: String(parts.slice(start, at).includes('frac')) };
      at += 1;
      return (
        <mrow>
          <mo {...size}>(</mo>
          <mrow>{content}</mrow>
          <mo {...size}>)</mo>
        </mrow>
      );
    }
    if (NUMBER.test(part)) return <mn>{part}</mn>;
    if (LETTER.test(part)) return <mi>{part}</mi>;
    const isSign = part === MINUS && (at === 1 || BEFORE_SIGN.includes(parts[at - 2]));
    return <mo form={isSign ? 'prefix' : undefined}>{part}</mo>;
  }
  function readUntil(end) {
    const nodes = [];
    while (at < parts.length && parts[at] !== end) {
      let node = readOne();
      let under = null;
      let over = null;
      while (parts[at] === '_' || parts[at] === '^') {
        const isUnder = parts[at] === '_';
        at += 1;
        if (isUnder) under = readGroup();
        else over = readGroup();
      }
      if (under && over) node = <msubsup>{node}{under}{over}</msubsup>;
      else if (under) node = <msub>{node}{under}</msub>;
      else if (over) node = <msup>{node}{over}</msup>;
      nodes.push(<Fragment key={nodes.length}>{node}</Fragment>);
    }
    return nodes;
  }
  return readUntil(null);
}

export const Formula = ({ children, isBlock = false }) => (
  <math display={isBlock ? 'block' : undefined}>{readFormula(children)}</math>
);

const InlineFormula = ({ children }) =>
  (children.length > LONG_FORMULA ? children.split(BREAK) : [children]).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      <Formula>{part}</Formula>
    </Fragment>
  ));

/** A text with formulas between $ signs */
export const TextWithFormulas = ({ children }) =>
  children
    .split('$')
    .map((part, index) =>
      index % 2 ? (
        <InlineFormula key={index}>{part}</InlineFormula>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    );

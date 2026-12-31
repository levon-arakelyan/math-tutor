import { MINUS } from '../config/puzzle.js';

const format = (number) => String(Math.abs(number)).replace('.', ',');
const getSign = (number) => (number < 0 ? MINUS : '+');

/** y = a(x − h)² + k without the parts that are not needed: y = −x² + 3 */
export function Equation({ a, h, k }) {
  const factor = (a < 0 ? MINUS : '') + (Math.abs(a) === 1 ? '' : format(a));
  return (
    <span className="equation">
      <i>y</i> = {factor}
      {h === 0 ? (
        <i>x</i>
      ) : (
        <>
          (<i>x</i> {getSign(-h)} {format(h)})
        </>
      )}
      <sup>2</sup>
      {k !== 0 && ` ${getSign(k)} ${format(k)}`}
    </span>
  );
}

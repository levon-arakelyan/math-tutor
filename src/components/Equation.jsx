import { MINUS } from '../config/puzzle.js';
import { Formula } from './Formula.jsx';

/** `+ 3`, `− 3`, or nothing for 0 */
const toTerm = (number) => (number === 0 ? '' : ` ${number < 0 ? MINUS : '+'} ${Math.abs(number)}`);

/** y = k/(x + a) + b without the parts that are not needed: y = −4/x + 3 */
export const Equation = ({ k, a, b }) => (
  <span className="equation">
    <Formula isBlock>
      {`y = ${k < 0 ? MINUS : ''}frac{${Math.abs(k)}}{x${toTerm(a)}}${toTerm(b)}`}
    </Formula>
  </span>
);

import { block } from '../fonts';
import { CALLOUTS, SLIP, lineOf, type Custom, type Look } from './data';
import s from './Included.module.css';

/**
 * The development slip. Every detail added prints a line (in the order it was
 * added) and the slip grows downward; the decoration upcharge never moves off
 * $0, and rolls in again each time to say so. The line for the detail being
 * pointed at lights up.
 */
export default function Slip({ look, order, focus }: { look: Look; order: Custom[]; focus: Custom | null }) {
  return (
    <div className={s.paper}>
      <div className={s.slipHead}>
        <img className={s.slipLogo} src="/mt-logo.svg" alt="Member Threads" width={352} height={144} />
        <p className={s.slipTitle}>{SLIP.title}</p>
      </div>
      <div className={s.slipCols} aria-hidden>
        <span>{SLIP.item}</span>
        <span>{SLIP.upcharge}</span>
      </div>
      <ul className={s.rows} aria-label={SLIP.title}>
        {order.map((id) => {
          const c = CALLOUTS.find((x) => x.id === id)!;
          return (
            <li key={id} className={`${s.row} ${s.rowIn}`} data-lit={focus === id || undefined}>
              <span>{lineOf(c, look)}</span>
              <span>{SLIP.included}</span>
            </li>
          );
        })}
        <li className={s.row}>
          <span>{SLIP.always}</span>
          <span>{SLIP.included}</span>
        </li>
      </ul>
      <div className={s.total}>
        <p className={s.totalLabel}>{SLIP.totalLabel}</p>
        <p className={`${s.amount} ${block.className}`}>
          <span key={order.length} className={order.length ? s.amountRoll : undefined}>{SLIP.total}</span>
        </p>
      </div>
      <div className={s.barcode} aria-hidden />
    </div>
  );
}

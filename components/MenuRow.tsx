import { formatPrice, type Item } from "@/content/menu";

/** One dish: name (and pieces), what comes with it, price on the right. */
export function MenuRow({ item, label }: { item: Item; label?: string }) {
  return (
    <li className="flex break-inside-avoid items-baseline gap-4 border-b border-gold/30 py-3.5 print:py-1">
      {label && (
        <span className="w-20 shrink-0 font-bold text-ink sm:w-24 print:w-16">
          {label}
        </span>
      )}
      <span className="flex-1">
        <span className="text-ink">
          {item.name}
          {item.qty && <span className="text-ink-quiet"> · {item.qty}</span>}
        </span>
        {item.includes && (
          <span className="block text-[0.95rem] text-ink-quiet">
            {item.includes}
          </span>
        )}
      </span>
      {item.price !== undefined ? (
        <span className="font-semibold text-gold-text tabular-nums">
          {formatPrice(item.price)}
        </span>
      ) : (
        <span className="text-right text-[0.95rem] text-ink-quiet">
          {item.priceNote}
        </span>
      )}
    </li>
  );
}

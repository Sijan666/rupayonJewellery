export function ProductInfoAccordion({ specifications = [] }) {
  const specificationList = Array.isArray(specifications) ? specifications : [];

  return (
    <details className="mt-8 rounded-2xl border border-outline-variant/70 bg-surface-container-lowest p-5">
      <summary className="cursor-pointer font-display text-headline-sm font-semibold text-on-surface">
        Product specifications
      </summary>
      <dl className="mt-3 divide-y divide-outline-variant/40">
        {specificationList.map((specification) => (
          <div
            className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 py-2.5 font-sans text-body-sm"
            key={specification.label}
          >
            <dt className="text-on-surface-variant">{specification.label}</dt>
            <dd className="font-medium text-on-surface">
              {specification.value}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

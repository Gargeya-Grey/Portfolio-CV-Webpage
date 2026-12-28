/**
 * The portrait: a clean, minimal-jacket linocut on a transparent ground so it sits directly on the
 * poster's linen paper and orange disc, with an evening shade mask that follows the stage light.
 */
export default function Him() {
  return (
    <div className="him" data-vt="face" role="img" aria-label="Linocut portrait of Gargeya Sharma, smiling, in a minimal dark jacket">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/him-clean.webp?v=3" alt="" width={864} height={1152} fetchPriority="high" />
      <span className="him-shade" aria-hidden="true" />
    </div>
  );
}

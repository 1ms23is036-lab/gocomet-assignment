export default function BidList({ bids }) {
  return (
    <>
      <h2>Ranking</h2>
      <ul>
        {bids.map((b) => (
          <li key={b.id}>
            {b.rank} {b.carrier_name} | Total {b.total} (freight {b.freight}, origin{" "}
            {b.origin}, destination {b.destination}) | {b.transit_days} days |
            valid till {b.validity}
          </li>
        ))}
      </ul>
    </>
  );
}
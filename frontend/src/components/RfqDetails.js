import { useEffect, useState } from "react";
import { api } from "../api";
import BidForm from "./BidForm";
import BidList from "./BidList";
import ActivityLog from "./ActivityLog";

export default function RfqDetails({ id, back }) {
  const [rfq, setRfq] = useState(null);
  const load = () => api(`/rfqs/${id}/`).then(setRfq);
  useEffect(() => {
    load();
    const timer = setInterval(load, 3000);
    return () => clearInterval(timer);
  }, [id]);

  if (!rfq) return <p>Loading...</p>;

  return (
    <>
      <button onClick={back}>Back</button>
      <h1>{rfq.name} ({rfq.status})</h1>
      <p>
        Closes: {new Date(rfq.bid_close).toLocaleString()} | X: {rfq.trigger_window} |
        Y: {rfq.extension_minutes} | {rfq.trigger_type}
      </p>
      <BidForm id={id} onBid={load} />
      <BidList bids={rfq.bids} />
      <ActivityLog logs={rfq.logs} />
    </>
  );
}
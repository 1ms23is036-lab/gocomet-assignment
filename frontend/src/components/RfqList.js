import { useEffect, useState } from "react";
import { api } from "../api";
import RfqForm from "./RfqForm";

export default function RfqList({ open }) {
  const [rows, setRows] = useState([]);
  const load = () => api("/rfqs/").then(setRows);
  useEffect(() => { load(); }, []);

  return (
    <>
      <h1>Auctions</h1>
      <RfqForm onCreated={load} />
      <ul>
        {rows.map((r) => (
          <li key={r.id} onClick={() => open(r.id)}>
            {r.reference_id} {r.name} | Lowest: {r.lowest_bid || "-"} | Closes:{" "}
            {new Date(r.bid_close).toLocaleString()} | Forced:{" "}
            {new Date(r.forced_close).toLocaleString()} | {r.status}
          </li>
        ))}
      </ul>
    </>
  );
}
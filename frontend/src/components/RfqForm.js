import { api } from "../api";

const FIELDS = {
  reference_id: "text", name: "text", bid_start: "datetime-local",
  bid_close: "datetime-local", forced_close: "datetime-local",
  pickup_date: "date", trigger_window: "number", extension_minutes: "number",
};

export default function RfqForm({ onCreated }) {
  const create = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    api("/rfqs/", data).then(onCreated).catch((err) => alert(err.message));
  };

  return (
    <form onSubmit={create}>
      {Object.entries(FIELDS).map(([name, type]) => (
        <label key={name}>{name}<input name={name} type={type} required /></label>
      ))}
      <select name="trigger_type">
        <option value="ANY_BID">Any bid</option>
        <option value="RANK_CHANGE">Rank change</option>
        <option value="L1_CHANGE">L1 change</option>
      </select>
      <button>Create RFQ</button>
    </form>
  );
}
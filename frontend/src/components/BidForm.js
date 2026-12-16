import { api } from "../api";

const FIELDS = {
  carrier_name: "text", freight: "number", origin: "number",
  destination: "number", transit_days: "number", validity: "date",
};

export default function BidForm({ id, onBid }) {
  const submit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    api(`/rfqs/${id}/bids/`, data).then(onBid).catch((err) => alert(err.message));
  };

  return (
    <form onSubmit={submit}>
      {Object.entries(FIELDS).map(([name, type]) => (
        <label key={name}>{name}<input name={name} type={type} required /></label>
      ))}
      <button>Submit quote</button>
    </form>
  );
}
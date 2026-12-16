import { useState } from "react";
import RfqList from "./components/RfqList";
import RfqDetails from "./components/RfqDetails";

export default function App() {
  const [id, setId] = useState(null);
  return id
    ? <RfqDetails id={id} back={() => setId(null)} />
    : <RfqList open={setId} />;
}
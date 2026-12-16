export default function ActivityLog({ logs }) {
  return (
    <>
      <h2>Activity log</h2>
      <ul>
        {logs.map((l, i) => <li key={i}>{l.kind}: {l.message}</li>)}
      </ul>
    </>
  );
}
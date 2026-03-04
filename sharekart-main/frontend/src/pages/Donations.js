import { useEffect, useState } from "react";
import { getDonations, addDonation } from "../api";

export default function Donations() {
  const [items, setItems] = useState([]);
  const [item, setItem] = useState({});

  useEffect(() => {
    getDonations().then(setItems);
  }, []);

  const donate = async () => {
    const created = await addDonation(item);
    setItems([...items, created]);
  };

  return (
    <div className="card">
      <h2>📦 Free Donations</h2>

      <input placeholder="Item Name" onChange={e => setItem({ ...item, itemName: e.target.value })} />
      <input placeholder="Description" onChange={e => setItem({ ...item, description: e.target.value })} />
      <button onClick={donate}>Donate</button>

      {items.map(d => (
        <p key={d._id}>📦 {d.itemName} – {d.description}</p>
      ))}
    </div>
  );
}
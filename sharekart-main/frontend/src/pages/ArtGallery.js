import { useEffect, useState } from "react";
import { getArt, addArt } from "../api";

export default function ArtGallery() {
  const [art, setArt] = useState([]);
  const [newArt, setNewArt] = useState({});

  useEffect(() => {
    getArt().then(setArt);
  }, []);

  const submitArt = async () => {
    const created = await addArt(newArt);
    setArt([...art, created]);
  };

  return (
    <div className="card">
      <h2>🎨 Art Gallery</h2>

      <input placeholder="Title" onChange={e => setNewArt({ ...newArt, title: e.target.value })} />
      <input placeholder="Image URL" onChange={e => setNewArt({ ...newArt, imageUrl: e.target.value })} />
      <input placeholder="Price" onChange={e => setNewArt({ ...newArt, price: e.target.value })} />
      <button onClick={submitArt}>Add Art</button>

      {art.map(a => (
        <div key={a._id} className="card">
          <h4>{a.title}</h4>
          <img src={a.imageUrl} width="150" />
          <p>₹{a.price}</p>
        </div>
      ))}
    </div>
  );
}
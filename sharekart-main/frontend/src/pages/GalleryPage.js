import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/gallery.css";

function GalleryPage() {
  const [resources, setResources] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [actionType, setActionType] = useState("share");
  const [userName, setUserName] = useState("");

  const [auctions, setAuctions] = useState([]);
  const [auctionItem, setAuctionItem] = useState("");
  const [auctionPrice, setAuctionPrice] = useState("");
  const [auctionUser, setAuctionUser] = useState("");
  const [auctionImage, setAuctionImage] = useState(null);

  const [finalizedAuction, setFinalizedAuction] = useState(null);
  const backendUrl = "http://localhost:5000";

  useEffect(() => {
    fetchResources();
    fetchAuctions();
  }, []);

  const fetchResources = async () => {
    const res = await axios.get(`${backendUrl}/api/resources`);
    setResources(res.data);
  };

  const fetchAuctions = async () => {
    const res = await axios.get(`${backendUrl}/api/auctions`);
    const formatted = res.data.map(a => ({
      ...a,
      auctionImage: a.imagePath ? `${backendUrl}/${a.imagePath}` : null
    }));
    setAuctions(formatted);
  };

  const handleAddResource = async () => {
    if (!title || !description || !price || !userName) return alert("Fill all fields");
    const res = await axios.post(`${backendUrl}/api/resources`, {
      title, description, price, actionType, userName
    });
    setResources([...resources, res.data]);
    setTitle(""); setDescription(""); setPrice(""); setUserName(""); setActionType("share");
  };

  const handleAddAuction = async () => {
    if (!auctionItem || !auctionPrice || !auctionUser || !auctionImage) return alert("Fill all fields and upload image");
    const formData = new FormData();
    formData.append("auctionItem", auctionItem);
    formData.append("auctionPrice", auctionPrice);
    formData.append("auctionUser", auctionUser);
    formData.append("image", auctionImage);

    const res = await axios.post(`${backendUrl}/api/auctions`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    setAuctions([...auctions, { ...res.data, auctionImage: `${backendUrl}/${res.data.imagePath}` }]);
    setAuctionItem(""); setAuctionPrice(""); setAuctionUser(""); setAuctionImage(null);
  };

  const handleFinalizeAuction = async (id) => {
    const res = await axios.patch(`${backendUrl}/api/auctions/finalize/${id}`);
    const updated = auctions.map(a => a._id === id ? { ...a, finalized: true } : a);
    setAuctions(updated);
    setFinalizedAuction(res.data);
  };

  return (
    <div className="container">
      {/* Resource Hub */}
      <div className="card hub">
        <h2>Community Resource Hub</h2>
        <h3>Add Resource</h3>
        <input placeholder="Your Name" value={userName} onChange={e => setUserName(e.target.value)} />
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
        <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
        <select value={actionType} onChange={e => setActionType(e.target.value)}>
          <option value="share">Share</option>
          <option value="rent">Rent</option>
        </select>
        <button onClick={handleAddResource}>Add Resource</button>

        <ul>
          {resources.map((r, idx) => (
            <li key={idx}>
              <strong>{r.title}</strong> - {r.description} | ${r.price} | {r.actionType}ed by {r.userName}
            </li>
          ))}
        </ul>
      </div>

      {/* Art Gallery Auction */}
      <div className="card gallery">
        <h2>Art Gallery Auction</h2>
        <h3>Create Auction</h3>
        <input placeholder="Your Name" value={auctionUser} onChange={e => setAuctionUser(e.target.value)} />
        <input placeholder="Art Name" value={auctionItem} onChange={e => setAuctionItem(e.target.value)} />
        <input type="number" placeholder="Starting Price ($)" value={auctionPrice} onChange={e => setAuctionPrice(e.target.value)} />
        <input type="file" accept="image/*" onChange={e => setAuctionImage(e.target.files[0])} />
        <button onClick={handleAddAuction}>Add to Auction</button>

        <ul>
          {auctions.map(a => (
            <li key={a._id}>
              <strong>{a.auctionItem}</strong> - ${a.auctionPrice} | Added by: {a.auctionUser} 
              {a.finalized ? <span style={{ color: "green" }}> ✅ Finalized</span> :
              <button onClick={() => handleFinalizeAuction(a._id)}>Finalize</button>}
              {a.auctionImage && <div><img src={a.auctionImage} alt={a.auctionItem} style={{ width: "200px" }} /></div>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default GalleryPage;
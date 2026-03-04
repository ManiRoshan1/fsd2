import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>🎉 Welcome to ShareSphere</h1>
      <button onClick={logout}>Logout</button>

      <hr />

      {/* ART GALLERY */}
      <section>
        <h2>🎨 Art Gallery</h2>
        <input placeholder="Title" />
        <input placeholder="Image URL" />
        <input placeholder="Price" />
        <button>Add Art</button>
      </section>

      <hr />

      {/* FREE DONATIONS */}
      <section>
        <h2>📦 Free Donations</h2>
        <input placeholder="Item Name" />
        <input placeholder="Description" />
        <button>Donate</button>
      </section>

      <hr />

      {/* SHARE OBJECTS PLATFORM */}
      <section>
        <h2>🔁 Share Objects Platform</h2>
        <p>Share items you don’t use anymore with others.</p>

        <input placeholder="Object Name" />
        <input placeholder="Condition" />
        <input placeholder="Location" />
        <button>Share Object</button>
      </section>
    </div>
  );
}

export default Dashboard;
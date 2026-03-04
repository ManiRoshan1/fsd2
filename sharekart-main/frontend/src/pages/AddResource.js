import { useState } from "react";

function AddResource() {
  const [title, setTitle] = useState("");

  const addResource = async () => {
    await fetch("http://localhost:5000/api/resources/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        category: "Book",
        description: "Shared resource",
        owner: "Community User"
      })
    });
    alert("Resource Added");
  };

  return (
    <div>
      <input placeholder="Resource Name" onChange={e => setTitle(e.target.value)} />
      <button onClick={addResource}>Add Resource</button>
    </div>
  );
}

export default AddResource;

import { useEffect, useState } from "react";

function ResourceList() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/resources")
      .then(res => res.json())
      .then(data => setResources(data));
  }, []);

  return (
    <div>
      <h2>Shared Resources</h2>
      {resources.map((r, i) => (
        <p key={i}>{r.title}</p>
      ))}
    </div>
  );
}

export default ResourceList;


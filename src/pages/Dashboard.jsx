import React, { useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";

function Dashboard() {
  const [image, setImage] = useState(null);

  return (
    <div className="dashboard-container">

      <h1>Diagram Dashboard</h1>

      <div className="upload-box">
        <UploadBox setImage={setImage} />
      </div>

      <div className="layout">

        <div className="card">
          <DiagramViewer image={image} />
        </div>

        <div className="card">
          <ComponentList />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
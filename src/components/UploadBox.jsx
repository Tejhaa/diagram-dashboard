import React, { useState } from "react";

function UploadBox({ setImage }) {
  const [fileName, setFileName] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      setImage({
        file,
        url: URL.createObjectURL(file)
      });
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input type="file" accept="image/*" onChange={handleUpload} />

      {fileName && (
        <p style={{ marginTop: "10px" }}>
          Uploaded: <b>{fileName}</b>
        </p>
      )}
    </div>
  );
}

export default UploadBox;
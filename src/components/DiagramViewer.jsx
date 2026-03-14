import React, { useState } from "react";

function DiagramViewer({ image }) {

    const [zoom, setZoom] = useState(1);

    return (
        <div>

            {/* Zoom Controls */}
            <div className="zoom-buttons">
                <button onClick={() => setZoom(Math.min(zoom + 0.2, 3))}>Zoom In</button>
                <button onClick={() => setZoom(Math.max(zoom - 0.2, 0.5))}>Zoom Out</button>
                <button onClick={() => setZoom(1)}>Reset</button>
            </div>

            {/* Image Container */}
            <div
                style={{
                    border: "1px solid #ccc",
                    height: "500px",
                    overflow: "auto",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                {image && (
                    <img
                        src={image.url}
                        alt="diagram"
                        style={{
                            transform: `scale(${zoom})`,
                            transformOrigin: "center",
                            maxWidth: "100%",
                        }}
                    />
                )}
            </div>

        </div>
    );
}

export default DiagramViewer;
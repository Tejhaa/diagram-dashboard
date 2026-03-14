import React, { useState } from "react";

const components = [
  { id: 1, name: "Resistor" },
  { id: 2, name: "Capacitor" },
  { id: 3, name: "Diode" },
  { id: 4, name: "Transistor" }
];

function ComponentList() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h3>Components</h3>

      {components.map((item) => (
        <div
        key={item.id}
        onClick={() => setSelected(item.id)}
        className={`component-item ${selected === item.id ? "component-selected" : ""}`}
      >
        {item.name}
      </div>
      ))}
    </div>
  );
}

export default ComponentList;
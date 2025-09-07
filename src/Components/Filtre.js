import React, { useState } from 'react';

function Filtre({ options = [], onChange }) {
  const [selected, setSelected] = useState('');

  const handleChange = (e) => {
    setSelected(e.target.value);
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <select value={selected} onChange={handleChange}>
      <option value="">-- Choisir une option --</option>
      {options.map((option, idx) => (
        <option key={idx} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

export default Filtre;
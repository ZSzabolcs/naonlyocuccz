import React, { useState } from 'react';

const ComponentSelector = ({ name, options, selectedOption, onSelect }) => {
  return (
    <div>
      <h3>{name}</h3>
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => onSelect(option)}
          style={{ 
            backgroundColor: selectedOption?.name === option.name ? 'lightgreen' : 'lightgrey',
            margin: '5px',
            padding: '10px',
            border: 'none',
            borderRadius: '5px',
          }}
        >
          {option.name} - {option.price} HUF
        </button>
      ))}
    </div>
  );
};

export const App = () => {
  const [processor, setProcessor] = useState(null);
  const [memory, setMemory] = useState(null);

  const processors = [
    { name: 'Intel i5', price: 50000 },
    { name: 'Intel i7', price: 75000 },
  ];
 
  const memories = [
    { name: '8GB RAM', price: 12000 },
    { name: '16GB RAM', price: 25000 },
  ];

  const motherboards = [
    { name: 'ASUS ROG Strix Z790-E Gaming WIFI', price: 150000 },
    { name: 'MSI MAG B650 Tomahawk WIFI', price: 75000 },
    { name: 'Gigabyte B760M DS3H AX', price: 40000 },
    { name: 'ASRock X670E Taichi', price: 190000 },
  ];

  const psus = [
      { name: 'Seasonic Focus GX 850W', price: 55000 },
      { name: 'Corsair RM1000x', price: 75000 },
      { name: 'be quiet! Pure Power 12 M 750W', price: 45000 },
      { name: 'Cooler Master MWE Bronze V2 650W', price: 25000 },
  ];

  const ssds = [
      { name: 'Samsung 990 Pro 2TB', price: 65000 },
      { name: 'Crucial P5 Plus 1TB', price: 30000 },
      { name: 'Kingston NV2 500GB', price: 15000 },
      { name: 'Western Digital Blue SA510 1TB', price: 20000 },
  ];

  const gpus = [
      { name: 'NVIDIA GeForce RTX 4070 Ti SUPER', price: 350000 },
      { name: 'AMD Radeon RX 7900 XT', price: 300000 },
      { name: 'NVIDIA GeForce RTX 4090', price: 700000 },
      { name: 'NVIDIA GeForce RTX 4060', price: 120000 },
      { name: 'Intel Arc A770', price: 100000 },
  ];

  const totalPrice = (processor?.price || 0) + (memory?.price || 0);

  return (
    <div>
      <h2>Számítógép összeszerelő app</h2>
      <ComponentSelector
        name="Processzor"
        options={processors}
        selectedOption={processor}
        onSelect={setProcessor}
      />
      <ComponentSelector
        name="Memória"
        options={memories}
        selectedOption={memory}
        onSelect={setMemory}
      />
      <ComponentSelector
        name="Alaplap"
        options={processors}
        selectedOption={processor}
        onSelect={setProcessor}
      />
      <ComponentSelector
        name="Táp"
        options={processors}
        selectedOption={processor}
        onSelect={setProcessor}
      />
      <ComponentSelector
        name="SSD"
        options={processors}
        selectedOption={processor}
        onSelect={setProcessor}
      />
      <ComponentSelector
        name="GPU"
        options={processors}
        selectedOption={processor}
        onSelect={setProcessor}
      />
      <h3>Teljes ár: {totalPrice} HUF</h3>
    </div>
  );
};

export default App;
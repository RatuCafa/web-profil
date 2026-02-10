import React, { useState, useEffect } from "react";
import Select from "react-select";

function App() {
  const [data, setData] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);

  const getBuah = async () => {
    const buah = await fetch("https://pokeapi.co/api/v2/berry/");
    const value = await buah.json();
    const result = value.results.map((data) => {
      return {
        label: data.name,
        value: data.name,
      };
    });
    setData(result);
  };

  useEffect(() => {
    getBuah();
  }, []);

  console.log(data);

  const handleChange = (option) => {
    setSelectedOption(option);
  };
  

  return (
    <div>
      <div>
      <Select
      options={data.sort((a, b) => a.value.localeCompare(b.value))}
      value={selectedOption}
      onChange={handleChange}
    />

      </div>
      {selectedOption && (
      <p> result options : {selectedOption.label}</p>
      )}
    </div>
  );
}

export default App;
import { useState } from "react";
import "./App.css";

export default function App() {
  const [hobbies, setHobbies] = useState([]);
  const [valid, setValid] = useState(false);

  function handleChange(event) {
    let newHobbies;
    if (hobbies.includes(event.target.value)) {
      newHobbies = hobbies.filter(hobby => hobby !== event.target.value);
    } else {
      newHobbies = [...hobbies, event.target.value];
    }

    setHobbies(newHobbies);
    if (newHobbies.length > 2) {
      setValid(true);
    } else {
      setValid(false);
    }
  }


  return (
    <div>
      <h3>Hangi konulara ilgilisin?</h3>
      <form>
        <label>
          <input
            type="checkbox"
            name="hobby"
            value="Spor"
            onChange={handleChange}
          />
          <span>Spor</span>
        </label>
        <label>
          <input
            type="checkbox"
            name="hobby"
            value="Edebiyat"
            onChange={handleChange}
          />
          <span>Edebiyat</span>
        </label>
        <label>
          <input

            type="checkbox"
            name="hobby"
            value="Oyun"
            onChange={handleChange}
          />
          <span>Oyun</span>
        </label>
        <button disabled={valid}>Gönder</button>
      </form>
      {valid && (<p className="hata">En çok 2 hobi seçebilirsiniz</p>)}
    </div>
  );
};
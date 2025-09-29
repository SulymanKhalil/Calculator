import './index.css';
import Display from "./Components/Display";
import Button from './Components/Buttons';
import { useState } from 'react';

function App() {
  const [value, setValue] = useState("0")

  const handleClick = (btn) => {
    if (btn === "C") {
      setValue("0")
    } else if (btn === "=") {
      try {
        // eslint-disable-next-line no-eval
        setValue(eval(value).toString())
      } catch {
        setValue("Syntax Error")
      }
    } else if (value === "Syntax Error") {
      setValue(btn)
    }
    else if (value === "0") {
      setValue(btn)
    } else {
      setValue(value + btn)
    }
  }

  return (
    <div className="App">
      <Display value={value} />
      <Button handleClick={handleClick} />
    </div>
  );
}

export default App;
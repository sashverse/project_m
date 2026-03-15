import { useState, useMemo } from "react";

const Example = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

//   creating useRef

  const double = useMemo(() => {
    console.log("Calculating...");
    return count * 2;
  }, [count]);

//   const double = () => {
//     console.log("Calculating...");
//     return count * 2;
//   };

  return (
    <div>
      <h2>Double: {double}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <input
        placeholder="Typing should not run calculation"
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
};

export default Example;
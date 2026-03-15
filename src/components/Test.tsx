// import React from "react"

// const Test = (props:any) => {
//     console.log("rendering test component")
//   return (
//     <div>
//       <h1>welcome</h1>
//     </div>
//   )
// }

// export default React.memo(Test)
// // export default Test

import { useRef } from "react";

const Example = () => {

  const inputRef = useRef<HTMLInputElement>(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div>

      <input ref={inputRef} placeholder="Click button to focus" />

      <button onClick={focusInput}>
        Focus Input
      </button>

    </div>
  );
};

export default Example;

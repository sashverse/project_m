import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../redux/userSlice";

const Example = () => {
  const [count, setCount] = useState(0);

  const user = useSelector((state: any) => state.user); // ✅ fixed
  const dispatch = useDispatch(); // ✅ no need for any

  const double = useMemo(() => {
    console.log("Calculating...");
    return count * 2;
  }, [count]);

  const updateRedux = () => {
    dispatch(clearUser());
  };

  return (
    <div>
      <h2>Double: {double}</h2>   

      <h3>Name: {user?.name}</h3>
      <h3>Email: {user?.email}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={updateRedux}>
        Clear User
      </button>

      <input
        placeholder="Typing should not run calculation"
      />
    </div>
  );
};

export default Example;
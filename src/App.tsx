import Example from "./components/Counter";
import AppRoutes from "./routes/AppRoutes";
import { useSelector } from "react-redux";

const App = () => {
  const user = useSelector((state: any) => state.employee);
      console.log("user", user)

  return (
    // <AppRoutes/>
    <Example/>
    
  )
};

export default App;
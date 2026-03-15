import { useState } from "react";
import CssModal from "./components/CssModal";
import AppRoutes from "./routes/AppRoutes";
import UserCard from "./components/UserCard";

const App = () => {
  const [show, setShow] = useState(false);
  const handleModal = () => {
    setShow(true);
  };

  const [data, setData] = useState([{name:"santhosh", age:23}, {name:"santhosh1", age:24}, {name:"santhosh2", age:25}]);

  return (
    <AppRoutes/>
    // <div className="text-center my-6">
    //  <button className="text-blue-700 border py-4 px-6 cursor-pointer" onClick={handleModal}>Open A Modal</button>
    // <CssModal show={show} setShow={setShow}/>


    // <h1>Learning about reusable componenets</h1>

    //   {data.map((item:any)=>{
    //     return <>
    //     <UserCard item={item}/>
    //     </>
    //   })}

    // </div>
  )
};

export default App;
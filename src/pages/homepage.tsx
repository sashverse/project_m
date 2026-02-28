import { createContext, useState } from "react";
import Navbar from "../components/Navbar";
import Register from "../components/Register";
import Login from "../components/Login";
import Footer from "../components/Footer";

type contextType = {
  name: string,
  age: number
}
export const MyContext = createContext<contextType | undefined>(undefined);

const Homepage = () => {
  const [show, setShow] = useState<boolean>(false);

  return (
    <div>

       <MyContext.Provider value={{name:"santhosh", age: 24}}>
         <Navbar/>
        {show ? <Register show={show} setShow={setShow}/> : <Login show={show} setShow={setShow}/>}
        <Footer/>
       </MyContext.Provider>
      
    </div>
  )
}

export default Homepage

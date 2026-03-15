import { createContext, useCallback, useMemo, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Register from "../components/Register";
import Login from "../components/Login";
import Footer from "../components/Footer";
import Test from "../components/Test";
import Counter from "../components/Counter";
import ClassComp from "../components/ClassComp";

type contextType = {
  name: string,
  age: number
}
export const MyContext = createContext<contextType | undefined>(undefined);

const Homepage = () => {
  const [show, setShow] = useState<boolean>(false);
  const [input, setInput] = useState("");

  // const handleInput = useCallback((e:any)=>{
  //   setInput(e.target.value)
  // }, []);
  // const handleInput = (e:any)=>{
  //   setInput(e.target.value)
  // };

  const handleInput = useCallback((e:any)=>{
    setInput(e.target.value)
  }, []);

  const double = useMemo(()=>{
    // heavy caluclation
  }, []);

const inputRef = useRef(null);


  return (
    <div>

       <MyContext.Provider value={{name:"santhosh", age: 24}}>
        {/* <Counter/> */}
        {/* <Test/> */}
        <ClassComp/>
         {/* <Navbar/>
                 <input onChange={handleInput} className="border m-10" type="text" placeholder="type something..."/>
         <Test/>
        {show ? <Register show={show} setShow={setShow}/> : <Login show={show} setShow={setShow}/>}
        <Footer/> */}
       </MyContext.Provider>
      
    </div>
  )
}

export default Homepage

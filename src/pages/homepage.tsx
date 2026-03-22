import axios from "axios";


const Homepage = () => {
  const apiUrl =  import.meta.env.VITE_API_URL;
  const handleClick=async()=>{
    await axios.get(apiUrl);
  }
  return (
    <div>
      <h1>Welcometohomepage hi{apiUrl}</h1>
      <button onClick={handleClick}>click</button>
    </div>
  )
}

export default Homepage

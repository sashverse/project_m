// import axios from "axios";

export const register = async (fullName:string, email:string, password:string) => {
    try{
    //   const resposne = await axios.post('https://localhost:4000/api/register', {fullName, email, password});
    // storing in local storge
    localStorage.setItem('full_name', fullName);
    localStorage.setItem('email', email);
    localStorage.setItem('password', password);

    }catch(error:any){
      console.log("erroe______", error)
    }
};

export const login = async (email:string, password:string) => {
    try{
        const localStorageEmail = localStorage.getItem('email');
        const localStoragePassword = localStorage.getItem('password');
        if(localStorageEmail == email && localStoragePassword == password){
            return true
        } else {
            return false;
        }

    }catch(error:any){
      console.log("erroe______", error)
    }
};




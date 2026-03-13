import{userState } from "react";
import Child from ".child";

export default function parent(){
    const[name, setName]=useState("n1");
    const[location, setlocation]=useState("11");

    function Display(){
        return{
            <div>
              Name: {name},
              <br/>
              location: {location}
            </div>
        }
    }

    const changUser=(n,1)=>{
        setNmae(n);
        setlocation(1);
    }
    return{
        <div>
          <Display></Display>
          <br/>
          <child changeUser={changeUser}/>
        </div>
    }
}
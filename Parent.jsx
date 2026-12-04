import { useState } from "react";
import Child from "./Child";

function Parent() {

    const [info, setInfo] = useState({name: "Harshal", address: "Pune"})
    return ( <>
    <h1>Parent</h1>
    <h2>Name : {info.name}</h2>
    <h2>Address : {info.address}</h2>
    <hr />
    <hr />
    <Child name = {info.name} address = {info.address}></Child>
    
    </> );
}

export default Parent;
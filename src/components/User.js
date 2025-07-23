import { useState } from "react";
const User=({name})=>{
    const [count]=useState(0);
    return (
        <div className="user-class">
            <h1>Count:{count}</h1>
            <h2>{name}</h2>
            <h3>Location:Vijayawada</h3>
            <h4>contact:mounika@gmail.com</h4>
        </div>
    );
};
export default User;
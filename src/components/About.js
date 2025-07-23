import User from "./User";
import UserClass from "./UserClass";
const About=()=>
{
    return (
        <div>
        <h1>AboutUs</h1>
        <h2>This is React </h2>
        <User name={"Mounika"}/>
        <UserClass name={"Mounika (class)"} Location={"Vijayawada"}/>
        </div>
    );
};

export default About;
import React from "react";
class UserClass extends React.Component{
    constructor(props){
        super(props);
        console.log(props);
        this.state={
            count:0,
        };
    }
    render(){
         const {name,Location}= this.props;
        return (
           <div className="user-class">
                <h1>Count:{this.state.count}</h1>
                <button onClick={()=>{
                    this.setState({
                        count:this.state.count+1
                    });
                }}>count</button>
                <h2>{name}</h2>
                <h3>{Location}</h3>
                <h4>contact:mounika@gmail.com</h4>
            </div>
        )
    }
}
export default UserClass;
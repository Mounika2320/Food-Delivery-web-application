import  {useState}  from "react";
import ItemList from "./ItemList";
const RestaurantCategory=({data})=>{
    const [showItems,setshowItems]=useState(false);
    const handleClick=()=>{
        setshowItems(!showItems);
       };
    console.log(data);
    return (<div>
        {}
      <div className="w-6/12 p-4 mx-auto my-4 shadow-lg my-15 bg-gray-50">
      <div className="flex justify-between cursor-pointer" onClick={handleClick}>
            <span className="text-lg font-bold">{data.title} ({data.itemCards.length})</span>
            <span>⬇️</span>
     </div>
           { showItems && <ItemList items={data.itemCards}/>}
        </div>
        
        {}
       
    </div>);
};
export default RestaurantCategory;
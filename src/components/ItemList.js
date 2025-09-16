import { CDN_URL } from "../utils/constants";
const ItemList=({items})=>{
    console.log(items)
    return (<div> 
        {items.map((item)=>(
            <div key={item.card.info.id} className="flex justify-between p-4 m-4 text-left border-b-2 border-gray-300">
            
            <div className="w-9/12">
            <div className="py-2">
                <span>{item.card.info.name}</span>
                <span>-₹{item.card.info.price?
                item.card.info.price/100
                :item.card.info.defaultPrice/100}</span>
            </div>
            <p className="text-xs">{item.card.info.description}</p>
            </div>

            <div className="w-3/12">
            <div className="absolute">
            <button className="p-1 mx-10 text-white bg-black rounded-lg shadow-lg">Add +</button>
            </div>
             <img src={CDN_URL+item.card.info.imageId} />
            </div>
            </div>
        ))}
    </div>
  ); 
};

export default ItemList;
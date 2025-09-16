import { CDN_URL } from "../utils/constants";
const RestaurantCard=(props)=>{
 const {resData}=props;
 const {cloudinaryImageId,
        name,
        avgRating,
        cuisines,
        costForTwo,
    }=resData?.info;
    const {deliveryTime}=resData?.info.sla
    return (
        <div className="p-4 m-4 rounded-lg bg-gray-50 w-52 hover:bg-gray-100">
        <img className="rounded-lg"
        alt="logo" src={CDN_URL + resData.info.cloudinaryImageId} 
        />
        <h3 className="py-4 text-lg font-bold">{name}</h3>
        <h4>{cuisines.join(", ")}</h4>
        <h4>{avgRating}stars</h4>
        <h4>{costForTwo}</h4>
        <h4>{deliveryTime}minutes</h4>
    </div>
    );
};
export default RestaurantCard;
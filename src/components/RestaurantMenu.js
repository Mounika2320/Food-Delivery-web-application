import Shimmer from "./shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";
const RestaurantMenu=()=>{
    const {resId}=useParams();
    const resInfo=useRestaurantMenu(resId);
    if (resInfo===null) return <Shimmer/>;
    const {name, cuisines, costForTwoMessage}=resInfo?.cards[2]?.card?.card?.info;
    //const {itemCards}=resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card;
    const regularCards = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;

    if (!regularCards) {
        return <div>No menu available</div>;
    }

    const itemCard = regularCards[1]?.card?.card?.itemCards || [];
    //console.log(itemCards);
    const categories=resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(c=>c.card?.["card"]?.["@type"]
        ==="type.googleapis.com/swiggy.presentation.food.v2.ItemCategory");
    //console.log(categories);
    return(
        <div className="p-4 m-4 text-center">
            <h1 className="my-8 text-2xl font-bold">{name}</h1>
            <p className="text-lg font-bold">{cuisines.join(", ")}-{costForTwoMessage}</p>
            {categories?.map((category) => (
                <RestaurantCategory key={category?.card?.card.title} 
                data={category?.card?.card} 
                />
            ))}
            
        </div>
    )
}
export default RestaurantMenu;
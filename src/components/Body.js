import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import {useState ,useEffect} from "react";
import Shimmer from "./shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
const Body=()=>{
    const [ListOfRestaurants, setListOfRestaurant]=useState([]);
    const[filteredRestaurant,setfilteredRestaurant]=useState([]);
    const [SearchText,setSearchText]=useState("");
    const OnlineStatus=useOnlineStatus();
    console.log("Body Rendered");
    useEffect(()=>{
        fetchData();
    },[])
    const fetchData=async()=>{
        const data=await fetch(
           " https://www.swiggy.com/dapi/restaurants/list/v5?lat=16.5061743&lng=80.6480153&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        );
        const json=await data.json();
        console.log(json);
        setListOfRestaurant(json?.data?.cards[1]?.card?.card?.gridElements.infoWithStyle.restaurants);
        setfilteredRestaurant(json?.data?.cards[1]?.card?.card?.gridElements.infoWithStyle.restaurants);
    };
    
    if (OnlineStatus === false)
        return(
            <h1>Looks like You're Offline!!! Please check your Internet Connection</h1>
        );
    if (ListOfRestaurants.length===0){
        return <Shimmer/>;
    }

    return (
        <div className="body">
            <div className="filter">
                <div className="search">
                    <input type="text" className="search-box" value={SearchText}
                    onChange={(e)=>{
                        setSearchText(e.target.value);
                    }}/>
                    <button onClick={()=>{
                        console.log("Search text");
                        const filteredRestaurant=ListOfRestaurants.filter((res)=>
                            res.info.name.toLowerCase().includes(SearchText.toLocaleLowerCase())
                    );
                    setfilteredRestaurant(filteredRestaurant);

                    }}>Search</button>
                </div>
                <button className="filter-btn" onClick={()=>{
                    const filteredList=ListOfRestaurants.filter(
                        (res) => res.info.avgRating>4
                    );
                    setListOfRestaurant(filteredList);
                    
                }}
            
                    >
                    Top Rated Restaurants</button>
            </div>
            <div className="Res-container">
                {
                    filteredRestaurant.map((restaurant) => (
                    <Link key={restaurant.info.id} 
                    to={"/restaurants/"+restaurant.info.id}>
                    <RestaurantCard key={restaurant.info.id} resData={restaurant}/></Link>
                ))
                }
            </div>
            
        </div>
    );
};

export default Body; 
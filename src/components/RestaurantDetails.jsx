// import React,{ useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'
// import axios from 'axios'

// function RestaurantDetails() {
//     const [restDetail,setRestDetail]= useState([])

//     useEffect(()=>{
//         const API='https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=27.49870&lng=77.66690&restaurantId=1005073&catalog_qa=undefined&submitAction=ENTER'
//         async function calling(){
//             let resp = await axios.get(API)
//             // console.log(resp.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants , "resp");
//             setRestDetail(resp.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
//         }
//         calling()

//     },[])
    

//     let {id}=useParams();
//     // console.log(id);
//     return(
//         <div className='flex flex-wrap w-10/12 m-auto'>
//            {
//             restDetail.map((restaurant)=>{
//               return(
//                 <RestaurantCard restaurant={restaurant} />
//               )
//             })
//            } 
//         </div>
//     )
// }

// export default RestaurantDetails 
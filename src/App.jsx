import { useState, useEffect } from "react";
import Login from "./Login";
import Home from "./Home";
import "./App.css";

function App() {

  const [user, setUser] = useState(null);

useEffect(() => {
  const savedUser = localStorage.getItem("user");
  if (savedUser) {
    setUser(savedUser);   
  }
}, []);

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <>
      {user ? (
        <Home user={user} onLogout={handleLogout}/>
      ) : (
        <Login onLogin={handleLogin}/>
      )}
    </>
  );
}

export default App;















// import { useEffect, useState } from 'react'
// import './App.css'

// function App() {

//   const [user, setUser] = useState(localStorage.getItem("user"))
//   const [username, setUsername] = useState("")
//   const [password, setPassword] = useState("")

//   const [foods, setFoods] = useState([])
//   const [search, setSearch] = useState("")
//   const [newFood,setNewFood]=useState({
//     name:"",
//     price:"",
//     category:"",
//     imageurl:""
//   });

//   const fetchAllFoods = () => {
//     fetch("http://localhost:8080/foods")
//     .then(res=>res.json())
//     .then(data=>setFoods(data));
//   }

//   useEffect(()=>{
//     if(user){
//       fetchAllFoods();
//     }
//   },[user]);

//   const handleChange=(e)=>{
//     setNewFood({...newFood,[e.target.name]:e.target.value});
//   };

//   const addFood=()=>{
//     fetch("http://localhost:8080/foods",{
//       method:"post",
//       headers:{"Content-Type":"application/json"},
//       body:JSON.stringify(newFood)
//     })
//     .then(res=>res.json())
//     .then(data=>{
//       setFoods([...foods,data]);
//       setNewFood({
//         name:"",
//         price:"",
//         category:"",
//         imageurl:""
//       });
//     });
//   };

//   const deleteFood = (id) => {
//     fetch(`http://localhost:8080/foods/${id}`, {
//       method: "DELETE"
//     }).then(() => {
//       setFoods(foods.filter(food => food.id !== id));
//     });
//   };

//   const placeOrder = (foodName) => {
//     alert(foodName + " Order Successful 🎉🍔");
//   };

//   const handleLogin = () => {
//     if(username && password){
//       localStorage.setItem("user", username);
//       setUser(username);
//     } else {
//       alert("Enter credentials");
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   // 🔐 If not logged in show login page
//   if(!user){
//     return (
//       <div className="login-container">
//         <div className="login-box">
//           <h2>SnackSpot Login</h2>
//           <input 
//             type="text"
//             placeholder="Username"
//             onChange={(e)=>setUsername(e.target.value)}
//           />
//           <input 
//             type="password"
//             placeholder="Password"
//             onChange={(e)=>setPassword(e.target.value)}
//           />
//           <button onClick={handleLogin}>Login</button>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className='container'>

//       <div className="navbar">
//         <h1 className="logo">🍔 SnackSpot</h1>
//         <div>
//           <span>Welcome {user}</span>
//           <button onClick={handleLogout}>Logout</button>
//         </div>
//       </div>

//       {/* 🔥 Only bava can see Add Form */}
//       {user === "bava" && (
//         <>
//           <h2>Add To SnackSpot</h2>
//           <div className="form">
//             <input name="name"
//               placeholder='Food name'
//               value={newFood.name}
//               onChange={handleChange}/>

//             <input name="price"
//               placeholder='price'
//               value={newFood.price}
//               onChange={handleChange}/>

//             <input name="category"
//               placeholder='Category'
//               value={newFood.category}
//               onChange={handleChange}/>

//             <input name="imageurl"
//               placeholder='Image URL'
//               value={newFood.imageurl}
//               onChange={handleChange}/>

//             <button onClick={addFood}>Add Food</button>
//           </div>
//         </>
//       )}

//       <div className="searchBox">
//         <input 
//           type="text"
//           placeholder="Search food..."
//           value={search}
//           onChange={(e)=>{
//             const value = e.target.value;
//             setSearch(value);

//             if(value.trim() === ""){
//               fetchAllFoods();   
//             } else {
//               fetch(`http://localhost:8080/foods/search?name=${value}`)
//                 .then(res => res.json())
//                 .then(data => setFoods(data));
//             }
//           }}
//         />
//       </div>

//       <div className='grid'>
//         {foods.map(food =>(
//           <div className='card' key={food.id}>
//             <img src={food.imageurl} alt={food.name}/>
//             <h3>{food.name}</h3>
//             <p>₹{food.price}</p>
//             <span>{food.category}</span>

//             <div className='buttons'>
//               <button 
//                 className='order'
//                 onClick={() => placeOrder(food.name)}
//               >
//                 Order
//               </button>

//               {/* 🔥 Only bava can delete */}
//               {user === "bava" && (
//                 <button 
//                   className='delete' 
//                   onClick={()=>deleteFood(food.id)}
//                 >
//                   Delete              
//                 </button>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>

//     </div>
//   );
// }

// export default App

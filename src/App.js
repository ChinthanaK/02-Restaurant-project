import Header from "./components/Layout/Header";
import AvaliableMeals from "./components/Meals/AvaliableMeals";
import MealsSummary from "./components/Meals/MealsSummary";
import Cart from "./components/Cart/Cart";
import { useState } from "react";


function App() {
  const items = [
    {id:1, itemName:"sushi",description:"finext fish and veggies", price:22.99},
    {id:2, itemName:"Schnitzel", description:"A german specialtty!", price:16.50},
    {id:3, itemName:"Barbecue Burger", description:"American, raw, meaty", price:12.99},
    {id:4, itemName:"Green Bowl", description:"Healthy... and green...", price:19.99}
  ]
  const [show, setShow] = useState(false);
  const showCartHandler = () =>{
    setShow(true);
  }
  const hideCartHandler = () =>{
    setShow(false);
  }
  return (
    <>
      <Header onShowCart = {showCartHandler}/>
      <MealsSummary />
      <AvaliableMeals meals={items} />
      {show && <Cart onClose={hideCartHandler}/>}
   </>
  );
}

export default App;

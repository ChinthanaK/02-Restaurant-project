import  { useContext } from 'react';
import classes from "./MealsItem.module.css";
import Button from '../UI/Button';
import CartContext from '../../store/CartContext';


const MealsItem = (props) => {
    const cartCtx = useContext(CartContext);
   const addToCartHandler = (event) =>{
      event.preventDefault();
      cartCtx.addItems({id:props.id,
      name:props.itemName,
      price:props.price,
      amount:1})
      
      
   }
  return (
    <li className={classes.meal}>
       <div>
         <h4>{props.itemName}</h4>
        <p>{props.description}</p>
        <span>${props.price.toFixed(2)}</span>
       </div>
       <form>
        <label htmlFor="amount">Amount</label>
        <input type="number" name="amount" id="amount" defaultValue={1} />
        <Button type="button" onClick={addToCartHandler}>+Add</Button>
       </form>

    </li>
  )
}

export default MealsItem

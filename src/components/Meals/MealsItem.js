import React from 'react';
import classes from "./MealsItem.module.css";
import Button from '../UI/Button';

const MealsItem = ({ itemName, description, price }) => {
   
  return (
    <li className={classes.meal}>
       <div>
         <h4>{itemName}</h4>
        <p>{description}</p>
        <span>${price.toFixed(2)}</span>
       </div>
       <form action="">
        <label htmlFor="amount">Amount</label>
        <input type="number" name="amount" id="amount" defaultValue={1} />
        <Button>+Add</Button>
       </form>

    </li>
  )
}

export default MealsItem

import React from 'react';
import classes from "./MealsItem.module.css";

const MealsItem = ({ itemName, description, price }) => {
   
  return (
    <li className={classes.meal}>
       <div>
         <h4>{itemName}</h4>
        <p>{description}</p>
        <span>${price.toFixed(2)}</span>
       </div>

    </li>
  )
}

export default MealsItem

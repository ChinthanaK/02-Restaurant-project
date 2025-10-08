import React from 'react'
import MealsItem from './MealsItem';
import classes from "./AvaliableMeals.module.css";
import Card from '../UI/Card';

const AvaliableMeals = (props) => {
  return (
   <Card className = {classes.meals}>
     <ul>
        {props.meals.map((item) =>{
            return <MealsItem key={item.id} index={item.id} itemName={item.itemName} description={item.description} price={item.price}/>
        })}
    </ul>
   </Card>
  )
}

export default AvaliableMeals

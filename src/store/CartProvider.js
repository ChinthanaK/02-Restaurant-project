import React, { useState } from 'react'
import CartContext from './CartContext';

const CartProvider = (props) => {
    const [cartItems, setCartItems] = useState([]);
    const [totalAmount, setTotalAmount] = useState(0);
    const addItems = (item) =>{
        setCartItems((prevItems) =>{
            const existingItemIndex = prevItems.findIndex((i) => i.id === item.id);
            const existingItem = prevItems[existingItemIndex];
            let updateItems;
            if(existingItem){
                const updateItem = {
                    ...existingItem,
                    amount:existingItem.amount + item.amount
                }
                updateItems = [...prevItems]
                updateItems[existingItemIndex] = updateItem;
            }else{
                updateItems = prevItems.concat(item);
            }
            setTotalAmount((prevTotal) => prevTotal + item.price * item.amount);
            return updateItems;
        })

    }
    const removeItems = (id) =>{
        setCartItems((prevItems) =>{
             const existingItemIndex = prevItems.findIndex((i) => i.id === id);
            const existingItem = prevItems[existingItemIndex];
            let updateItems;
            if(!existingItem)
                { return prevItems}

            if(existingItem.amount === 1 ){
                updateItems= prevItems.filter((i) => i.id !== id);
            }else{
                const updateItem = {
                    ...existingItem,
                    amount : existingItem.amount -1

                }
                updateItems = [...prevItems]
                updateItems[existingItemIndex] = updateItem; 
            }
            setTotalAmount((prevTotal) => prevTotal - existingItem.price);
            return updateItems;
               
        })
    }
    const cartValue = {
        cartItems,
        totalAmount,
        addItems:addItems,
        removeItems:removeItems
    }
  return (
    <CartContext.Provider value={cartValue}>
        {props.children}
    </CartContext.Provider>
      
   
  )
}

export default CartProvider

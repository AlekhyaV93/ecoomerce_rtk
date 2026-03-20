import { createSlice } from "@reduxjs/toolkit";
//import { act } from "react";

const initialState={
    cartItems:[],
}
const CartSlice = createSlice({
    name:'cart',
    initialState,
    reducers:{
        addItemsToCart(state,action){
            //const existingItem = state.cartItems.find(item=>item.id===action.payload.id);
            //if(existingItem){
              //  existingItem.quantity += 1;
            //}else{
                state.cartItems.push({...action.payload,quantity:1});
            //}
        }, 
        removeItemFromCart(state,action){
            state.cartItems = state.cartItems.filter(item=>item.id!==action.payload);
        },
        clearCart(state){ 
            state.cartItems = [];
        },
        increaseItemQuantity(state,action){
            const itemToIncrease = state.cartItems.find(item=>item.id === action.payload);
            if(itemToIncrease){
                itemToIncrease.quantity += 1;  
            }
        },
        decreaseItemQuantity(state,action){
            const itemToDecrease = state.cartItems.find(item=>item.id === action.payload);
            if(itemToDecrease && itemToDecrease.quantity > 1){
                itemToDecrease.quantity -= 1;  
            }  
        },

    }
    // key is the name of the action and value is the reducer function that will be called when that action is dispatched
});

export const {
  addItemsToCart,
  removeItemFromCart,
  clearCart,
  increaseItemQuantity,
  decreaseItemQuantity,
} = CartSlice.actions;
export default CartSlice.reducer;




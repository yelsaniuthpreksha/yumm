// Import createSlice from Redux Toolkit.
// createSlice is used to create a Redux slice with state and reducer functions.
import { createSlice } from "@reduxjs/toolkit";


// createSlice creates the cart slice for managing cart items.
let cartSlice = createSlice({

    // name identifies this Redux slice.
    name: "cart",

    // initialState stores the initial cart data.
    // Empty array means the cart is initially empty.
    initialState: [],

    // reducers contain functions that update the cart state.
    reducers: {

        // addToCart function adds a new food item to the cart.
        // state represents the current cart data.
        // action.payload contains the food item sent from the component.
        addToCart: (state, action) => {

            // find() checks whether the selected food item
            // already exists in the cart by comparing its name.
            let existingItem = state.find(
                item => item.name === action.payload.name
            );

            // If the food item already exists,
            // increase its quantity by 1.
            if(existingItem)
            {
                existingItem.quantity += 1;
            }

            // If the food item does not exist,
            // create a new object with quantity 1 and add it to the cart.
            else {
                let finalObject = {
                    ...action.payload,
                    quantity: 1
                };

                // push() adds the new food item to the cart array.
                state.push(finalObject);
            }
        },


        // removeFromCart function removes a selected food item completely.
        removeFromCart: (state, action) => {

            // findIndex() returns the position of the selected food item.
            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );

            // If the item exists (index is not -1),
            // remove it from the cart using splice().
            if (itemindex != -1) {
                state.splice(itemindex, 1);
            }
        },


        // incrementCart function increases the quantity of a food item by 1.
        incrementCart: (state, action) => {

            // Find the index of the selected food item.
            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );

            // If the item exists, increase its quantity by 1.
            if (itemindex != -1) {
                state[itemindex].quantity += 1;
            }
        },


        // decreaseQty function decreases the quantity of a food item by 1.
        decreaseQty: (state, action) => {

            // Find the index of the selected food item.
            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );

            // Check whether the selected item exists in the cart.
            if (itemindex != -1) {

                // Decrease the item's quantity by 1.
                state[itemindex].quantity -= 1;

                // If quantity becomes 0 or less,
                // remove the item completely from the cart.
                if (state[itemindex].quantity <= 0) {
                    state.splice(itemindex, 1);
                }
            }
        },


        // clearCart function removes all items from the cart.
        clearCart: (state) => {

            // Set the cart array length to 0.
            // This makes the cart empty.
            state.length = 0;
        }

    }
});


// Export all reducer actions.
// These actions can be imported and dispatched from React components.
export const {
    addToCart,
    removeFromCart,
    incrementCart,
    decreaseQty,
    clearCart
} = cartSlice.actions;


// Export the cart reducer.
// This reducer is registered in the Redux store to manage cart state.
export default cartSlice.reducer;

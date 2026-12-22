// Import configureStore from Redux Toolkit.
// configureStore is used to create and configure the Redux store.
import { configureStore } from "@reduxjs/toolkit";

// Import the cart reducer from CartSlice.js.
// This reducer manages all cart-related operations.
import cartReducers from "./CartSlice"


// Create the Redux store using configureStore().
const store = configureStore({

    // reducer contains all reducers used in the application.
    reducer: {

        // cart is the name of the cart state in the Redux store.
        // cartReducers handles adding, removing and updating cart items.
        cart: cartReducers

    }
});


// Export the store.
// This store is connected to the React application using Provider.
export default store;

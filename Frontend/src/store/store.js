import {configureStore} from "@reduxjs/toolkit";
import khaltiSlice from "./khatliSlice"

const store=configureStore({
    reducer:{
        khalti:khaltiSlice
    }
})
export default store
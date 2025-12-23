import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { TotalElement } from "../components/TotalElement";

type ServiceState = {
    name: string,
    total: number,
    totalList: TotalElement[]
}

export const initialState: ServiceState = {
    name: '',
    total: 0,
    totalList: []
}

type ServiceType = {
    name: string,
    price: number
}

export const serviceSlice = createSlice({
    name: 'service',
    initialState,
    reducers: {
        addService: (state = initialState, action: PayloadAction<ServiceType>) => {
            const exists = state.totalList.some(s => s.name === action.payload.name);
            if(!exists) {
                state.totalList.push(action.payload)
                state.total += action.payload.price
            }
        }
    }
})

export const { addService } = serviceSlice.actions;
export default serviceSlice.reducer;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchInitialValue = createAsyncThunk(
    'counter/fetchInitialValue',
    async () => {
        await new Promise(resolve => setTimeout(resolve, 3000))
        const value = Math.floor(Math.random() * 91 + 10)
        if (value < 40) {
            throw new Error('❌ Щось пішло не так, спробуйте повторити запит ще раз')
        }
        return value
    }
);

const counterSlice = createSlice({
    name: 'counter',
    initialState: {
        value: 0,
        status: 'idle',
        error: null
    },
    reducers: {
        increment: (state) => {state.value += 1},
        decrement: (state ) => {state.value -= 1},
        reset: (state) => {state.value = 0}
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchInitialValue.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchInitialValue.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.value = action.payload;
            })
            .addCase(fetchInitialValue.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message
            })
    }
});

export const {increment, decrement, reset} = counterSlice.actions;
export default counterSlice.reducer;
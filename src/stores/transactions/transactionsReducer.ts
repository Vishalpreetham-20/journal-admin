import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TransactionState {
  transactionData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: TransactionState = {
                                transactionData: [],
                                loading: false,
                                error: null,
                            };



const transactionSlice = createSlice({
  name: 'transaction',
  initialState,
  reducers: {
    transactionListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    transactionListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.transactionData = action.payload;
    },
    transactionListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { transactionListRequest, transactionListSuccess, transactionListFailure } = transactionSlice.actions;
export default transactionSlice.reducer;
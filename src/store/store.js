import { configureStore } from '@reduxjs/toolkit';
import treksReducer from './treksSlice';
import gearReducer from './gearSlice';

export const store = configureStore({
  reducer: {
    treks: treksReducer,
    gear: gearReducer
  }
});

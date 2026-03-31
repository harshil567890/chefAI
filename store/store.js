import { configureStore } from '@reduxjs/toolkit';
import recipeReducer from './slices/recipeSlice';
import uiReducer from './slices/uiSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    recipe: recipeReducer,
    ui: uiReducer,
    auth: authReducer,
  },
});

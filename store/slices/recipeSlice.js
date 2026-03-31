import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

export const generateRecipe = createAsyncThunk(
  'recipe/generateRecipe',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/generate-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to generate recipe');
      }
      return await response.json();
    } catch (error) {
      toast.error(error.message);
      return rejectWithValue(error.message);
    }
  }
);

export const saveRecipe = createAsyncThunk(
  'recipe/saveRecipe',
  async (recipeData, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/save-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(recipeData),
      });
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || 'Failed to save recipe');
      }
      toast.success('Recipe saved successfully!');
      return await response.json();
    } catch (error) {
      toast.error(error.message);
      return rejectWithValue(error.message);
    }
  }
);

export const fetchSavedRecipes = createAsyncThunk(
  'recipe/fetchSavedRecipes',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/recipes');
      if (!response.ok) throw new Error('Failed to fetch recipes');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteRecipe = createAsyncThunk(
  'recipe/deleteRecipe',
  async (recipeId, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/delete-recipe', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ recipeId }),
      });
      if (!response.ok) throw new Error('Failed to delete recipe');
      toast.success('Recipe deleted');
      return recipeId;
    } catch (error) {
      toast.error(error.message);
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  currentRecipe: null,
  imageUrl: '',
  savedRecipes: [],
  isGenerating: false,
  isSaving: false,
  isFetching: false,
  error: null,
  searchQuery: '',
  sortBy: 'newest', 
};

const recipeSlice = createSlice({
  name: 'recipe',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    clearCurrentRecipe: (state) => {
      state.currentRecipe = null;
      state.imageUrl = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(generateRecipe.pending, (state) => {
        state.isGenerating = true;
        state.error = null;
      })
      .addCase(generateRecipe.fulfilled, (state, action) => {
        state.isGenerating = false;
        state.currentRecipe = action.payload.recipe;
        state.imageUrl = action.payload.imageUrl;
      })
      .addCase(generateRecipe.rejected, (state, action) => {
        state.isGenerating = false;
        state.error = action.payload;
      })
      .addCase(saveRecipe.pending, (state) => {
        state.isSaving = true;
      })
      .addCase(saveRecipe.fulfilled, (state, action) => {
        state.isSaving = false;
        state.savedRecipes.unshift(action.payload);
      })
      .addCase(saveRecipe.rejected, (state) => {
        state.isSaving = false;
      })
      .addCase(fetchSavedRecipes.pending, (state) => {
        state.isFetching = true;
      })
      .addCase(fetchSavedRecipes.fulfilled, (state, action) => {
        state.isFetching = false;
        state.savedRecipes = action.payload;
      })
      .addCase(fetchSavedRecipes.rejected, (state, action) => {
        state.isFetching = false;
        state.error = action.payload;
      })
      .addCase(deleteRecipe.fulfilled, (state, action) => {
        state.savedRecipes = state.savedRecipes.filter(
          (recipe) => recipe._id !== action.payload
        );
      });
  },
});

export const { setSearchQuery, setSortBy, clearCurrentRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;

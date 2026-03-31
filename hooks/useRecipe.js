import { useSelector, useDispatch } from 'react-redux';
import { 
  generateRecipe, 
  saveRecipe, 
  fetchSavedRecipes, 
  deleteRecipe, 
  setSearchQuery, 
  setSortBy, 
  clearCurrentRecipe 
} from '../store/slices/recipeSlice';

export const useRecipe = () => {
  const dispatch = useDispatch();
  const recipeState = useSelector((state) => state.recipe);

  return {
    ...recipeState,
    generateRecipe: (data) => dispatch(generateRecipe(data)),
    saveRecipe: (data) => dispatch(saveRecipe(data)),
    fetchSavedRecipes: () => dispatch(fetchSavedRecipes()),
    deleteRecipe: (id) => dispatch(deleteRecipe(id)),
    setSearchQuery: (query) => dispatch(setSearchQuery(query)),
    setSortBy: (sort) => dispatch(setSortBy(sort)),
    clearCurrentRecipe: () => dispatch(clearCurrentRecipe()),
  };
};

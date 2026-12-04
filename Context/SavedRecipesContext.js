
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@menuplanner_G231210554_saved_v1';

const SavedRecipesContext = createContext(null);

export const WEEK_DAYS = [
  { key: 'Pzt', label: 'Pazartesi' },
  { key: 'Sal', label: 'Salı' },
  { key: 'Çar', label: 'Çarşamba' },
  { key: 'Per', label: 'Perşembe' },
  { key: 'Cum', label: 'Cuma' },
  { key: 'Cmt', label: 'Cumartesi' },
  { key: 'Paz', label: 'Pazar' },
];

export function SavedRecipesProvider({ children }) {
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    let active = true;

    async function restore() {
      try {
        const stored = await AsyncStorage.getItem(
          STORAGE_KEY
        );

        const parsed = stored ? JSON.parse(stored) : [];

        if (active) {
          setSavedRecipes(
            Array.isArray(parsed) ? parsed : []
          );
        }
      } catch (error) {
        if (active) {
          setStorageError(
            'Kaydedilen tarifler okunamadı.'
          );
        }
      } finally {
        if (active) {
          setReady(true);
        }
      }
    }

    restore();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(savedRecipes)
    )
      .then(() => setStorageError(''))
      .catch(() =>
        setStorageError(
          'Kaydedilen tarifler cihaza yazılamadı.'
        )
      );
  }, [savedRecipes, ready]);

  function saveRecipe(recipe, day) {
    if (!WEEK_DAYS.some((entry) => entry.key === day)) {
      return;
    }

    setSavedRecipes((current) => {
      const rest = current.filter(
        (item) => item.recipe.id !== recipe.id
      );

      return [
        ...rest,
        {
          recipe,
          day,
          savedAt: new Date().toISOString(),
        },
      ];
    });
  }

  function removeRecipe(id) {
    setSavedRecipes((current) =>
      current.filter((item) => item.recipe.id !== id)
    );
  }

  const value = useMemo(
    () => ({
      savedRecipes,
      ready,
      storageError,
      saveRecipe,
      removeRecipe,
    }),
    [savedRecipes, ready, storageError]
  );

  return (
    <SavedRecipesContext.Provider value={value}>
      {children}
    </SavedRecipesContext.Provider>
  );
}

export function useSavedRecipes() {
  const context = useContext(SavedRecipesContext);

  if (!context) {
    throw new Error(
      'useSavedRecipes requires SavedRecipesProvider'
    );
  }

  return context;
}

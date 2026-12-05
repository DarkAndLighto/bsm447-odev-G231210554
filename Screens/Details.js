
import { useEffect, useState } from 'react';

import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  useSavedRecipes,
  WEEK_DAYS,
} from '../Context/SavedRecipesContext';

export default function Details({ route }) {
  const { recipe } = route.params;

  const {
    savedRecipes,
    saveRecipe,
    removeRecipe,
    storageError,
  } = useSavedRecipes();

  const saved = savedRecipes.find(
    (entry) => entry.recipe.id === recipe.id
  );

  const [selectedDay, setSelectedDay] = useState(
    saved?.day || 'Pzt'
  );

  useEffect(() => {
    setSelectedDay(saved?.day || 'Pzt');
  }, [recipe.id, saved?.day]);

  function handleSave() {
    saveRecipe(recipe, selectedDay);
  }

  function handleRemove() {
    removeRecipe(recipe.id);
  }

  const totalTime =
    recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.content}>

        <Text style={styles.title}>
          {recipe.name}
        </Text>

        {/* WEEKLY MEAL PLANNER */}

        <View style={styles.plannerCard}>
          <Text style={styles.plannerTitle}>
            📅 Haftalık Menü Planlayıcı
          </Text>

          <Text style={styles.plannerDescription}>
            Bu tarifi hangi gün hazırlamak istiyorsunuz?
          </Text>

          <View style={styles.daysContainer}>
            {WEEK_DAYS.map((day) => {
              const isSelected =
                selectedDay === day.key;

              return (
                <Pressable
                  key={day.key}
                  onPress={() =>
                    setSelectedDay(day.key)
                  }
                  accessibilityRole="button"
                  accessibilityState={{
                    selected: isSelected,
                  }}
                  style={[
                    styles.dayButton,
                    isSelected &&
                      styles.dayButtonSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,
                      isSelected &&
                        styles.dayTextSelected,
                    ]}
                  >
                    {day.key}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {saved && (
            <View style={styles.savedStatus}>
              <Text style={styles.savedStatusText}>
                ✓ Bu tarif {saved.day} gününe kaydedildi.
              </Text>
            </View>
          )}

          <Pressable
            style={styles.saveButton}
            onPress={handleSave}
            accessibilityRole="button"
          >
            <Text style={styles.saveButtonText}>
              {saved
                ? 'Seçilen Güne Kaydet / Güncelle'
                : '✓ Tarifi Kaydet'}
            </Text>
          </Pressable>

          {saved && (
            <Pressable
              style={styles.removeButton}
              onPress={handleRemove}
              accessibilityRole="button"
            >
              <Text style={styles.removeButtonText}>
                Kaydedilenlerden Çıkar
              </Text>
            </Pressable>
          )}

          {storageError ? (
            <Text style={styles.errorText}>
              {storageError}
            </Text>
          ) : null}
        </View>

        {/* RECIPE IMAGE */}

        <Image
          source={{ uri: recipe.image }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* RECIPE INFORMATION */}

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>
            Tarif Bilgileri
          </Text>

          <Text style={styles.info}>
            Zorluk: {recipe.difficulty}
          </Text>

          <Text style={styles.info}>
            Hazırlık süresi: {recipe.prepTimeMinutes} dk
          </Text>

          <Text style={styles.info}>
            Pişirme süresi: {recipe.cookTimeMinutes} dk
          </Text>

          <Text style={styles.info}>
            Toplam süre: {totalTime} dk
          </Text>

          <Text style={styles.info}>
            Porsiyon: {recipe.servings}
          </Text>

          <Text style={styles.info}>
            Mutfak: {recipe.cuisine}
          </Text>
        </View>

        {/* INGREDIENTS */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Malzemeler
          </Text>

          {recipe.ingredients.map(
            (ingredient, index) => (
              <Text
                key={`${index}-${ingredient}`}
                style={styles.listItem}
              >
                • {ingredient}
              </Text>
            )
          )}
        </View>

        {/* COOKING INSTRUCTIONS */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Hazırlanışı
          </Text>

          {recipe.instructions.map(
            (instruction, index) => (
              <Text
                key={index}
                style={styles.listItem}
              >
                {index + 1}. {instruction}
              </Text>
            )
          )}
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f5',
  },

  scrollContent: {
    paddingBottom: 40,
  },

  content: {
    padding: 16,
  },

  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#172b22',
    marginBottom: 16,
  },

  plannerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#d9e5df',
  },

  plannerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1e7d65',
    marginBottom: 8,
  },

  plannerDescription: {
    fontSize: 14,
    color: '#52665a',
    marginBottom: 14,
  },

  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },

  dayButton: {
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#b9cbc1',
    backgroundColor: '#fff',
  },

  dayButtonSelected: {
    backgroundColor: '#1e7d65',
    borderColor: '#1e7d65',
  },

  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#365344',
  },

  dayTextSelected: {
    color: '#ffffff',
  },

  savedStatus: {
    backgroundColor: '#e8f6ed',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },

  savedStatusText: {
    color: '#187347',
    fontWeight: '600',
    fontSize: 14,
  },

  saveButton: {
    backgroundColor: '#1e7d65',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },

  removeButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#c43131',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  removeButtonText: {
    color: '#c43131',
    fontSize: 15,
    fontWeight: '700',
  },

  image: {
    width: '100%',
    height: 250,
    borderRadius: 14,
    backgroundColor: '#ddd',
    marginBottom: 20,
  },

  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
  },

  info: {
    fontSize: 15,
    color: '#45594e',
    marginBottom: 8,
  },

  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#172b22',
    marginBottom: 12,
  },

  listItem: {
    fontSize: 15,
    lineHeight: 24,
    color: '#33463c',
    marginBottom: 9,
  },

  errorText: {
    color: '#b42318',
    marginTop: 12,
    textAlign: 'center',
  },
});

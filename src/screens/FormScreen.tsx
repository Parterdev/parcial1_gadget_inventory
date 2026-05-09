import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';

import {AppTextInput} from '../components';
import {useAppTheme} from '../context';
import {RootStackParamList} from '../navigation';
import {createGadget, getGadgetById, updateGadget} from '../services';
import {GadgetFormErrors, NewGadget} from '../types';
import {
  getFirstGadgetFormError,
  hasGadgetFormErrors,
  validateGadgetForm,
} from '../utils';
import {fontSize, fontWeight, radius, spacing} from '../styles/appStyles';

type FormScreenProps = NativeStackScreenProps<RootStackParamList, 'Form'>;

const initialForm: NewGadget = {
  name: '',
  brand: '',
  category: '',
  price: '',
  purchaseYear: '',
};

export function FormScreen({
  navigation,
  route,
}: FormScreenProps): React.JSX.Element {
  const {colors, isDarkMode} = useAppTheme();

  const gadgetId = route.params?.gadgetId;
  const isEditMode = Boolean(gadgetId);

  const [form, setForm] = useState<NewGadget>(initialForm);
  const [errors, setErrors] = useState<GadgetFormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof NewGadget, value: string): void => {
    setForm(currentForm => ({
      ...currentForm,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors(currentErrors => ({
        ...currentErrors,
        [field]: undefined,
      }));
    }
  };

  const loadGadgetForEdit = useCallback(async (): Promise<void> => {
    if (!gadgetId) {
      return;
    }

    try {
      setIsLoading(true);

      const gadget = await getGadgetById(gadgetId);

      if (!gadget) {
        Alert.alert(
          'Gadget no encontrado',
          'No se pudo encontrar el gadget seleccionado.',
          [
            {
              text: 'Aceptar',
              onPress: () => navigation.goBack(),
            },
          ],
        );
        return;
      }

      setForm({
        name: gadget.name,
        brand: gadget.brand,
        category: gadget.category,
        price: String(gadget.price),
        purchaseYear: String(gadget.purchaseYear),
      });
    } catch (error) {
      Alert.alert(
        'Error al cargar',
        'No se pudo cargar la información del gadget.',
        [
          {
            text: 'Aceptar',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } finally {
      setIsLoading(false);
    }
  }, [gadgetId, navigation]);

  useEffect(() => {
    loadGadgetForEdit();
  }, [loadGadgetForEdit]);

  const handleSubmit = async (): Promise<void> => {
    const validationErrors = validateGadgetForm(form);

    if (hasGadgetFormErrors(validationErrors)) {
      setErrors(validationErrors);

      Alert.alert(
        'Formulario inválido',
        getFirstGadgetFormError(validationErrors) ??
          'Revisa los campos antes de continuar.',
      );

      return;
    }

    try {
      setIsSubmitting(true);

      if (isEditMode && gadgetId) {
        await updateGadget(gadgetId, form);

        Alert.alert(
          'Gadget actualizado',
          'La información del gadget se actualizó correctamente.',
          [
            {
              text: 'Aceptar',
              onPress: () => navigation.goBack(),
            },
          ],
        );

        return;
      }

      await createGadget(form);

      Alert.alert(
        'Gadget guardado',
        'El gadget se agregó correctamente al inventario.',
        [
          {
            text: 'Aceptar',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        isEditMode ? 'Error al actualizar' : 'Error al guardar',
        error instanceof Error
          ? error.message
          : 'No se pudo completar la operación. Inténtalo nuevamente.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.safeArea,
        {
          backgroundColor: colors.background,
        },
      ]}>
      <StatusBar
        backgroundColor={colors.background}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Text
            style={[
              styles.backText,
              {
                color: colors.primary,
              },
            ]}>
            ← Volver
          </Text>
        </TouchableOpacity>

        <View
          style={[
            styles.modeBadge,
            {
              backgroundColor: colors.primaryLight,
            },
          ]}>
          <Text
            style={[
              styles.modeBadgeText,
              {
                color: colors.primary,
              },
            ]}>
            {isEditMode ? 'EDITAR' : 'CREAR'}
          </Text>
        </View>

        <Text
          style={[
            styles.title,
            {
              color: colors.text,
            },
          ]}>
          {isEditMode ? 'Editar gadget' : 'Nuevo gadget'}
        </Text>

        <Text
          style={[
            styles.description,
            {
              color: colors.textMuted,
            },
          ]}>
          {isEditMode
            ? 'Actualiza la información del producto seleccionado.'
            : 'Completa los datos principales para registrar un producto tecnológico.'}
        </Text>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text
              style={[
                styles.loadingText,
                {
                  color: colors.textMuted,
                },
              ]}>
              Cargando información...
            </Text>
          </View>
        ) : (
          <>
            <AppTextInput
              label="Nombre"
              required
              value={form.name}
              placeholder="Ej. MacBook Pro 14"
              error={errors.name}
              onChangeText={text => updateField('name', text)}
            />

            <AppTextInput
              label="Marca"
              required
              value={form.brand}
              placeholder="Ej. Apple"
              error={errors.brand}
              onChangeText={text => updateField('brand', text)}
            />

            <AppTextInput
              label="Categoría"
              required
              value={form.category}
              placeholder="Ej. Laptop, Phone, Tablet"
              error={errors.category}
              onChangeText={text => updateField('category', text)}
            />

            <View style={styles.twoColumns}>
              <View style={styles.column}>
                <AppTextInput
                  label="Precio"
                  required
                  value={form.price}
                  placeholder="Ej. 1999.99"
                  keyboardType="decimal-pad"
                  error={errors.price}
                  onChangeText={text => updateField('price', text)}
                />
              </View>

              <View style={styles.column}>
                <AppTextInput
                  label="Año"
                  required
                  value={form.purchaseYear}
                  placeholder="Ej. 2024"
                  keyboardType="numeric"
                  helperText="Rango permitido: 2000 - 2026"
                  error={errors.purchaseYear}
                  onChangeText={text => updateField('purchaseYear', text)}
                />
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              disabled={isSubmitting}
              onPress={handleSubmit}
              style={[
                styles.primaryButton,
                {
                  backgroundColor: colors.primary,
                  opacity: isSubmitting ? 0.65 : 1,
                },
              ]}>
              <Text style={styles.primaryButtonText}>
                {isSubmitting
                  ? 'Guardando...'
                  : isEditMode
                    ? 'Actualizar gadget'
                    : 'Guardar gadget'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              disabled={isSubmitting}
              onPress={() => navigation.goBack()}
              style={[
                styles.secondaryButton,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}>
              <Text
                style={[
                  styles.secondaryButtonText,
                  {
                    color: colors.text,
                  },
                ]}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: spacing.lg,
  },
  backText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  modeBadge: {
    alignSelf: 'flex-start',
    borderRadius: radius.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginBottom: spacing.md,
  },
  modeBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 1,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: fontSize.md,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  twoColumns: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  column: {
    flex: 1,
  },
  primaryButton: {
    minHeight: 54,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  secondaryButton: {
    minHeight: 54,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
  },
  secondaryButtonText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  loadingContainer: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: fontSize.sm,
  },
});
import React, {useCallback, useState} from 'react';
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
import {useFocusEffect} from '@react-navigation/native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';

import {InfoCard} from '../components';
import {useAppTheme} from '../context';
import {RootStackParamList} from '../navigation';
import {deleteGadget, getGadgetById} from '../services';
import {Gadget} from '../types';
import {formatCurrency, getGadgetVisualStyle} from '../utils';
import {
  fontSize,
  fontWeight,
  radius,
  shadow,
  spacing,
} from '../styles/appStyles';

type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export function DetailScreen({
  navigation,
  route,
}: DetailScreenProps): React.JSX.Element {
  const {colors, isDarkMode} = useAppTheme();
  const {gadgetId} = route.params;

  const [gadget, setGadget] = useState<Gadget | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadGadget = async (): Promise<void> => {
    try {
      setIsLoading(true);

      const storedGadget = await getGadgetById(gadgetId);

      if (!storedGadget) {
        Alert.alert(
          'Gadget no encontrado',
          'No se pudo encontrar el producto seleccionado.',
          [
            {
              text: 'Aceptar',
              onPress: () => navigation.goBack(),
            },
          ],
        );
        return;
      }

      setGadget(storedGadget);
    } catch (error) {
      Alert.alert(
        'Error al cargar',
        'No se pudo cargar la información del gadget.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadGadget();
    }, [gadgetId]),
  );

  const handleEdit = (): void => {
    navigation.navigate('Form', {
      gadgetId,
    });
  };

  const handleConfirmDelete = (): void => {
    Alert.alert(
      'Eliminar gadget',
      '¿Seguro que deseas eliminar este producto del inventario?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: handleDelete,
        },
      ],
    );
  };

  const handleDelete = async (): Promise<void> => {
    try {
      setIsDeleting(true);

      await deleteGadget(gadgetId);

      Alert.alert(
        'Gadget eliminado',
        'El producto fue eliminado correctamente del inventario.',
        [
          {
            text: 'Aceptar',
            onPress: () => navigation.navigate('List'),
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        'Error al eliminar',
        error instanceof Error
          ? error.message
          : 'No se pudo eliminar el gadget. Inténtalo nuevamente.',
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const visualStyle = gadget
    ? getGadgetVisualStyle(gadget.category)
    : getGadgetVisualStyle('Other');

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
              Cargando detalle...
            </Text>
          </View>
        ) : null}

        {!isLoading && gadget ? (
          <>
            <View style={styles.hero}>
              <View
                style={[
                  styles.iconBox,
                  {
                    backgroundColor: visualStyle.background,
                    borderColor: visualStyle.accent,
                  },
                ]}>
                <Text style={styles.icon}>{visualStyle.icon}</Text>
              </View>

              <View
                style={[
                  styles.categoryBadge,
                  {
                    backgroundColor: visualStyle.background,
                  },
                ]}>
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color: visualStyle.text,
                    },
                  ]}>
                  {gadget.category.toUpperCase()}
                </Text>
              </View>
            </View>

            <Text
              style={[
                styles.sectionLabel,
                {
                  color: colors.textMuted,
                },
              ]}>
              INFORMACIÓN DEL PRODUCTO
            </Text>

            <InfoCard label="Nombre" value={gadget.name} />

            <View style={styles.twoColumns}>
              <View style={styles.column}>
                <InfoCard label="Marca" value={gadget.brand} />
              </View>

              <View style={styles.column}>
                <InfoCard
                  label="Año"
                  value={String(gadget.purchaseYear)}
                />
              </View>
            </View>

            <InfoCard
              label="Precio"
              value={formatCurrency(gadget.price)}
              highlighted
            />

            <View style={styles.actionsRow}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleEdit}
                disabled={isDeleting}
                style={[
                  styles.actionButton,
                  {
                    backgroundColor: colors.primary,
                    opacity: isDeleting ? 0.65 : 1,
                  },
                ]}>
                <Text style={styles.primaryActionText}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleConfirmDelete}
                disabled={isDeleting}
                style={[
                  styles.deleteButton,
                  {
                    borderColor: colors.danger,
                    backgroundColor: isDarkMode
                      ? colors.dangerLight
                      : colors.surface,
                    opacity: isDeleting ? 0.65 : 1,
                  },
                ]}>
                <Text
                  style={[
                    styles.deleteButtonText,
                    {
                      color: colors.danger,
                    },
                  ]}>
                  {isDeleting ? 'Eliminando...' : 'Eliminar'}
                </Text>
              </TouchableOpacity>
            </View>

            
          </>
        ) : null}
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
  loadingContainer: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: fontSize.sm,
  },
  hero: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  iconBox: {
    width: 94,
    height: 94,
    borderRadius: radius.xl,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    ...shadow.card,
  },
  icon: {
    fontSize: 46,
  },
  categoryBadge: {
    borderRadius: radius.round,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  categoryText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 1,
  },
  sectionLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 2,
    marginBottom: spacing.md,
  },
  twoColumns: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  column: {
    flex: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  actionButton: {
    flex: 1,
    minHeight: 56,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryActionText: {
    color: '#FFFFFF',
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  deleteButton: {
    flex: 1,
    minHeight: 56,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  helperRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.md,
  },
  helperText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: 1,
  },
});
## Aplicación móvil GadgetInventory - Evaluación primer parcial

Aplicación móvil para gestionar un inventario local de productos tecnológicos mediante operaciones CRUD completas.

- Ingeniería Informática - 7mo "A"
- Desarrollo de aplicaciones móviles con React Native
- Desarrollado con React Native CLI + TypeScript + Realm DB + React Navigation + Context API

<p align="left">
  <img src="documents/gadget_inventory_lista_dark.png" alt="Pantalla principal de GadgetInventory en modo oscuro" width="320" />
</p>

## Descripción

GadgetInventory es una aplicación móvil desarrollada como preparación para la evaluación práctica del primer parcial. Su objetivo es permitir la gestión local de un inventario de gadgets tecnológicos, aplicando navegación entre pantallas, persistencia local, validaciones, búsqueda en tiempo real y personalización visual mediante tema claro y oscuro.

El proyecto fue desarrollado con React Native CLI y TypeScript. Aunque el documento base de la evaluación propone SQLite, en esta implementación se utilizó Realm DB como motor de base de datos local, considerando su compatibilidad con React Native CLI, buen rendimiento y facilidad para trabajar con objetos tipados.

La aplicación permite crear, consultar, actualizar y eliminar gadgets, manteniendo los datos persistidos en el dispositivo. Además, se incorporó un buscador en memoria sobre los elementos cargados en estado y un sistema de cambio de tema mediante Context API.

## Funcionalidades

- Registro de nuevos gadgets en el inventario.
- Listado de gadgets almacenados localmente.
- Visualización del detalle completo de un gadget.
- Edición de gadgets existentes.
- Eliminación de gadgets con confirmación mediante Alert.
- Búsqueda en tiempo real por nombre o marca.
- Conteo dinámico de gadgets registrados.
- Mensaje cuando una búsqueda no tiene resultados.
- Persistencia local con Realm DB.
- Validaciones del formulario antes de guardar o actualizar.
- Navegación tipada entre pantallas.
- FormScreen reutilizable para crear y editar.
- Tema claro y oscuro mediante Context API.
- Botón en el header para alternar entre modo claro y modo oscuro.
- UI en modo light por defecto.
- Diseño tipo inventario tecnológico con cards, badges, emojis e indicadores visuales.

## Campos del formulario

- Nombre.
- Marca.
- Categoría.
- Precio.
- Año de compra.

## Validaciones implementadas

- El nombre del gadget es obligatorio.
- La marca es obligatoria.
- La categoría es obligatoria.
- El precio es obligatorio.
- El precio debe ser un número válido.
- El precio debe ser mayor a 0.
- El año de compra es obligatorio.
- El año de compra debe contener solo números.
- El año de compra debe estar entre 2000 y 2026.
- Si existen errores, se muestra un Alert con el primer error encontrado.
- También se muestran mensajes visuales debajo de cada campo inválido.

## Datos de prueba utilizados para la demostración

- MacBook Pro 14
  - Marca: Apple
  - Categoría: Laptop
  - Precio: 1999.99
  - Año de compra: 2024

- iPhone 15 Pro
  - Marca: Apple
  - Categoría: Phone
  - Precio: 1099.99
  - Año de compra: 2025

- Galaxy Watch 6
  - Marca: Samsung
  - Categoría: Watch
  - Precio: 299.99
  - Año de compra: 2023

- Sony WH-1000XM5
  - Marca: Sony
  - Categoría: Audio
  - Precio: 399.99
  - Año de compra: 2024

## Resultados esperados

- Al abrir la aplicación se muestra la pantalla principal con el listado de gadgets registrados.
- El contador muestra el total de gadgets almacenados en Realm DB.
- Al presionar el botón flotante se navega al formulario en modo creación.
- Al guardar un gadget válido, se almacena en la base local y se vuelve al listado.
- Al tocar una card, se navega al detalle del gadget seleccionado.
- Desde el detalle se puede editar el gadget.
- Al editar, el formulario se carga en modo edición con los datos precargados.
- Al actualizar, la información se guarda en Realm DB y se refleja en el detalle y en la lista.
- Al eliminar, se muestra una alerta de confirmación.
- Si se confirma la eliminación, el gadget se borra de Realm DB y se actualiza el listado.
- Al buscar por marca, por ejemplo `apple`, se muestran los productos de Apple.
- Al buscar por nombre, por ejemplo `mac`, se muestra MacBook Pro 14.
- Al buscar un texto inexistente, por ejemplo `xyz`, se muestra un mensaje indicando que no se encontraron gadgets.
- El cambio entre tema claro y oscuro actualiza los colores principales de la interfaz.

## Evidencia de la base de datos

La aplicación utiliza Realm DB como base de datos local. Como evidencia, se extrajo el archivo generado por Realm desde el dispositivo emulado y se abrió con Realm Studio.

La evidencia se encuentra en la carpeta:

    documents/

Archivos de respaldo incluidos:

    documents/default.realm
    documents/evidencias_gadget_inventory.pdf
    documents/gadget_inventory_real_studio.png

En Realm Studio se validó la clase `Gadget` con los registros persistidos desde la aplicación móvil. Esta evidencia confirma que los datos no se mantienen únicamente en estado temporal, sino que se almacenan correctamente en la base local.

## Estructura principal del proyecto

- App.tsx
- index.js
- src/components/AppHeader.tsx
- src/components/AppTextInput.tsx
- src/components/EmptyState.tsx
- src/components/FloatingActionButton.tsx
- src/components/GadgetCard.tsx
- src/components/InfoCard.tsx
- src/components/SearchBar.tsx
- src/context/ThemeContext.tsx
- src/database/gadgetSchema.ts
- src/database/realmConfig.ts
- src/database/realmInstance.ts
- src/navigation/RootNavigator.tsx
- src/navigation/types.ts
- src/screens/ListScreen.tsx
- src/screens/DetailScreen.tsx
- src/screens/FormScreen.tsx
- src/services/gadgetService.ts
- src/styles/appStyles.ts
- src/types/gadget.ts
- src/utils/formatters.ts
- src/utils/gadgetVisuals.ts
- src/utils/validations.ts

## Componentes de React Native utilizados

- View
- Text
- TextInput
- TouchableOpacity
- ScrollView
- FlatList
- ActivityIndicator
- Alert
- StatusBar
- StyleSheet

## Librerias y dependencias utilizadas

- React Native CLI.
- TypeScript.
- Realm DB.
- React Navigation.
- Native Stack Navigator.
- React Native Screens.
- React Native Safe Area Context.
- React Native Get Random Values.
- Context API.

Dependencias instaladas:

    npm install @react-navigation/native
    npm install @react-navigation/native-stack
    npm install react-native-screens react-native-safe-area-context
    npm install realm@12
    npm install react-native-get-random-values

## Requerimientos implementados

- Interface `Gadget`.
- Interface `NewGadget`.
- Interface `GadgetFormErrors`.
- Tipado de navegación con `RootStackParamList`.
- Pantallas tipadas con `NativeStackScreenProps`.
- Persistencia local con Realm DB.
- Configuración Singleton para la instancia de Realm.
- Schema `Gadget` definido para Realm.
- Servicio CRUD separado en `gadgetService.ts`.
- Método para crear gadgets.
- Método para obtener todos los gadgets.
- Método para obtener un gadget por id.
- Método para actualizar gadgets.
- Método para eliminar gadgets.
- Pantalla `ListScreen` con lectura de datos reales.
- Pantalla `DetailScreen` con información completa del gadget.
- Pantalla `FormScreen` reutilizable para crear y editar.
- Uso de `useFocusEffect` para recargar información al volver entre pantallas.
- Búsqueda en memoria con `filter()`.
- Renderizado dinámico con `FlatList`.
- Validaciones separadas en archivo utilitario.
- Manejo de errores con `try/catch/finally`.
- Confirmación de eliminación con `Alert.alert`.
- Tema claro y oscuro usando Context API.
- Estilos centralizados en `appStyles.ts`.
- Uso de `react-native-safe-area-context`.
- Uso de `react-native-get-random-values` para compatibilidad con `Realm.BSON.ObjectId`.
- Sin uso de `any`.

## Modelo de datos

Interface principal del gadget:

    export interface Gadget {
      id: string;
      name: string;
      brand: string;
      category: string;
      price: number;
      purchaseYear: number;
      createdAt: Date;
      updatedAt: Date;
    }

Interface utilizada para el formulario:

    export interface NewGadget {
      name: string;
      brand: string;
      category: string;
      price: string;
      purchaseYear: string;
    }

Interface utilizada para errores de validación:

    export interface GadgetFormErrors {
      name?: string;
      brand?: string;
      category?: string;
      price?: string;
      purchaseYear?: string;
    }

Tipo utilizado para identificar el modo del formulario:

    export type GadgetFormMode = 'create' | 'edit';

## Schema de Realm DB

Schema utilizado para persistir los gadgets en Realm DB:

    import Realm from 'realm';

    export class GadgetRealm extends Realm.Object<GadgetRealm> {
      id!: string;
      name!: string;
      brand!: string;
      category!: string;
      price!: number;
      purchaseYear!: number;
      createdAt!: Date;
      updatedAt!: Date;

      static schema: Realm.ObjectSchema = {
        name: 'Gadget',
        primaryKey: 'id',
        properties: {
          id: 'string',
          name: 'string',
          brand: 'string',
          category: 'string',
          price: 'double',
          purchaseYear: 'int',
          createdAt: 'date',
          updatedAt: 'date',
        },
      };
    }

## Instrucciones para ejecutar el proyecto

1. Clonar el repositorio:

        git clone URL_DEL_REPOSITORIO

2. Ingresar al proyecto:

        cd evaluacion_primer_parcial

3. Instalar dependencias:

        npm install

4. Ejecutar Metro:

        npm run start

5. Ejecutar en Android:

        npm run android

6. Ejecutar en iOS:

        cd ios
        pod install
        cd ..
        npm run ios

## Nota

La aplicación fue desarrollada en modo light como tema inicial, pero permite alternar a dark mode desde el botón ubicado en el header. El diseño oscuro se inspira en el dashboard propuesto en el documento de evaluación, mientras que el modo claro mantiene una interfaz limpia y legible.

La carpeta `documents/` contiene las capturas de respaldo del proceso, el archivo de evidencia PDF y la validación de Realm Studio con los datos persistidos.

## Autor

Paúl Terán  
Ingeniería Informática - 7mo "A"
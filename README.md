# 📚 BookHub - Tu Biblioteca Digital Personal

BookHub es una plataforma completa de gestión de libros electrónicos que te permite descubrir, comprar y organizar tu colección personal de libros.

## 🎨 **Diseño Visual y Experiencia de Usuario**

### **Wallpaper de Libro Semi-Abierto**
- **Fondo principal**: Imagen de alta calidad de un libro semi-abierto
- **Efecto de transparencia**: Overlay blanco semi-transparente para legibilidad
- **Glassmorphism**: Efectos de cristal en headers y componentes
- **Backdrop filter**: Efectos de desenfoque para profundidad visual

### **Elementos de Diseño**
- **Header con efecto cristal**: Transparente con backdrop-filter
- **Tarjetas semi-transparentes**: Fondo blanco con transparencia
- **Pestañas con glassmorphism**: Bordes redondeados y sombras suaves
- **Barra de búsqueda elegante**: Con efectos de hover y focus
- **Transiciones suaves**: Animaciones fluidas entre estados

### **Paleta de Colores**
- **Colores principales**: Azul (#3f51b5) y naranja (#ff6f00)
- **Gradientes**: Transiciones suaves entre colores
- **Transparencias**: Múltiples niveles de opacidad
- **Sombras**: Efectos de profundidad y elevación

## 🚀 **Funcionalidades Principales**

### 🔐 Módulo de Gestión de Usuarios
- **Registro e inicio de sesión** con sistema de roles
- **Roles diferenciados**: Usuario normal vs Administrador
- **Seguridad**: Credenciales protegidas y sesiones JWT simuladas
- **Persistencia**: Datos guardados en localStorage

### 🛒 Módulo de Compras
- **Carrito de compras** completo con gestión de cantidades
- **Métodos de pago**: Tarjeta de crédito y PayPal
- **Proceso de checkout** en 3 pasos con validaciones
- **Confirmación de compra** y entrega digital

### 📖 Gestión de Contenido
- **Catálogo de libros** con búsqueda avanzada
- **Libros del 2025** con portadas originales
- **CRUD completo** para administradores
- **Integración con Google Books API** para búsquedas expandidas
- **Persistencia de datos** con localStorage mejorado
- **Foto de perfil predeterminada** profesional
- **Trazados de colores suaves** en toda la interfaz
- **Carrito de compras inteligente** con actualizaciones en tiempo real
- **Hook personalizado para el carrito** con funcionalidades avanzadas
- **Notificaciones visuales** al agregar libros al carrito
- **Navegación optimizada** sin reinicio de página
- **Wallpaper de libro semi-abierto** como fondo de la tienda
- **Categorías** organizadas por géneros
- **Gestión de autores** y metadatos

### 🏠 Biblioteca Personal
- **Organización por colecciones** personalizadas
- **Estantería virtual** con estilo grid
- **Libros favoritos** con animaciones suaves
- **Historial de compras** y lectura

### 👤 Sistema de Perfil Completo
- **Perfil personalizable** con información detallada
- **Historial de compras** completo y organizado
- **Lista de deseos** con gestión avanzada
- **Servicio al cliente** integrado con tickets
- **Configuraciones de seguridad** y cambio de contraseña
- **Gestión de tarjetas de regalo** y métodos de pago

## 🚀 Tecnologías Utilizadas

- **Frontend**: React 19 + Vite
- **UI Framework**: Material-UI (MUI) v5
- **Animaciones**: Framer Motion
- **Enrutamiento**: React Router DOM
- **Estado**: React Hooks (useState, useEffect)
- **Estilos**: Emotion + CSS-in-JS
- **APIs Externas**: Google Books API para búsquedas expandidas
- **Persistencia**: localStorage con hook personalizado
- **Iconos**: Material Design Icons

## 🎨 Características de Diseño

- **Interfaz moderna** y responsive
- **Tema personalizado** con paleta de colores BookHub
- **Animaciones fluidas** en todas las interacciones
- **Diseño móvil-first** con navegación adaptativa
- **Iconografía consistente** de Material Design
- **Trazados de colores suaves** distribuidos estratégicamente
- **Gradientes modernos** y efectos de profundidad
- **Transiciones suaves** entre estados y componentes

## 📱 Páginas Principales

### 🏠 Página de Inicio
- Barra de búsqueda centrada y prominente
- Resultados en cards con portada, título y autor
- **Libros del 2025 destacados** con badges especiales
- Filtrado en tiempo real por título, autor o categoría
- Botones de favorito y compra en cada libro

### 📚 Mi Biblioteca
- Vista tipo estantería con organización por tabs
- Libros comprados, favoritos y colecciones
- Creación y gestión de colecciones personalizadas
- Colores personalizables para cada colección

### 👤 Mi Perfil
- **Información personal** editable (nombre, email, teléfono, dirección)
- **Historial de compras** con vista de tarjetas
- **Lista de deseos** organizada y accesible
- **Servicio al cliente** con formularios de contacto
- **Configuraciones de seguridad** y cambio de contraseña
- **Gestión de tarjetas de regalo** con códigos y saldos

### 🛒 Carrito de Compras
- Gestión de cantidades y eliminación de items
- Cálculo automático de subtotal, IVA y total
- Proceso de pago paso a paso
- Integración simulada con métodos de pago

### ⚙️ Panel de Administración
- Gestión completa de libros (CRUD)
- Estadísticas del catálogo
- Interfaz exclusiva para usuarios admin
- Validaciones y notificaciones

## 🎯 Roles de Usuario

### 👤 Usuario Normal
- Explorar catálogo de libros
- Agregar libros a favoritos
- Comprar libros electrónicos
- Organizar biblioteca personal
- Crear colecciones personalizadas

### 👑 Administrador
- Todas las funcionalidades de usuario
- Gestión completa del catálogo
- Agregar, editar y eliminar libros
- Administrar autores y categorías
- Acceso a estadísticas del sistema

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd bookhub

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

### Acceso a la Aplicación
- **URL de desarrollo**: http://localhost:5173

#### 🎯 Credenciales Recomendadas para Pruebas:
- **Admin**: `demo` / `demo` - Acceso completo a todas las funcionalidades
- **Usuario**: `usuario` / `123` - Acceso básico para explorar la plataforma

#### 👑 Usuarios Administradores:
- **Demo Admin**: demo / demo
- **Test Admin**: test / test
- **Admin Principal**: admin@bookhub.com / admin123

#### 👤 Usuarios Normales:
- **Demo User**: usuario / 123
- **Test User**: user / user
- **Usuario Principal**: user@bookhub.com / user123

> 💡 **Recomendado**: Usar `demo / demo` para probar todas las funcionalidades administrativas

## 🔧 Estructura del Proyecto

```
src/
├── components/
│   ├── auth/          # Autenticación y login
│   ├── home/          # Página principal
│   ├── library/       # Biblioteca personal
│   ├── profile/       # Sistema de perfil completo
│   ├── admin/         # Panel de administración
│   ├── cart/          # Carrito de compras
│   └── navigation/    # Navegación principal
├── data/              # Datos mock y simulados
├── App.jsx            # Componente principal
└── main.jsx           # Punto de entrada
```

## 🎨 Personalización

### Temas y Colores
- Paleta principal: Azul (#667eea) y Púrpura (#764ba2)
- Colores de fondo: Gris claro (#f8fafc)
- Tipografía: Inter + Roboto

### Componentes Reutilizables
- Cards de libros con animaciones
- Formularios con validaciones
- Modales y diálogos
- Navegación responsive

## 📊 Funcionalidades Técnicas

### Estado de la Aplicación
- Gestión centralizada con React Hooks
- Persistencia en localStorage
- Sincronización entre componentes

### Enrutamiento
- Navegación SPA con React Router
- Protección de rutas por rol
- Redirecciones automáticas

### Responsividad
- Diseño mobile-first
- Breakpoints de Material-UI
- Navegación adaptativa (drawer móvil)

## 🔮 Próximas Funcionalidades

- [x] ✅ Sistema de perfil completo implementado
- [x] ✅ Libros del 2025 con portadas originales
- [x] ✅ Gestión avanzada de tarjetas de regalo
- [ ] Integración con backend real
- [ ] Sistema de reseñas y calificaciones
- [ ] Recomendaciones personalizadas
- [ ] Modo offline con PWA
- [ ] Exportación de biblioteca
- [ ] Sincronización entre dispositivos

## 🤝 Contribución

1. Fork del proyecto
2. Crear rama para nueva funcionalidad
3. Commit de cambios
4. Push a la rama
5. Crear Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

Desarrollado con ❤️ para la gestión digital de bibliotecas personales.

---

**BookHub** - Transformando la forma en que organizas y disfrutas de tus libros digitales.

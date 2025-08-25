import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

// Componentes
import Login from './components/auth/Login';
import HomePage from './components/home/HomePage';
import PersonalLibrary from './components/library/PersonalLibrary';
import BookManagement from './components/admin/BookManagement';
import ShoppingCart from './components/cart/ShoppingCart';
import Navigation from './components/navigation/Navigation';
import UserProfile from './components/profile/UserProfile';

// Datos mock
import { mockBooks, mockAuthors, mockCategories } from './data/mockData';

// Hooks personalizados
import { useCart } from './hooks/useCart';

// Crear tema personalizado
const theme = createTheme({
  palette: {
    primary: {
      main: '#3f51b5',
      light: '#757de8',
      dark: '#002984',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff6f00',
      light: '#ffa040',
      dark: '#c43e00',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    success: {
      main: '#4caf50',
      light: '#81c784',
      dark: '#388e3c',
    },
    warning: {
      main: '#ff9800',
      light: '#ffb74d',
      dark: '#f57c00',
    },
    error: {
      main: '#f44336',
      light: '#e57373',
      dark: '#d32f2f',
    },
    info: {
      main: '#2196f3',
      light: '#64b5f6',
      dark: '#1976d2',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      color: '#1a1a1a',
    },
    h2: {
      fontWeight: 600,
      color: '#1a1a1a',
    },
    h3: {
      fontWeight: 600,
      color: '#1a1a1a',
    },
    h4: {
      fontWeight: 600,
      color: '#1a1a1a',
    },
    h5: {
      fontWeight: 600,
      color: '#1a1a1a',
    },
    h6: {
      fontWeight: 600,
      color: '#1a1a1a',
    },
    body1: {
      color: '#424242',
    },
    body2: {
      color: '#616161',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
          },
        },
        contained: {
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
          },
        },
      },
    },
  },
  shape: {
    borderRadius: 12,
  },
});

function App() {
  // Estados principales
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState(mockBooks);
  const [favoriteBooks, setFavoriteBooks] = useState([]);
  const [purchasedBooks, setPurchasedBooks] = useState([]);
  const [collections, setCollections] = useState([]);

  // Hook personalizado para el carrito
  const {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartSummary
  } = useCart([]);

  // Verificar si hay usuario en localStorage al cargar
  useEffect(() => {
    const savedUser = localStorage.getItem('bookhub_user');
    const savedBooks = localStorage.getItem('bookhub_books');
    const savedCart = localStorage.getItem('bookhub_cart');
    const savedFavorites = localStorage.getItem('bookhub_favorites');
    const savedPurchased = localStorage.getItem('bookhub_purchased');
    const savedCollections = localStorage.getItem('bookhub_collections');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
    }
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    if (savedFavorites) {
      setFavoriteBooks(JSON.parse(savedFavorites));
    }
    if (savedPurchased) {
      setPurchasedBooks(JSON.parse(savedPurchased));
    }
    if (savedCollections) {
      setCollections(JSON.parse(savedCollections));
    }
  }, []);

  // Guardar usuario en localStorage cuando cambie
  useEffect(() => {
    if (user) {
      localStorage.setItem('bookhub_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('bookhub_user');
    }
  }, [user]);

  // Persistir cambios en localStorage
  useEffect(() => {
    localStorage.setItem('bookhub_books', JSON.stringify(books));
  }, [books]);

  // Persistir carrito en localStorage usando el hook personalizado
  useEffect(() => {
    if (cartItems.length > 0) {
      localStorage.setItem('bookhub_cart', JSON.stringify(cartItems));
    } else {
      localStorage.removeItem('bookhub_cart');
    }
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('bookhub_favorites', JSON.stringify(favoriteBooks));
  }, [favoriteBooks]);

  useEffect(() => {
    localStorage.setItem('bookhub_purchased', JSON.stringify(purchasedBooks));
  }, [collections]);

  // Función de login
  const handleLogin = (userData) => {
    // Buscar usuario en la lista de usuarios mock
    const foundUser = mockUsers.find(user => 
      user.email === userData.email && user.password === userData.password
    );
    
    if (foundUser) {
      setUser({
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role
      });
    } else {
      // Fallback para usuarios que no están en la lista mock
      setUser(userData);
    }
  };

  // Función de registro
  const handleRegister = (userData) => {
    setUser(userData);
  };

  // Función de logout
  const handleLogout = () => {
    setUser(null);
    clearCart();
    setFavoriteBooks([]);
    // Limpiar localStorage
    localStorage.removeItem('bookhub_user');
    localStorage.removeItem('bookhub_cart');
    localStorage.removeItem('bookhub_favorites');
  };

  // Funciones del carrito usando el hook personalizado
  const handleAddToCart = (book) => {
    addToCart(book);
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    updateQuantity(itemId, newQuantity);
  };

  const handleRemoveFromCart = (itemId) => {
    removeFromCart(itemId);
  };

  const handleClearCart = () => {
    clearCart();
  };

  const handleCheckout = (items) => {
    // Agregar libros comprados a la biblioteca
    const newPurchasedBooks = items.map(item => ({
      ...item,
      purchaseDate: new Date().toISOString(),
      id: `purchased_${Date.now()}_${item.id}`
    }));
    setPurchasedBooks([...purchasedBooks, ...newPurchasedBooks]);
  };

  // Funciones de favoritos
  const handleToggleFavorite = (bookId) => {
    const book = books.find(b => b.id === bookId);
    if (favoriteBooks.find(fb => fb.id === bookId)) {
      setFavoriteBooks(favoriteBooks.filter(fb => fb.id !== bookId));
      setBooks(books.map(b => 
        b.id === bookId ? { ...b, isFavorite: false } : b
      ));
    } else {
      setFavoriteBooks([...favoriteBooks, { ...book, isFavorite: true }]);
      setBooks(books.map(b => 
        b.id === bookId ? { ...b, isFavorite: true } : b
      ));
    }
  };

  // Funciones de gestión de libros (admin)
  const handleAddBook = (bookData) => {
    const newBook = {
      ...bookData,
      id: Date.now().toString(),
      isFavorite: false
    };
    setBooks([...books, newBook]);
  };

  const handleEditBook = (bookId, bookData) => {
    setBooks(books.map(book =>
      book.id === bookId ? { ...book, ...bookData } : book
    ));
  };

  const handleDeleteBook = (bookId) => {
    setBooks(books.filter(book => book.id !== bookId));
    setFavoriteBooks(favoriteBooks.filter(book => book.id !== bookId));
    removeFromCart(bookId);
  };

  // Funciones de colecciones
  const handleCreateCollection = (collectionData) => {
    const newCollection = {
      ...collectionData,
      id: Date.now().toString(),
      books: []
    };
    setCollections([...collections, newCollection]);
  };

  const handleEditCollection = (collectionId, collectionData) => {
    setCollections(collections.map(collection =>
      collection.id === collectionId 
        ? { ...collection, ...collectionData }
        : collection
    ));
  };

  const handleDeleteCollection = (collectionId) => {
    setCollections(collections.filter(collection => collection.id !== collectionId));
  };



  // Renderizar login si no hay usuario
  if (!user) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Login onLogin={handleLogin} onRegister={handleRegister} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navigation
            user={user}
            cartItemCount={cartItems.length}
            onLogout={handleLogout}
          />
          
          <Box component="main" sx={{ flexGrow: 1 }}>
            <AnimatePresence mode="wait">
              <Routes>
                <Route 
                  path="/" 
                  element={
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <HomePage
                        books={books}
                        onToggleFavorite={handleToggleFavorite}
                        onAddToCart={handleAddToCart}
                        user={user}
                        onLogout={handleLogout}
                      />
                    </motion.div>
                  } 
                />
                
                <Route 
                  path="/library" 
                  element={
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <PersonalLibrary
                        user={user}
                        purchasedBooks={purchasedBooks}
                        favoriteBooks={favoriteBooks}
                        collections={collections}
                        onCreateCollection={handleCreateCollection}
                        onEditCollection={handleEditCollection}
                        onDeleteCollection={handleDeleteCollection}
                      />
                    </motion.div>
                  } 
                />
                
                <Route 
                  path="/cart" 
                  element={
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ShoppingCart
                        cartItems={cartItems}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemoveItem={handleRemoveFromCart}
                        onClearCart={handleClearCart}
                        onCheckout={handleCheckout}
                      />
                    </motion.div>
                  } 
                />
                
                <Route 
                  path="/profile" 
                  element={
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <UserProfile
                        user={user}
                        books={books}
                        favorites={favoriteBooks}
                        purchasedBooks={purchasedBooks}
                        onLogout={handleLogout}
                      />
                    </motion.div>
                  } 
                />
                
                <Route 
                  path="/admin/books" 
                  element={
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <BookManagement
                        books={books}
                        authors={mockAuthors}
                        categories={mockCategories}
                        onAddBook={handleAddBook}
                        onEditBook={handleEditBook}
                        onDeleteBook={handleDeleteBook}
                        user={user}
                      />
                    </motion.div>
                  } 
                />
                
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  InputAdornment,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Chip,
  Container,
  IconButton,
  Tooltip,
  Tabs,
  Tab,
  Divider,
  CircularProgress,
  Alert,
  Snackbar,
  Paper
} from '@mui/material';
import {
  Search as SearchIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ShoppingCart as ShoppingCartIcon,
  TrendingUp as TrendingUpIcon,
  NewReleases as NewReleasesIcon,
  Category as CategoryIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { googleBooksApi } from '../../services/googleBooksApi';

const HomePage = ({ 
  books, 
  onToggleFavorite, 
  onAddToCart, 
  user, 
  onLogout 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBooks, setFilteredBooks] = useState(books);
  const [googleBooks, setGoogleBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [searchSource, setSearchSource] = useState('local'); // 'local' o 'google'
  const [cartNotification, setCartNotification] = useState({
    open: false,
    message: '',
    book: null
  });

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredBooks(books);
    } else {
      const filtered = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBooks(filtered);
    }
  }, [searchTerm, books]);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.trim() === '') {
      setFilteredBooks(books);
      setGoogleBooks([]);
      setSearchSource('local');
      return;
    }

    // Búsqueda local
    const filtered = books.filter(book =>
      book.title.toLowerCase().includes(value.toLowerCase()) ||
      book.author.toLowerCase().includes(value.toLowerCase()) ||
      book.category.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredBooks(filtered);

    // Búsqueda en Google Books si hay término de búsqueda
    if (value.trim().length > 2) {
      setIsLoading(true);
      setSearchError('');
      try {
        const results = await googleBooksApi.searchBooks(value, 10);
        setGoogleBooks(results);
        setSearchSource('google');
      } catch (error) {
        setSearchError('Error al buscar en Google Books');
        setSearchSource('local');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleAddToCart = (book) => {
    onAddToCart(book);
    setCartNotification({
      open: true,
      message: `"${book.title}" agregado al carrito`,
      book: book
    });
    
    // Cerrar notificación automáticamente después de 3 segundos
    setTimeout(() => {
      setCartNotification({ open: false, message: '', book: null });
    }, 3000);
  };

  const getDisplayBooks = () => {
    if (searchTerm.trim() === '') {
      // Mostrar libros según la pestaña activa
      switch (activeTab) {
        case 0: // Novedades 2025
          return books.filter(book => book.year === 2025);
        case 1: // Clásicos
          return books.filter(book => book.year < 2024);
        case 2: // Google Books
          return googleBooks.length > 0 ? googleBooks : [];
        default:
          return books;
      }
    }
    return searchSource === 'google' ? googleBooks : filteredBooks;
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: `
        linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)),
        url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&h=1080&fit=crop&crop=center') 
        center center / cover no-repeat fixed
      `,
      position: 'relative',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(240, 240, 240, 0.05) 100%)',
        pointerEvents: 'none',
        zIndex: 0
      }
    }}>
      {/* Contenido principal con z-index para estar sobre el overlay */}
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, rgba(63, 81, 181, 0.95) 0%, rgba(117, 125, 232, 0.95) 100%)',
            color: 'white',
            py: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            position: 'relative',
            overflow: 'hidden',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
              borderRadius: '50%',
              transform: 'translate(50%, -50%)'
            }}
          />
          <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography 
                variant="h3" 
                component="h1"
                sx={{ 
                  fontWeight: 700,
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                📚 BookHub
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 500 }}>
                  Bienvenido, {user?.name || user?.email}
                </Typography>
                <Button 
                  variant="outlined" 
                  color="inherit"
                  onClick={onLogout}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.5)',
                    color: 'white',
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255,255,255,0.1)'
                    }
                  }}
                >
                  Cerrar Sesión
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* Pestañas de navegación */}
        <Container maxWidth="lg" sx={{ mt: 3 }}>
          <Box sx={{ 
            borderBottom: 1, 
            borderColor: 'divider',
            background: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '12px 12px 0 0',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <Tabs 
              value={activeTab} 
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                '& .MuiTab-root': {
                  minHeight: 48,
                  fontSize: '1rem',
                  fontWeight: 600
                }
              }}
            >
              <Tab 
                icon={<TrendingUpIcon />} 
                label="Novedades 2025" 
                sx={{ color: '#ff6f00' }}
              />
              <Tab 
                icon={<CategoryIcon />} 
                label="Clásicos" 
                sx={{ color: '#3f51b5' }}
              />
              <Tab 
                icon={<NewReleasesIcon />} 
                label="Google Books" 
                sx={{ color: '#4caf50' }}
              />
            </Tabs>
          </Box>
        </Container>

        {/* Barra de búsqueda centrada */}
        <Container maxWidth="md" sx={{ py: 8, position: 'relative' }}>
          {/* Trazado de color suave superior */}
          <Box sx={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '200px',
            height: '3px',
            background: 'linear-gradient(90deg, transparent 0%, #ff6f00 50%, transparent 100%)',
            borderRadius: '2px',
            opacity: 0.6
          }} />
          
          {/* Trazado de color suave inferior */}
          <Box sx={{
            position: 'absolute',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '150px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent 0%, #3f51b5 50%, transparent 100%)',
            borderRadius: '2px',
            opacity: 0.5
          }} />
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Typography 
                variant="h2" 
                component="h2" 
                gutterBottom
                sx={{ 
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #3f51b5 0%, #ff6f00 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 3
                }}
              >
                Descubre tu próximo libro favorito
              </Typography>
              <Typography 
                variant="h5" 
                color="textSecondary" 
                gutterBottom
                sx={{ mb: 4, fontWeight: 400 }}
              >
                Explora miles de títulos en nuestra biblioteca digital
              </Typography>
            </motion.div>
          </Box>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <TextField
              fullWidth
              placeholder="🔍 Buscar por título, autor o categoría..."
              value={searchTerm}
              onChange={handleSearch}
              variant="outlined"
              size="large"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 28, color: 'primary.main' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 4,
                  fontSize: '1.2rem',
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': {
                      borderColor: 'primary.main',
                      borderWidth: '2px',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: 'secondary.main',
                      borderWidth: '2px',
                    },
                  },
                }
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                  bgcolor: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                    transform: 'translateY(-2px)',
                  },
                  '&.Mui-focused': {
                    boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
                  }
                }
              }}
            />
          </motion.div>
        </Container>

        {/* Resultados de búsqueda */}
        <Container maxWidth="lg" sx={{ pb: 6 }}>
          <Box sx={{
            background: 'rgba(255, 255, 255, 0.8)',
            borderRadius: 3,
            p: 3,
            backdropFilter: 'blur(15px)',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
          }}>
          {/* Trazados de colores suaves */}
          <Box sx={{ 
            position: 'relative', 
            mb: 4,
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #ff6f00 0%, #3f51b5 50%, #4caf50 100%)',
              borderRadius: '2px',
              opacity: 0.7
            }
          }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 0 }}>
              {searchTerm ? `Resultados para "${searchTerm}"` : 'Libros destacados'}
              <Chip 
                label={`${getDisplayBooks().length} libros`} 
                color="primary" 
                size="small" 
                sx={{ ml: 2 }}
              />
            </Typography>
            
            {!searchTerm && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip 
                  label="Novedades 2025" 
                  color="warning" 
                  variant="outlined"
                  icon={<TrendingUpIcon />}
                  sx={{ fontWeight: 600 }}
                />
                <Chip 
                  label="Clásicos" 
                  color="primary" 
                  variant="outlined"
                  icon={<CategoryIcon />}
                  sx={{ fontWeight: 600 }}
                />
                <Chip 
                  label="Google Books" 
                  color="success" 
                  variant="outlined"
                  icon={<NewReleasesIcon />}
                  sx={{ fontWeight: 600 }}
                />
              </Box>
            )}
          </Box>

          {/* Indicadores de estado */}
          {isLoading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
              <CircularProgress />
            </Box>
          )}
          {searchError && (
            <Alert severity="warning" sx={{ mb: 2 }}>
              {searchError}
            </Alert>
          )}

        <AnimatePresence>
          <Grid container spacing={3}>
            {getDisplayBooks().map((book, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={book.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                                     <Card
                     sx={{
                       height: '100%',
                       display: 'flex',
                       flexDirection: 'column',
                       transition: 'all 0.3s ease',
                       position: 'relative',
                       overflow: 'hidden',
                       background: 'rgba(255, 255, 255, 0.95)',
                       backdropFilter: 'blur(10px)',
                       border: '1px solid rgba(255, 255, 255, 0.3)',
                       '&:hover': {
                         transform: 'translateY(-8px)',
                         boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                         background: 'rgba(255, 255, 255, 0.98)',
                         '& .book-cover': {
                           transform: 'scale(1.05)',
                         },
                         '& .book-actions': {
                           opacity: 1,
                           transform: 'translateY(0)',
                         }
                       }
                     }}
                   >
                     <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                       <CardMedia
                         component="img"
                         height="250"
                         image={book.cover || `https://via.placeholder.com/300x400/3f51b5/ffffff?text=${book.title.charAt(0)}`}
                         alt={book.title}
                         className="book-cover"
                         sx={{ 
                           objectFit: 'cover',
                           transition: 'transform 0.3s ease'
                         }}
                       />
                                               <Box
                          className="book-actions"
                          sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'rgba(0,0,0,0.7)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 2,
                            opacity: 0,
                            transform: 'translateY(20px)',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            startIcon={<ShoppingCartIcon />}
                            onClick={() => handleAddToCart(book)}
                            sx={{ 
                              borderRadius: 2,
                              textTransform: 'none',
                              fontWeight: 600
                            }}
                          >
                            Agregar al Carrito
                          </Button>
                        </Box>
                      </Box>
                      
                      {/* Badge para libros del 2025 */}
                      {book.year === 2025 && (
                        <Box
                          sx={{
                            position: 'absolute',
                            top: 16,
                            left: 16,
                            zIndex: 2
                          }}
                        >
                          <Chip
                            label="2025"
                            color="secondary"
                            size="small"
                            sx={{
                              fontWeight: 700,
                              fontSize: '0.75rem',
                              background: 'linear-gradient(135deg, #ff6f00 0%, #ffa040 100%)',
                              color: 'white',
                              boxShadow: '0 2px 8px rgba(255, 111, 0, 0.3)'
                            }}
                          />
                        </Box>
                      )}
                      
                                             <CardContent sx={{ flexGrow: 1, p: 3 }}>
                         <Typography 
                           variant="h6" 
                           component="h3" 
                           gutterBottom 
                           noWrap
                           sx={{ 
                             fontWeight: 600,
                             color: '#1a1a1a',
                             mb: 1,
                             textShadow: '0 1px 2px rgba(255, 255, 255, 0.8)'
                           }}
                         >
                           {book.title}
                         </Typography>
                        <Typography 
                          variant="body2" 
                          color="textSecondary" 
                          gutterBottom
                          sx={{ mb: 2, fontStyle: 'italic' }}
                        >
                          Por {book.author}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                          <Chip 
                            label={book.category} 
                            size="small" 
                            color="secondary" 
                            sx={{ 
                              fontWeight: 600,
                              borderRadius: 2
                            }}
                          />
                          {book.year && (
                            <Chip 
                              label={book.year} 
                              size="small" 
                              color="primary" 
                              variant="outlined"
                              sx={{ 
                                fontWeight: 600,
                                borderRadius: 2
                              }}
                            />
                          )}
                        </Box>
                        
                        <Typography 
                          variant="h5" 
                          color="primary" 
                          fontWeight="bold"
                          sx={{ 
                            fontSize: '1.5rem',
                            textShadow: '0 1px 2px rgba(0,0,0,0.1)'
                          }}
                        >
                          ${book.price}
                        </Typography>
                      </CardContent>
                     <CardActions sx={{ justifyContent: 'space-between', p: 3, pt: 0 }}>
                       <Tooltip title={book.isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}>
                         <IconButton
                           onClick={() => onToggleFavorite(book.id)}
                           color="error"
                           size="large"
                           sx={{
                             '&:hover': {
                               transform: 'scale(1.1)',
                               backgroundColor: 'rgba(244, 67, 54, 0.1)'
                             }
                           }}
                         >
                           {book.isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                         </IconButton>
                       </Tooltip>
                       <Button
                         variant="outlined"
                         color="primary"
                         size="medium"
                         startIcon={<ShoppingCartIcon />}
                         onClick={() => handleAddToCart(book)}
                         sx={{
                           borderRadius: 2,
                           textTransform: 'none',
                           fontWeight: 600,
                           borderWidth: 2,
                           '&:hover': {
                             borderWidth: 2,
                             transform: 'scale(1.05)'
                           }
                         }}
                       >
                         Comprar
                       </Button>
                     </CardActions>
                   </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </AnimatePresence>

                 {getDisplayBooks().length === 0 && searchTerm && (
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5 }}
           >
             <Box sx={{ 
               textAlign: 'center', 
               py: 8,
               background: 'rgba(255, 255, 255, 0.95)',
               borderRadius: 4,
               mx: 2,
               backdropFilter: 'blur(10px)',
               border: '1px solid rgba(255, 255, 255, 0.3)',
               boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
             }}>
               <Typography variant="h5" color="textSecondary" gutterBottom sx={{ mb: 2 }}>
                 🔍 No se encontraron resultados para "{searchTerm}"
               </Typography>
               <Typography variant="body1" color="textSecondary" sx={{ mb: 3 }}>
                 Intenta con otros términos de búsqueda o explora nuestras categorías
               </Typography>
               <Button
                 variant="outlined"
                 color="primary"
                 onClick={() => setSearchTerm('')}
                 sx={{ borderRadius: 2 }}
               >
                 Limpiar Búsqueda
               </Button>
             </Box>
                      </motion.div>
         )}
           </Box>
         </Container>

       {/* Notificación de carrito */}
       <Snackbar
         open={cartNotification.open}
         autoHideDuration={3000}
         onClose={() => setCartNotification({ open: false, message: '', book: null })}
         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
       >
         <Paper
           elevation={6}
           sx={{
             p: 2,
             minWidth: 300,
             background: 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)',
             color: 'white',
             borderRadius: 2
           }}
         >
           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
             <ShoppingCartIcon sx={{ color: 'white' }} />
             <Box>
               <Typography variant="body1" sx={{ fontWeight: 600 }}>
                 {cartNotification.message}
               </Typography>
               {cartNotification.book && (
                 <Typography variant="caption" sx={{ opacity: 0.9 }}>
                   ${cartNotification.book.price} • {cartNotification.book.author}
                 </Typography>
               )}
             </Box>
           </Box>
         </Paper>
       </Snackbar>
       </Box>
     </Box>
   );
 };

export default HomePage;

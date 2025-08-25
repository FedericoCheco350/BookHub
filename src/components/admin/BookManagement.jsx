import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Container,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Tooltip,
  Fab,
  Alert,
  Snackbar
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const BookManagement = ({ 
  books, 
  authors, 
  categories,
  onAddBook, 
  onEditBook, 
  onDeleteBook,
  user 
}) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    category: '',
    price: '',
    description: '',
    cover: '',
    isbn: ''
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  // Verificar si el usuario es admin
  if (user?.role !== 'admin') {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" color="error" gutterBottom>
          Acceso Denegado
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Solo los administradores pueden acceder a esta sección.
        </Typography>
      </Box>
    );
  }

  const handleOpenDialog = (book = null) => {
    if (book) {
      setEditingBook(book);
      setBookForm({
        title: book.title,
        author: book.author,
        category: book.category,
        price: book.price.toString(),
        description: book.description || '',
        cover: book.cover || '',
        isbn: book.isbn || ''
      });
    } else {
      setEditingBook(null);
      setBookForm({
        title: '',
        author: '',
        category: '',
        price: '',
        description: '',
        cover: '',
        isbn: ''
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingBook(null);
    setBookForm({
      title: '',
      author: '',
      category: '',
      price: '',
      description: '',
      cover: '',
      isbn: ''
    });
  };

  const handleSubmit = () => {
    if (!bookForm.title || !bookForm.author || !bookForm.category || !bookForm.price) {
      setSnackbar({
        open: true,
        message: 'Por favor completa todos los campos obligatorios',
        severity: 'error'
      });
      return;
    }

    const bookData = {
      ...bookForm,
      price: parseFloat(bookForm.price),
      id: editingBook ? editingBook.id : Date.now().toString()
    };

    if (editingBook) {
      onEditBook(editingBook.id, bookData);
      setSnackbar({
        open: true,
        message: 'Libro actualizado exitosamente',
        severity: 'success'
      });
    } else {
      onAddBook(bookData);
      setSnackbar({
        open: true,
        message: 'Libro agregado exitosamente',
        severity: 'success'
      });
    }

    handleCloseDialog();
  };

  const handleDeleteBook = (bookId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este libro?')) {
      onDeleteBook(bookId);
      setSnackbar({
        open: true,
        message: 'Libro eliminado exitosamente',
        severity: 'success'
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 3,
          boxShadow: 3
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h4" component="h1" gutterBottom>
            Gestión de Libros
          </Typography>
          <Typography variant="body1">
            Administra el catálogo de libros de BookHub
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Estadísticas */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ textAlign: 'center', py: 2 }}>
              <Typography variant="h4" color="primary">
                {books.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Total de Libros
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ textAlign: 'center', py: 2 }}>
              <Typography variant="h4" color="secondary">
                {authors.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Autores
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ textAlign: 'center', py: 2 }}>
              <Typography variant="h4" color="success.main">
                {categories.length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Categorías
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ textAlign: 'center', py: 2 }}>
              <Typography variant="h4" color="warning.main">
                {books.filter(book => book.price > 20).length}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Premium
              </Typography>
            </Card>
          </Grid>
        </Grid>

        {/* Lista de libros */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" gutterBottom>
            Catálogo de Libros
          </Typography>
        </Box>

        <AnimatePresence>
          <Grid container spacing={3}>
            {books.map((book, index) => (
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
                      '&:hover': {
                        boxShadow: 6,
                      }
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={book.cover || `https://via.placeholder.com/300x400/667eea/ffffff?text=${book.title.charAt(0)}`}
                      alt={book.title}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" component="h3" gutterBottom noWrap>
                        {book.title}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        Por {book.author}
                      </Typography>
                      <Chip 
                        label={book.category} 
                        size="small" 
                        color="secondary" 
                        sx={{ mb: 1 }}
                      />
                      <Typography variant="h6" color="primary" fontWeight="bold">
                        ${book.price}
                      </Typography>
                      {book.description && (
                        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                          {book.description.length > 100 
                            ? `${book.description.substring(0, 100)}...` 
                            : book.description
                          }
                        </Typography>
                      )}
                    </CardContent>
                    <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
                      <Box>
                        <Tooltip title="Editar libro">
                          <IconButton
                            size="small"
                            onClick={() => handleOpenDialog(book)}
                            color="primary"
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Eliminar libro">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDeleteBook(book.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<EditIcon />}
                        onClick={() => handleOpenDialog(book)}
                      >
                        Editar
                      </Button>
                    </CardActions>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </AnimatePresence>

        {/* Botón flotante para agregar libro */}
        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={() => handleOpenDialog()}
        >
          <AddIcon />
        </Fab>
      </Container>

      {/* Dialog para agregar/editar libro */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingBook ? 'Editar Libro' : 'Nuevo Libro'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Título del libro"
                value={bookForm.title}
                onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Autor"
                value={bookForm.author}
                onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Categoría</InputLabel>
                <Select
                  value={bookForm.category}
                  label="Categoría"
                  onChange={(e) => setBookForm({ ...bookForm, category: e.target.value })}
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Precio"
                type="number"
                value={bookForm.price}
                onChange={(e) => setBookForm({ ...bookForm, price: e.target.value })}
                required
                InputProps={{
                  startAdornment: <Typography sx={{ mr: 1 }}>$</Typography>,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Descripción"
                value={bookForm.description}
                onChange={(e) => setBookForm({ ...bookForm, description: e.target.value })}
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="URL de la portada"
                value={bookForm.cover}
                onChange={(e) => setBookForm({ ...bookForm, cover: e.target.value })}
                placeholder="https://ejemplo.com/portada.jpg"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="ISBN"
                value={bookForm.isbn}
                onChange={(e) => setBookForm({ ...bookForm, isbn: e.target.value })}
                placeholder="978-0-000000-0-0"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} startIcon={<CancelIcon />}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            startIcon={<SaveIcon />}
          >
            {editingBook ? 'Actualizar' : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar para notificaciones */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default BookManagement;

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
  Tabs,
  Tab,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  Tooltip,
  Divider,
  Paper
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Favorite as FavoriteIcon,
  Bookmark as BookmarkIcon,
  Collections as CollectionsIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const PersonalLibrary = ({ 
  user, 
  purchasedBooks, 
  favoriteBooks, 
  collections,
  onCreateCollection,
  onEditCollection,
  onDeleteCollection,
  onAddToCollection,
  onRemoveFromCollection
}) => {
  const [tabValue, setTabValue] = useState(0);
  const [openCollectionDialog, setOpenCollectionDialog] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  const [collectionForm, setCollectionForm] = useState({
    name: '',
    description: '',
    color: '#667eea'
  });

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleOpenCollectionDialog = (collection = null) => {
    if (collection) {
      setEditingCollection(collection);
      setCollectionForm({
        name: collection.name,
        description: collection.description,
        color: collection.color
      });
    } else {
      setEditingCollection(null);
      setCollectionForm({
        name: '',
        description: '',
        color: '#667eea'
      });
    }
    setOpenCollectionDialog(true);
  };

  const handleCloseCollectionDialog = () => {
    setOpenCollectionDialog(false);
    setEditingCollection(null);
    setCollectionForm({
      name: '',
      description: '',
      color: '#667eea'
    });
  };

  const handleSubmitCollection = () => {
    if (editingCollection) {
      onEditCollection(editingCollection.id, collectionForm);
    } else {
      onCreateCollection(collectionForm);
    }
    handleCloseCollectionDialog();
  };

  const renderBookCard = (book, showActions = true) => (
    <motion.div
      key={book.id}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          '&:hover': {
            boxShadow: 6,
          }
        }}
      >
        <CardMedia
          component="img"
          height="180"
          image={book.cover || `https://via.placeholder.com/300x400/667eea/ffffff?text=${book.title.charAt(0)}`}
          alt={book.title}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ flexGrow: 1, p: 2 }}>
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
          {book.purchaseDate && (
            <Typography variant="caption" color="textSecondary" display="block">
              Comprado: {new Date(book.purchaseDate).toLocaleDateString()}
            </Typography>
          )}
        </CardContent>
        {showActions && (
          <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
            <Box>
              <Tooltip title="Agregar a colección">
                <IconButton
                  size="small"
                  onClick={() => {/* Lógica para agregar a colección */}}
                >
                  <BookmarkIcon />
                </IconButton>
              </Tooltip>
            </Box>
            <Button
              variant="outlined"
              size="small"
              startIcon={<CollectionsIcon />}
            >
              Leer
            </Button>
          </CardActions>
        )}
      </Card>
    </motion.div>
  );

  const renderCollection = (collection) => (
    <motion.div
      key={collection.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Paper
        elevation={2}
        sx={{
          p: 3,
          mb: 3,
          borderLeft: `4px solid ${collection.color}`,
          '&:hover': {
            boxShadow: 4,
          }
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h5" component="h3" gutterBottom>
              {collection.name}
            </Typography>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              {collection.description}
            </Typography>
            <Chip 
              label={`${collection.books?.length || 0} libros`} 
              size="small" 
              color="primary"
            />
          </Box>
          <Box>
            <IconButton
              size="small"
              onClick={() => handleOpenCollectionDialog(collection)}
              sx={{ mr: 1 }}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              size="small"
              color="error"
              onClick={() => onDeleteCollection(collection.id)}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        </Box>
        
        {collection.books && collection.books.length > 0 ? (
          <Grid container spacing={2}>
            {collection.books.map(book => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={book.id}>
                {renderBookCard(book, false)}
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" color="textSecondary">
              Esta colección está vacía. Agrega algunos libros para empezar.
            </Typography>
          </Box>
        )}
      </Paper>
    </motion.div>
  );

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
            Mi Biblioteca
          </Typography>
          <Typography variant="body1">
            Organiza y disfruta de tu colección personal de libros
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Tabs de navegación */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label={`Libros Comprados (${purchasedBooks.length})`} />
            <Tab label={`Favoritos (${favoriteBooks.length})`} />
            <Tab label={`Colecciones (${collections.length})`} />
          </Tabs>
        </Box>

        {/* Contenido de las tabs */}
        <AnimatePresence mode="wait">
          {tabValue === 0 && (
            <motion.div
              key="purchased"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Box sx={{ mb: 3 }}>
                <Typography variant="h5" gutterBottom>
                  Libros Comprados
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Accede a todos los libros que has adquirido
                </Typography>
              </Box>
              
              {purchasedBooks.length > 0 ? (
                <Grid container spacing={3}>
                  {purchasedBooks.map(book => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={book.id}>
                      {renderBookCard(book)}
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant="h6" color="textSecondary" gutterBottom>
                    Aún no has comprado ningún libro
                  </Typography>
                  <Typography variant="body1" color="textSecondary">
                    Explora nuestro catálogo y encuentra tu próximo libro favorito
                  </Typography>
                </Box>
              )}
            </motion.div>
          )}

          {tabValue === 1 && (
            <motion.div
              key="favorites"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Box sx={{ mb: 3 }}>
                <Typography variant="h5" gutterBottom>
                  Libros Favoritos
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Tus libros marcados como favoritos
                </Typography>
              </Box>
              
              {favoriteBooks.length > 0 ? (
                <Grid container spacing={3}>
                  {favoriteBooks.map(book => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={book.id}>
                      {renderBookCard(book)}
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant="h6" color="textSecondary" gutterBottom>
                    No tienes libros favoritos
                  </Typography>
                  <Typography variant="body1" color="textSecondary">
                    Marca algunos libros como favoritos para verlos aquí
                  </Typography>
                </Box>
              )}
            </motion.div>
          )}

          {tabValue === 2 && (
            <motion.div
              key="collections"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                  <Typography variant="h5" gutterBottom>
                    Mis Colecciones
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Organiza tus libros en colecciones personalizadas
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => handleOpenCollectionDialog()}
                >
                  Nueva Colección
                </Button>
              </Box>
              
              {collections.length > 0 ? (
                collections.map(collection => renderCollection(collection))
              ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant="h6" color="textSecondary" gutterBottom>
                    No tienes colecciones creadas
                  </Typography>
                  <Typography variant="body1" color="textSecondary">
                    Crea tu primera colección para organizar mejor tus libros
                  </Typography>
                </Box>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Container>

      {/* Dialog para crear/editar colección */}
      <Dialog open={openCollectionDialog} onClose={handleCloseCollectionDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingCollection ? 'Editar Colección' : 'Nueva Colección'}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Nombre de la colección"
            value={collectionForm.name}
            onChange={(e) => setCollectionForm({ ...collectionForm, name: e.target.value })}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Descripción"
            value={collectionForm.description}
            onChange={(e) => setCollectionForm({ ...collectionForm, description: e.target.value })}
            margin="normal"
            multiline
            rows={3}
          />
          <TextField
            fullWidth
            label="Color de la colección"
            type="color"
            value={collectionForm.color}
            onChange={(e) => setCollectionForm({ ...collectionForm, color: e.target.value })}
            margin="normal"
            sx={{ '& input': { height: 60 } }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCollectionDialog}>Cancelar</Button>
          <Button onClick={handleSubmitCollection} variant="contained">
            {editingCollection ? 'Actualizar' : 'Crear'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PersonalLibrary;

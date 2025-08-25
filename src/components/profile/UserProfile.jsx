import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Badge
} from '@mui/material';
import {
  Person as PersonIcon,
  ShoppingBag as ShoppingBagIcon,
  Favorite as FavoriteIcon,
  Support as SupportIcon,
  Security as SecurityIcon,
  CardGiftcard as GiftIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  CreditCard as CreditCardIcon,
  History as HistoryIcon,
  Star as StarIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const UserProfile = ({ user, books, favorites, purchasedBooks, onLogout }) => {
  const [tabValue, setTabValue] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState('');
  
  // Foto de perfil predeterminada
  const getDefaultProfilePhoto = () => {
    // Foto predeterminada profesional
    return 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face';
  };
  
  // Estados para edición del perfil
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Usuario',
    email: user?.email || 'usuario@email.com',
    phone: '+34 600 000 000',
    address: 'Calle Principal 123, Madrid',
    birthDate: '1990-01-01'
  });

  // Estados para seguridad
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Estados para tarjetas de regalo
  const [giftCards, setGiftCards] = useState([
    { id: 1, code: 'BOOKHUB2025', amount: 50, status: 'active' },
    { id: 2, code: 'WELCOME2025', amount: 25, status: 'used' }
  ]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleEditProfile = () => {
    setEditMode(true);
  };

  const handleSaveProfile = () => {
    setEditMode(false);
    // Aquí se guardarían los cambios en el backend
  };

  const handleCancelEdit = () => {
    setProfileData({
      name: user?.name || 'Usuario',
      email: user?.email || 'usuario@email.com',
      phone: '+34 600 000 000',
      address: 'Calle Principal 123, Madrid',
      birthDate: '1990-01-01'
    });
    setEditMode(false);
  };

  const openSupportDialog = () => {
    setDialogType('support');
    setOpenDialog(true);
  };

  const openSecurityDialog = () => {
    setDialogType('security');
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setDialogType('');
    if (dialogType === 'security') {
      setSecurityData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    }
  };

  const handleSecuritySubmit = () => {
    // Aquí se procesaría el cambio de contraseña
    handleCloseDialog();
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index} style={{ padding: '20px 0' }}>
      {value === index && children}
    </div>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header del perfil */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #3f51b5 0%, #757de8 100%)', color: 'white' }}>
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={3} alignItems="center">
                                       <Grid item>
                         <Avatar
                           src={getDefaultProfilePhoto()}
                           sx={{ 
                             width: 100, 
                             height: 100, 
                             fontSize: '2rem',
                             bgcolor: 'rgba(255,255,255,0.2)',
                             border: '4px solid rgba(255,255,255,0.3)'
                           }}
                         >
                           {user?.name?.charAt(0) || 'U'}
                         </Avatar>
                       </Grid>
                <Grid item xs>
                  <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }}>
                    {user?.name || 'Mi Perfil'}
                  </Typography>
                  <Typography variant="h6" sx={{ opacity: 0.9 }}>
                    {user?.email}
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.8, mt: 1 }}>
                    Miembro desde 2024 • {user?.role === 'admin' ? 'Administrador' : 'Usuario'}
                  </Typography>
                </Grid>
                <Grid item>
                  <Button
                    variant="outlined"
                    color="inherit"
                    onClick={onLogout}
                    sx={{ borderColor: 'rgba(255,255,255,0.5)' }}
                  >
                    Cerrar Sesión
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs de navegación */}
        <Card sx={{ mb: 4 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                minHeight: 64,
                fontSize: '1rem',
                fontWeight: 600
              }
            }}
          >
            <Tab icon={<PersonIcon />} label="Mi Perfil" />
            <Tab icon={<ShoppingBagIcon />} label="Mis Compras" />
            <Tab icon={<FavoriteIcon />} label="Lista de Deseos" />
            <Tab icon={<SupportIcon />} label="Servicio al Cliente" />
            <Tab icon={<SecurityIcon />} label="Seguridad" />
            <Tab icon={<GiftIcon />} label="Tarjetas de Regalo" />
          </Tabs>
        </Card>

        {/* Contenido de las tabs */}
        <TabPanel value={tabValue} index={0}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Información Personal
                  </Typography>
                  {!editMode ? (
                    <Button
                      startIcon={<EditIcon />}
                      variant="outlined"
                      onClick={handleEditProfile}
                    >
                      Editar
                    </Button>
                  ) : (
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button
                        startIcon={<SaveIcon />}
                        variant="contained"
                        onClick={handleSaveProfile}
                      >
                        Guardar
                      </Button>
                      <Button
                        startIcon={<CancelIcon />}
                        variant="outlined"
                        onClick={handleCancelEdit}
                      >
                        Cancelar
                      </Button>
                    </Box>
                  )}
                </Box>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Nombre completo"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      disabled={!editMode}
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled={!editMode}
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Teléfono"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      disabled={!editMode}
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Fecha de nacimiento"
                      type="date"
                      value={profileData.birthDate}
                      onChange={(e) => setProfileData({ ...profileData, birthDate: e.target.value })}
                      disabled={!editMode}
                      sx={{ mb: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Dirección"
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      disabled={!editMode}
                      multiline
                      rows={2}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </motion.div>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                  Historial de Compras
                </Typography>
                
                {purchasedBooks && purchasedBooks.length > 0 ? (
                  <Grid container spacing={3}>
                    {purchasedBooks.map((book) => (
                      <Grid item xs={12} sm={6} md={4} key={book.id}>
                        <Card sx={{ height: '100%' }}>
                          <Box sx={{ position: 'relative' }}>
                            <img
                              src={book.cover}
                              alt={book.title}
                              style={{
                                width: '100%',
                                height: 200,
                                objectFit: 'cover'
                              }}
                            />
                            <Chip
                              label="Comprado"
                              color="success"
                              size="small"
                              sx={{
                                position: 'absolute',
                                top: 8,
                                right: 8
                              }}
                            />
                          </Box>
                          <CardContent>
                            <Typography variant="h6" noWrap>
                              {book.title}
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                              Por {book.author}
                            </Typography>
                            <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                              ${book.price}
                            </Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <ShoppingBagIcon sx={{ fontSize: 64, color: 'textSecondary', mb: 2 }} />
                    <Typography variant="h6" color="textSecondary" gutterBottom>
                      No tienes compras aún
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                      Explora nuestro catálogo y encuentra tu próximo libro favorito
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                  Lista de Deseos
                </Typography>
                
                {favorites && favorites.length > 0 ? (
                  <Grid container spacing={3}>
                    {favorites.map((book) => (
                      <Grid item xs={12} sm={6} md={4} key={book.id}>
                        <Card sx={{ height: '100%' }}>
                          <Box sx={{ position: 'relative' }}>
                            <img
                              src={book.cover}
                              alt={book.title}
                              style={{
                                width: '100%',
                                height: 200,
                                objectFit: 'cover'
                              }}
                            />
                            <Chip
                              label="Favorito"
                              color="error"
                              size="small"
                              sx={{
                                position: 'absolute',
                                top: 8,
                                right: 8
                              }}
                            />
                          </Box>
                          <CardContent>
                            <Typography variant="h6" noWrap>
                              {book.title}
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                              Por {book.author}
                            </Typography>
                            <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                              ${book.price}
                            </Typography>
                          </CardContent>
                          <CardActions>
                            <Button
                              variant="contained"
                              color="primary"
                              fullWidth
                              startIcon={<ShoppingBagIcon />}
                            >
                              Agregar al Carrito
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <FavoriteIcon sx={{ fontSize: 64, color: 'textSecondary', mb: 2 }} />
                    <Typography variant="h6" color="textSecondary" gutterBottom>
                      Tu lista de deseos está vacía
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                      Marca libros como favoritos para verlos aquí
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabPanel>

        <TabPanel value={tabValue} index={3}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                  Servicio al Cliente
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Card sx={{ height: '100%', p: 3 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <SupportIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                        <Typography variant="h6" gutterBottom>
                          Contacto Directo
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                          Nuestro equipo está disponible 24/7 para ayudarte
                        </Typography>
                        <Button
                          variant="contained"
                          onClick={openSupportDialog}
                          fullWidth
                        >
                          Contactar Soporte
                        </Button>
                      </Box>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Card sx={{ height: '100%', p: 3 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <HistoryIcon sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
                        <Typography variant="h6" gutterBottom>
                          Estado de Pedidos
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                          Rastrea tus pedidos en tiempo real
                        </Typography>
                        <Button
                          variant="outlined"
                          color="secondary"
                          fullWidth
                        >
                          Ver Pedidos
                        </Button>
                      </Box>
                    </Card>
                  </Grid>
                </Grid>

                <Box sx={{ mt: 4 }}>
                  <Typography variant="h6" gutterBottom>
                    Preguntas Frecuentes
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText
                        primary="¿Cómo puedo cambiar mi contraseña?"
                        secondary="Ve a la sección de Seguridad en tu perfil"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="¿Cuál es la política de devoluciones?"
                        secondary="Aceptamos devoluciones dentro de los 30 días"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="¿Cómo funciona el sistema de tarjetas de regalo?"
                        secondary="Las tarjetas se pueden usar en cualquier compra"
                      />
                    </ListItem>
                  </List>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </TabPanel>

        <TabPanel value={tabValue} index={4}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                  Seguridad y Privacidad
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Card sx={{ height: '100%', p: 3 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <SecurityIcon sx={{ fontSize: 48, color: 'warning.main', mb: 2 }} />
                        <Typography variant="h6" gutterBottom>
                          Cambiar Contraseña
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                          Mantén tu cuenta segura con una contraseña fuerte
                        </Typography>
                        <Button
                          variant="contained"
                          color="warning"
                          onClick={openSecurityDialog}
                          fullWidth
                        >
                          Cambiar Contraseña
                        </Button>
                      </Box>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Card sx={{ height: '100%', p: 3 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <CreditCardIcon sx={{ fontSize: 48, color: 'info.main', mb: 2 }} />
                        <Typography variant="h6" gutterBottom>
                          Métodos de Pago
                        </Typography>
                        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                          Gestiona tus tarjetas y métodos de pago
                        </Typography>
                        <Button
                          variant="outlined"
                          color="info"
                          fullWidth
                        >
                          Gestionar Pagos
                        </Button>
                      </Box>
                    </Card>
                  </Grid>
                </Grid>

                <Box sx={{ mt: 4 }}>
                  <Typography variant="h6" gutterBottom>
                    Configuraciones de Seguridad
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText
                        primary="Autenticación de dos factores"
                        secondary="Recomendado para mayor seguridad"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="Notificaciones de inicio de sesión"
                        secondary="Recibe alertas de accesos sospechosos"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText
                        primary="Historial de sesiones"
                        secondary="Revisa dónde has iniciado sesión"
                      />
                    </ListItem>
                  </List>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </TabPanel>

        <TabPanel value={tabValue} index={5}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                  Tarjetas de Regalo
                </Typography>
                
                <Grid container spacing={3}>
                  {giftCards.map((card) => (
                    <Grid item xs={12} sm={6} md={4} key={card.id}>
                      <Card 
                        sx={{ 
                          height: '100%',
                          background: card.status === 'active' 
                            ? 'linear-gradient(135deg, #4caf50 0%, #81c784 100%)'
                            : 'linear-gradient(135deg, #9e9e9e 0%, #bdbdbd 100%)',
                          color: 'white'
                        }}
                      >
                        <CardContent sx={{ textAlign: 'center', p: 3 }}>
                          <GiftIcon sx={{ fontSize: 48, mb: 2 }} />
                          <Typography variant="h6" gutterBottom>
                            {card.code}
                          </Typography>
                          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                            ${card.amount}
                          </Typography>
                          <Chip
                            label={card.status === 'active' ? 'Activa' : 'Usada'}
                            color={card.status === 'active' ? 'success' : 'default'}
                            sx={{ color: 'white' }}
                          />
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>

                <Box sx={{ mt: 4, textAlign: 'center' }}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<GiftIcon />}
                    sx={{ px: 4, py: 1.5 }}
                  >
                    Comprar Nueva Tarjeta
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </TabPanel>
      </Container>

      {/* Diálogos */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {dialogType === 'support' ? 'Contactar Soporte' : 'Cambiar Contraseña'}
        </DialogTitle>
        <DialogContent>
          {dialogType === 'support' ? (
            <Box sx={{ pt: 2 }}>
              <TextField
                fullWidth
                label="Asunto"
                margin="normal"
                placeholder="¿En qué podemos ayudarte?"
              />
              <TextField
                fullWidth
                label="Mensaje"
                margin="normal"
                multiline
                rows={4}
                placeholder="Describe tu consulta o problema..."
              />
            </Box>
          ) : (
            <Box sx={{ pt: 2 }}>
              <TextField
                fullWidth
                label="Contraseña actual"
                type={showPassword ? 'text' : 'password'}
                margin="normal"
                value={securityData.currentPassword}
                onChange={(e) => setSecurityData({ ...securityData, currentPassword: e.target.value })}
                InputProps={{
                  endAdornment: (
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  )
                }}
              />
              <TextField
                fullWidth
                label="Nueva contraseña"
                type={showPassword ? 'text' : 'password'}
                margin="normal"
                value={securityData.newPassword}
                onChange={(e) => setSecurityData({ ...securityData, newPassword: e.target.value })}
              />
              <TextField
                fullWidth
                label="Confirmar nueva contraseña"
                type={showPassword ? 'text' : 'password'}
                margin="normal"
                value={securityData.confirmPassword}
                onChange={(e) => setSecurityData({ ...securityData, confirmPassword: e.target.value })}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          {dialogType === 'support' ? (
            <Button variant="contained" onClick={handleCloseDialog}>
              Enviar Mensaje
            </Button>
          ) : (
            <Button variant="contained" onClick={handleSecuritySubmit}>
              Cambiar Contraseña
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserProfile;

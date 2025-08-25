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
  Divider,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Snackbar,
  Stepper,
  Step,
  StepLabel,
  Paper
} from '@mui/material';
import {
  Remove as RemoveIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  ShoppingCart as ShoppingCartIcon,
  CreditCard as CreditCardIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const ShoppingCart = ({ 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart,
  onCheckout 
}) => {
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    email: ''
  });
  const [openPaymentDialog, setOpenPaymentDialog] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  const steps = ['Carrito', 'Información de Pago', 'Confirmación'];

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.16; // 16% IVA
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const getCartSummary = () => {
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    const totalValue = calculateTotal();
    return { totalItems, totalValue };
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity > 0) {
      const item = cartItems.find(item => item.id === itemId);
      onUpdateQuantity(itemId, newQuantity);
      // Mostrar notificación de actualización
      setSnackbar({
        open: true,
        message: `Cantidad de "${item?.title}" actualizada a ${newQuantity}`,
        severity: 'success'
      });
    }
  };

  const handleRemoveItem = (itemId) => {
    onRemoveItem(itemId);
    setSnackbar({
      open: true,
      message: 'Libro removido del carrito',
      severity: 'info'
    });
  };

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      setSnackbar({
        open: true,
        message: 'Tu carrito está vacío',
        severity: 'warning'
      });
      return;
    }
    
    // Mostrar resumen del carrito
    setSnackbar({
      open: true,
      message: `Procediendo al checkout con ${cartItems.length} libro(s)`,
      severity: 'info'
    });
    setOpenPaymentDialog(true);
  };

  const handlePaymentSubmit = async () => {
    // Simular procesamiento de pago
    setSnackbar({
      open: true,
      message: 'Procesando pago...',
      severity: 'info'
    });

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simular éxito en el pago
      setSnackbar({
        open: true,
        message: '¡Pago exitoso! Tus libros han sido agregados a tu biblioteca',
        severity: 'success'
      });

      // Limpiar carrito y cerrar diálogo
      onCheckout(cartItems);
      onClearCart();
      setOpenPaymentDialog(false);
      setCheckoutStep(0);
      setPaymentForm({
        cardNumber: '',
        cardHolder: '',
        expiryDate: '',
        cvv: '',
        email: ''
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Error en el procesamiento del pago',
        severity: 'error'
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  if (cartItems.length === 0) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Box sx={{ textAlign: 'center' }}>
            <ShoppingCartIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h4" gutterBottom>
              Tu carrito está vacío
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              Agrega algunos libros para empezar a comprar
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{ mt: 2 }}
              href="/"
            >
              Explorar Libros
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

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
            Carrito de Compras
          </Typography>
          <Typography variant="body1">
            Revisa y completa tu compra
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Indicador de estado del carrito */}
        <Box sx={{ mb: 3, p: 2, bgcolor: 'primary.light', borderRadius: 2, color: 'white' }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ShoppingCartIcon />
            Resumen del Carrito
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Total de items: {getCartSummary().totalItems} • 
            Valor total: ${getCartSummary().totalValue.toFixed(2)}
          </Typography>
        </Box>
        
        <Grid container spacing={4}>
          {/* Lista de items del carrito */}
          <Grid item xs={12} lg={8}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" gutterBottom sx={{ mb: 0 }}>
                Libros en el Carrito ({getCartSummary().totalItems} items)
              </Typography>
              <Chip 
                label={`$${getCartSummary().totalValue.toFixed(2)}`}
                color="primary"
                variant="outlined"
                sx={{ fontWeight: 600 }}
              />
            </Box>
            
            <AnimatePresence>
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card sx={{ mb: 2, display: 'flex' }}>
                    <CardMedia
                      component="img"
                      sx={{ width: 120 }}
                      image={item.cover || `https://via.placeholder.com/120x160/667eea/ffffff?text=${item.title.charAt(0)}`}
                      alt={item.title}
                    />
                    <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <CardContent sx={{ flex: '1 0 auto' }}>
                        <Typography variant="h6" component="h3" gutterBottom>
                          {item.title}
                        </Typography>
                        <Typography variant="body2" color="textSecondary" gutterBottom>
                          Por {item.author}
                        </Typography>
                        <Chip 
                          label={item.category} 
                          size="small" 
                          color="secondary" 
                          sx={{ mb: 1 }}
                        />
                        <Typography variant="h6" color="primary" fontWeight="bold">
                          ${item.price}
                        </Typography>
                      </CardContent>
                      <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <IconButton
                            size="small"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <RemoveIcon />
                          </IconButton>
                          <Typography variant="body1" sx={{ minWidth: 30, textAlign: 'center' }}>
                            {item.quantity}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            <AddIcon />
                          </IconButton>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="h6" color="primary">
                            ${(item.price * item.quantity).toFixed(2)}
                          </Typography>
                          <IconButton
                            color="error"
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      </CardActions>
                    </Box>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
              <Button
                variant="outlined"
                color="error"
                onClick={onClearCart}
              >
                Vaciar Carrito
              </Button>
              <Button
                variant="contained"
                size="large"
                onClick={handleProceedToCheckout}
                startIcon={<ShoppingCartIcon />}
              >
                Proceder al Pago
              </Button>
            </Box>
          </Grid>

          {/* Resumen de la compra */}
          <Grid item xs={12} lg={4}>
            <Paper elevation={3} sx={{ p: 3, position: 'sticky', top: 20 }}>
              <Typography variant="h6" gutterBottom>
                Resumen de la Compra
              </Typography>
              
              <Box sx={{ my: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography>Subtotal:</Typography>
                  <Typography>${calculateSubtotal().toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography>IVA (16%):</Typography>
                  <Typography>${calculateTax().toFixed(2)}</Typography>
                </Box>
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" fontWeight="bold">Total:</Typography>
                  <Typography variant="h6" color="primary" fontWeight="bold">
                    ${calculateTotal().toFixed(2)}
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={handleProceedToCheckout}
                startIcon={<ShoppingCartIcon />}
              >
                Completar Compra
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Dialog de pago */}
      <Dialog 
        open={openPaymentDialog} 
        onClose={() => setOpenPaymentDialog(false)} 
        maxWidth="md" 
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <ShoppingCartIcon color="primary" />
            Información de Pago
          </Box>
        </DialogTitle>
        <DialogContent>
          <Stepper activeStep={checkoutStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {checkoutStep === 0 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Resumen de tu compra
              </Typography>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Total a pagar: ${calculateTotal().toFixed(2)}
              </Typography>
              <Button
                variant="contained"
                onClick={() => setCheckoutStep(1)}
                sx={{ mt: 2 }}
              >
                Continuar
              </Button>
            </Box>
          )}

          {checkoutStep === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Selecciona tu método de pago
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <FormControl component="fieldset">
                  <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                    <Button
                      variant={paymentMethod === 'credit' ? 'contained' : 'outlined'}
                      startIcon={<CreditCardIcon />}
                      onClick={() => setPaymentMethod('credit')}
                      fullWidth
                    >
                      Tarjeta de Crédito
                    </Button>
                    <Button
                      variant="outlined"
                      disabled
                      fullWidth
                    >
                      PayPal (Próximamente)
                    </Button>
                  </Box>
                </FormControl>
              </Box>

              {paymentMethod === 'credit' && (
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Número de tarjeta"
                      value={paymentForm.cardNumber}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })}
                      placeholder="1234 5678 9012 3456"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Titular de la tarjeta"
                      value={paymentForm.cardHolder}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cardHolder: e.target.value })}
                    />
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <TextField
                      fullWidth
                      label="MM/AA"
                      value={paymentForm.expiryDate}
                      onChange={(e) => setPaymentForm({ ...paymentForm, expiryDate: e.target.value })}
                      placeholder="12/25"
                    />
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <TextField
                      fullWidth
                      label="CVV"
                      value={paymentForm.cvv}
                      onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value })}
                      placeholder="123"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Email para confirmación"
                      type="email"
                      value={paymentForm.email}
                      onChange={(e) => setPaymentForm({ ...paymentForm, email: e.target.value })}
                    />
                  </Grid>
                </Grid>
              )}

              {paymentMethod === 'paypal' && (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h6" color="primary.main" gutterBottom>
                    PayPal
                  </Typography>
                  <Typography variant="body1" color="textSecondary">
                    Esta opción estará disponible próximamente.
                  </Typography>
                </Box>
              )}

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                <Button onClick={() => setCheckoutStep(0)}>
                  Atrás
                </Button>
                <Button
                  variant="contained"
                  onClick={() => setCheckoutStep(2)}
                  disabled={paymentMethod === 'credit' && (!paymentForm.cardNumber || !paymentForm.cardHolder)}
                >
                  Continuar
                </Button>
              </Box>
            </Box>
          )}

          {checkoutStep === 2 && (
            <Box sx={{ textAlign: 'center' }}>
              <CheckCircleIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Confirma tu compra
              </Typography>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Total: ${calculateTotal().toFixed(2)}
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                ¿Estás listo para completar tu compra?
              </Typography>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Button onClick={() => setCheckoutStep(1)}>
                  Atrás
                </Button>
                <Button
                  variant="contained"
                  onClick={handlePaymentSubmit}
                  startIcon={<CheckCircleIcon />}
                >
                  Confirmar Compra
                </Button>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPaymentDialog(false)}>
            Cancelar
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

export default ShoppingCart;

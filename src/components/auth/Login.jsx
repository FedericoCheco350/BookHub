import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Tabs,
  Tab,
  Alert,
  CircularProgress
} from '@mui/material';
import { motion } from 'framer-motion';

const Login = ({ onLogin, onRegister }) => {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Estados para login
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  
  // Estados para registro
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (loginData.email && loginData.password) {
        // Validar credenciales demo
        const isDemoAdmin = loginData.email === 'demo' && loginData.password === 'demo';
        const isDemoUser = loginData.email === 'usuario' && loginData.password === '123';
        const isTestAdmin = loginData.email === 'test' && loginData.password === 'test';
        const isTestUser = loginData.email === 'user' && loginData.password === 'user';
        
        if (isDemoAdmin || isTestAdmin) {
          onLogin({
            email: loginData.email,
            password: loginData.password,
            role: 'admin'
          });
        } else if (isDemoUser || isTestUser) {
          onLogin({
            email: loginData.email,
            password: loginData.password,
            role: 'user'
          });
        } else {
          // Para otros usuarios, usar la lógica original
          onLogin({
            email: loginData.email,
            password: loginData.password,
            role: loginData.email.includes('admin') ? 'admin' : 'user'
          });
        }
      } else {
        setError('Por favor completa todos los campos');
      }
    } catch (err) {
      setError('Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      if (registerData.password !== registerData.confirmPassword) {
        setError('Las contraseñas no coinciden');
        return;
      }
      
      if (registerData.password.length < 6) {
        setError('La contraseña debe tener al menos 6 caracteres');
        return;
      }
      
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onRegister({
        name: registerData.name,
        email: registerData.email,
        role: 'user'
      });
    } catch (err) {
      setError('Error al registrar usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
         <Box
       sx={{
         minHeight: '100vh',
         display: 'flex',
         alignItems: 'center',
         justifyContent: 'center',
         background: 'linear-gradient(135deg, #3f51b5 0%, #ff6f00 100%)',
         padding: 2,
         position: 'relative',
         overflow: 'hidden'
       }}
     >
       {/* Elementos decorativos de fondo */}
       <Box
         sx={{
           position: 'absolute',
           top: '-50%',
           left: '-50%',
           width: '200%',
           height: '200%',
           background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
           animation: 'rotate 20s linear infinite',
           '@keyframes rotate': {
             '0%': { transform: 'rotate(0deg)' },
             '100%': { transform: 'rotate(360deg)' }
           }
         }}
       />
       <Box
         sx={{
           position: 'absolute',
           bottom: '-30%',
           right: '-30%',
           width: '60%',
           height: '60%',
           background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)',
           borderRadius: '50%'
         }}
       />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
                 <Paper
           elevation={24}
           sx={{
             width: { xs: '100%', sm: 450 },
             padding: 4,
             borderRadius: 4,
             background: 'rgba(255, 255, 255, 0.95)',
             backdropFilter: 'blur(10px)',
             border: '1px solid rgba(255, 255, 255, 0.2)',
             position: 'relative',
             zIndex: 1
           }}
         >
           <Typography 
             variant="h3" 
             align="center" 
             gutterBottom 
             sx={{ 
               fontWeight: 700,
               background: 'linear-gradient(135deg, #3f51b5 0%, #ff6f00 100%)',
               backgroundClip: 'text',
               WebkitBackgroundClip: 'text',
               WebkitTextFillColor: 'transparent',
               mb: 1
             }}
           >
             📚 BookHub
           </Typography>
           <Typography 
             variant="h6" 
             align="center" 
             color="textSecondary" 
             gutterBottom
             sx={{ mb: 3, fontWeight: 400 }}
           >
             Tu biblioteca digital personal
           </Typography>
          
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            centered
            sx={{ mb: 3 }}
          >
            <Tab label="Iniciar Sesión" />
            <Tab label="Registrarse" />
          </Tabs>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {tabValue === 0 ? (
            <Box component="form" onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Contraseña"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                margin="normal"
                required
              />
                             <Button
                 type="submit"
                 fullWidth
                 variant="contained"
                 size="large"
                 disabled={loading}
                 sx={{ 
                   mt: 3, 
                   mb: 2,
                   borderRadius: 3,
                   py: 1.5,
                   fontSize: '1.1rem',
                   fontWeight: 600,
                   background: 'linear-gradient(135deg, #3f51b5 0%, #757de8 100%)',
                   boxShadow: '0 4px 15px rgba(63, 81, 181, 0.3)',
                   '&:hover': {
                     background: 'linear-gradient(135deg, #303f9f 0%, #5c6bc0 100%)',
                     boxShadow: '0 6px 20px rgba(63, 81, 181, 0.4)',
                     transform: 'translateY(-2px)'
                   }
                 }}
               >
                 {loading ? <CircularProgress size={24} /> : '🚀 Iniciar Sesión'}
               </Button>
            </Box>
          ) : (
            <Box component="form" onSubmit={handleRegister}>
              <TextField
                fullWidth
                label="Nombre completo"
                value={registerData.name}
                onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Contraseña"
                type="password"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                margin="normal"
                required
              />
              <TextField
                fullWidth
                label="Confirmar contraseña"
                type="password"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                margin="normal"
                required
              />
                             <Button
                 type="submit"
                 fullWidth
                 variant="contained"
                 size="large"
                 disabled={loading}
                 sx={{ 
                   mt: 3, 
                   mb: 2,
                   borderRadius: 3,
                   py: 1.5,
                   fontSize: '1.1rem',
                   fontWeight: 600,
                   background: 'linear-gradient(135deg, #ff6f00 0%, #ffa040 100%)',
                   boxShadow: '0 4px 15px rgba(255, 111, 0, 0.3)',
                   '&:hover': {
                     background: 'linear-gradient(135deg, #e65100 0%, #ff8f00 100%)',
                     boxShadow: '0 6px 20px rgba(255, 111, 0, 0.4)',
                     transform: 'translateY(-2px)'
                   }
                 }}
               >
                 {loading ? <CircularProgress size={24} /> : '✨ Registrarse'}
               </Button>
            </Box>
          )}
        </Paper>
      </motion.div>
    </Box>
  );
};

export default Login;

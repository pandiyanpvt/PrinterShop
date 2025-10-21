import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  Telegram,
  Instagram,
  Apple,
  WhatsApp,
} from '@mui/icons-material';

const HeroSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const socialIcons = [
    { icon: <Telegram />, color: '#0088cc' },
    { icon: <Instagram />, color: '#E4405F' },
    { icon: <Apple />, color: '#000000' },
    { icon: <WhatsApp />, color: '#25D366' },
  ];

  return (
    <Box
      id="home"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 'bold',
                  color: 'white',
                  mb: 2,
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: '-8px',
                    left: 0,
                    width: '60px',
                    height: '3px',
                    background: 'linear-gradient(45deg, #2196F3, #FF4081)',
                    borderRadius: '2px',
                  },
                }}
              >
                DIGIMAAX
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  color: 'text.secondary',
                  mb: 4,
                  fontWeight: 300,
                }}
              >
                Where Ideas Become Environments
              </Typography>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    mr: 2,
                    mb: 2,
                    background: 'linear-gradient(45deg, #2196F3, #FF4081)',
                    borderRadius: '25px',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    boxShadow: '0 8px 32px rgba(33, 150, 243, 0.3)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #1976D2, #C2185B)',
                      boxShadow: '0 12px 40px rgba(33, 150, 243, 0.4)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Order Now
                </Button>
              </motion.div>

              {/* Social Media Icons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
                  {socialIcons.map((social, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <IconButton
                        sx={{
                          color: 'white',
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          '&:hover': {
                            backgroundColor: social.color,
                            transform: 'translateY(-2px)',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      >
                        {social.icon}
                      </IconButton>
                    </motion.div>
                  ))}
                </Box>
              </motion.div>
            </motion.div>
          </Grid>

          {/* Right Content - 3D Printer */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ position: 'relative' }}
            >
              <Box
                sx={{
                  position: 'relative',
                  height: isMobile ? '400px' : '600px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* 3D Printer Illustration */}
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 2, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Box
                    sx={{
                      width: isMobile ? '300px' : '500px',
                      height: isMobile ? '300px' : '500px',
                      background: `
                        linear-gradient(135deg, 
                          rgba(100, 100, 100, 0.1) 0%,
                          rgba(150, 150, 150, 0.2) 50%,
                          rgba(200, 200, 200, 0.1) 100%
                        )
                      `,
                      borderRadius: '20px',
                      border: '2px solid rgba(255, 255, 255, 0.1)',
                      position: 'relative',
                      overflow: 'hidden',
                      backdropFilter: 'blur(10px)',
                      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    {/* Printer Frame */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '20%',
                        left: '10%',
                        right: '10%',
                        bottom: '20%',
                        border: '3px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '10px',
                        background: 'rgba(50, 50, 50, 0.3)',
                      }}
                    />
                    
                    {/* Print Bed with Teapot */}
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: '25%',
                        left: '20%',
                        right: '20%',
                        height: '15%',
                        background: 'rgba(100, 100, 100, 0.4)',
                        borderRadius: '5px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Box
                        sx={{
                          width: '30px',
                          height: '25px',
                          background: 'linear-gradient(45deg, #2196F3, #64B5F6)',
                          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                          position: 'relative',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: '-8px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '8px',
                            height: '8px',
                            background: 'linear-gradient(45deg, #2196F3, #64B5F6)',
                            borderRadius: '50%',
                          },
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            top: '-12px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '4px',
                            height: '4px',
                            background: 'linear-gradient(45deg, #2196F3, #64B5F6)',
                            borderRadius: '50%',
                          },
                        }}
                      />
                    </Box>

                    {/* Control Panel */}
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: '5%',
                        right: '10%',
                        width: '80px',
                        height: '60px',
                        background: 'rgba(0, 0, 0, 0.6)',
                        borderRadius: '8px',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 1,
                      }}
                    >
                      <Box
                        sx={{
                          width: '40px',
                          height: '20px',
                          background: 'rgba(33, 150, 243, 0.3)',
                          borderRadius: '4px',
                          border: '1px solid rgba(33, 150, 243, 0.5)',
                        }}
                      />
                      <Box
                        sx={{
                          display: 'flex',
                          gap: 0.5,
                        }}
                      >
                        {[...Array(4)].map((_, i) => (
                          <Box
                            key={i}
                            sx={{
                              width: '8px',
                              height: '8px',
                              background: 'rgba(255, 255, 255, 0.3)',
                              borderRadius: '2px',
                            }}
                          />
                        ))}
                      </Box>
                    </Box>

                    {/* Background Pattern */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        bottom: 0,
                        width: '50%',
                        background: `
                          radial-gradient(circle at 80% 20%, rgba(33, 150, 243, 0.1) 0%, transparent 50%),
                          radial-gradient(circle at 60% 60%, rgba(255, 64, 129, 0.1) 0%, transparent 50%)
                        `,
                        borderRadius: '0 20px 20px 0',
                      }}
                    />
                  </Box>
                </motion.div>
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSection;

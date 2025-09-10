import React from 'react';
import './index.css';
import { MantineProvider, createTheme } from '@mantine/core';
import '@mantine/core/styles.css';
import { render } from 'react-dom';
import { App } from './App';
// Import fonts
import './fonts.css';

// Custom theme for Krog restaurant
const theme = createTheme({
  fontFamily: 'Montserrat, sans-serif',
  headings: {
    fontFamily: 'Playfair Display, serif'
  },
  primaryColor: 'green',
  colors: {
    green: ['#f1f5ee', '#e3e9dd', '#c7d3bc', '#a9bc99', '#8da67c', '#768f65', '#5f7351', '#48583d', '#333f2b', '#1e251a'] // 9
  }
});

render(<MantineProvider theme={theme}>
    <App />
  </MantineProvider>, document.getElementById('root'));
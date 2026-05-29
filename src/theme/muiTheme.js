// src/theme/muiTheme.js
import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  // ... toda la configuración de colores que ya hicimos ...
  
  // AGREGA ESTO:
  components: {
    MuiPopover: { defaultProps: { container: () => document.getElementById('root') } },
    MuiPopper: { defaultProps: { container: () => document.getElementById('root') } },
    MuiDialog: { defaultProps: { container: () => document.getElementById('root') } },
    MuiModal: { defaultProps: { container: () => document.getElementById('root') } },
  }
});
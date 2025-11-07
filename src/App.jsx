import React from 'react'
import Navbar from './components/Navbar'

import { createTheme, ThemeProvider } from '@mui/material/styles';
import MainSection from './components/MainSection';
import { Container } from '@mui/material';
import CakesSection from './components/CakesSection';
import FormSection from './components/FormSection';

const theme = createTheme({
  palette: {
    primary: {
      main: "#864313",
    },
  },
});


function App() {
  return (
    <div>
      {/* <h2 className='bg-green-600 text-center font-bold'>text button</h2> */}
      <ThemeProvider theme={theme}>
        <Navbar />
        <Container>
          <MainSection />
          <CakesSection />
          <FormSection />
        </Container>
      </ThemeProvider>
    </div>
  )
}

export default App

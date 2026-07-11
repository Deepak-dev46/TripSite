import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TopBar from './components/layout/Topbar';
import HomePage from './pages/HomePage';
import { Route, Routes } from 'react-router-dom';
import Destinations from './pages/Destinations';

const App = () => {
  return (
    <Box>
      <TopBar/>
      <Routes>
        <Route path='/' element={<HomePage/>}></Route>
        <Route path='/destinations' element={<Destinations/>}></Route>
      </Routes>
    </Box>
  )
}

export default App;
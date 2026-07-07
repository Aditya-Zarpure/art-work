import React from 'react';
import Home from './pages/Home';
import CustomCursor from './components/Common/CustomCursor';
import { CursorProvider } from './hooks/useCursorState';

function App() {
  return (
    <CursorProvider>
      <CustomCursor />
      <Home />
    </CursorProvider>
  );
}

export default App;

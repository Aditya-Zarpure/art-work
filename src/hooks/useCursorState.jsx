import React, { createContext, useContext, useState } from 'react';

const CursorContext = createContext();

export const CursorProvider = ({ children }) => {
  const [cursorVariant, setCursorVariant] = useState('default');

  return (
    <CursorContext.Provider value={{ cursorVariant, setCursorVariant }}>
      {children}
    </CursorContext.Provider>
  );
};

export const useCursorState = () => {
  const context = useContext(CursorContext);
  if (!context) {
    return { cursorVariant: 'default', setCursorVariant: () => {} };
  }
  return context;
};

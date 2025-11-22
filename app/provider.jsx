"use client"
import React, { useState } from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import Header from '@/components/custom/Header';
import { MessagesContext } from '@/context/MessagesContext';

function Provider({children}) {
  const [messages, setMessages] = useState([]);

  return (
    <MessagesContext.Provider value={{messages, setMessages}}>
      <NextThemesProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem={false}
        disableTransitionOnChange
        suppressHydrationWarning
      >
        <Header />
        {children}
      </NextThemesProvider>
    </MessagesContext.Provider>
  );
}

export default Provider;
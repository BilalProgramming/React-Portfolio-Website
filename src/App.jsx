import { useState } from 'react'
import Home from './Pages/Home'
import { Toaster } from 'sonner'

import { ThemeProvider } from './Components/theme-provider'
import './App.css'
import Layout from './Layout/Layout'

function App() {


  return (
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
    <Layout>
      <Toaster position='top-right' richColors />
       <Home />

    </Layout>
    
    </ThemeProvider>
  )
}

export default App

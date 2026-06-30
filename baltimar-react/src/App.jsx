import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { I18nProvider }  from './context/I18nContext'
import Navbar            from './components/Navbar'
import Footer            from './components/Footer'
import HomePage          from './pages/HomePage'
import AboutPage         from './pages/AboutPage'
import ProductsPage      from './pages/ProductsPage'
import ApplicationPage   from './pages/ApplicationPage'

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/"                    element={<HomePage />}       />
              <Route path="/about"               element={<AboutPage />}      />
              <Route path="/products"            element={<ProductsPage />}   />
              <Route path="/application/:key"    element={<ApplicationPage />}/>
              {/* Catch-all: redirect unknown paths to home */}
              <Route path="*"                    element={<HomePage />}       />
            </Route>
          </Routes>
        </BrowserRouter>
      </I18nProvider>
    </ThemeProvider>
  )
}

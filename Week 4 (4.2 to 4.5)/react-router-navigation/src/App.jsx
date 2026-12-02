import './App.css'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navigation from './component/Navigation';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact from './pages/Contact';

import { lazy } from 'react';

// Lazy loading
const Navigation = lazy(() => import('./component/Navigation'))
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const UserProfile = lazy(() => import('./pages/UserProfile'))
const Search = lazy(() => import('./pages/Search'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const QueryString = lazy(() => import('./pages/QueryString'))
const Admin = lazy(() => import('./pages/Admin'))
const Overview = lazy(() => import('./pages/Overview'))
const Settings = lazy(() => import('./pages/Settings'))
const ProtectedRoute = lazy(() => import('./pages/ProtectedRoute'))
const DeniedPage = lazy(() => import('./pages/DeniedPage'))

function App() {
  const isAuthenticated = false; // change to true to allow access

  return (
    <div className="App">
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/denied" element={<DeniedPage />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="overview" element={<Overview />} />
          <Route path="settings" element={<Settings />} />
          <Route path="/admin" element= {
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Admin />
            </ProtectedRoute>
          } />
          {/* <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/userprofile/:id" element={<UserProfile />} />
          <Route path="/userprofile" element={<QueryString />} />
          <Route path="/search" element={<Search />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="overview" element={<Overview/>}/>
          <Route path="settings" element={<Settings/>}/> */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;

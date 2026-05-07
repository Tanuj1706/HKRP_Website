import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import IotPlatform from './pages/IotPlatform/IotPlatform';
import IotPlatformDetail from './pages/IotPlatformDetail/IotPlatformDetail';
import Events from './pages/Events/Events';
import EventsDetail from './pages/EventsDetail/EventsDetail';
import Clients from './pages/Clients/Clients';
import Careers from './pages/Careers/Careers';
import Contact from './pages/Contact/Contact';

import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="iot-platform" element={<IotPlatform />} />
          <Route path="iot-platform/:id" element={<IotPlatformDetail />} />
          <Route path="events" element={<Events />} />
          <Route path="events/:id" element={<EventsDetail />} />
          <Route path="clients" element={<Clients />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

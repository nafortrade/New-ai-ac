import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Programs from './pages/Programs';
import OneMillion from './pages/OneMillion';
import Catalog from './pages/Catalog';
import LessonPlayer from './pages/LessonPlayer';
import Dashboard from './pages/Dashboard';
import Certificates from './pages/Certificates';
import Impact from './pages/Impact';
import GetInvolved from './pages/GetInvolved';
import About from './pages/About';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/programs/one-million" element={<OneMillion />} />
        <Route path="/courses" element={<Catalog />} />
        <Route path="/learn/:courseId" element={<LessonPlayer />} />
        <Route path="/learn/:courseId/:lessonId" element={<LessonPlayer />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

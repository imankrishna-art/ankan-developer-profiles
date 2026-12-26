import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ToastProvider } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { FirebasePage } from './pages/FirebasePage';
import { AIStudioPage } from './pages/AIStudioPage';
import { OpenAIPage } from './pages/OpenAIPage';
import { XAIPage } from './pages/XAIPage';
import { DeepSeekPage } from './pages/DeepSeekPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <ToastProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/firebase" element={<FirebasePage />} />
          <Route path="/aistudio" element={<AIStudioPage />} />
          <Route path="/openai" element={<OpenAIPage />} />
          <Route path="/xai" element={<XAIPage />} />
          <Route path="/deepseek" element={<DeepSeekPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </ToastProvider>
  );
}

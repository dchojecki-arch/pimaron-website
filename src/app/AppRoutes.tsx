import { Routes, Route } from 'react-router-dom';

import { supportedLanguages } from '@/config/routes';
import RootRedirect from './RootRedirect';
import LangRoutes from './LangRoutes';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      {supportedLanguages.map((lang) => (
        <Route key={lang} path={`/${lang}/*`} element={<LangRoutes lang={lang} />} />
      ))}
      <Route path="*" element={<RootRedirect />} />
    </Routes>
  );
}

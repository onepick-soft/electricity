import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { CourseStudyPage } from './pages/CourseStudyPage';
import { FormulaPage } from './pages/FormulaPage';
import { QuizBankPage } from './pages/QuizBankPage';
import { CbtExamPage } from './pages/CbtExamPage';
import { WrongNotesPage } from './pages/WrongNotesPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { AdminPage } from './pages/AdminPage';

// 기획서 3장 사이트맵 13개 전체 경로 100% 매핑
export const App: React.FC = () => {
  return (
    <StudyProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/start/math-basics" element={<CourseStudyPage subjectId="math-basics" />} />
            <Route
              path="/start/electricity-basics"
              element={<CourseStudyPage subjectId="electricity-basics" />}
            />
            <Route path="/study/theory" element={<CourseStudyPage subjectId="theory" />} />
            <Route path="/study/machinery" element={<CourseStudyPage subjectId="machinery" />} />
            <Route path="/study/facilities" element={<CourseStudyPage subjectId="facilities" />} />
            <Route path="/formula" element={<FormulaPage />} />
            <Route path="/quiz" element={<QuizBankPage />} />
            <Route path="/cbt" element={<CbtExamPage />} />
            <Route path="/wrong-notes" element={<WrongNotesPage />} />
            <Route path="/statistics" element={<StatisticsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </StudyProvider>
  );
};

export default App;

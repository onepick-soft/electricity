import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { CourseStudyPage } from './pages/CourseStudyPage';
import { WaterwheelGuidePage } from './pages/WaterwheelGuidePage';
import { SymbolUnitGuidePage } from './pages/SymbolUnitGuidePage';
import { CoreVocabPage } from './pages/CoreVocabPage';
import { ElectricBasicsGuidePage } from './pages/ElectricBasicsGuidePage';
import { BasicTermsPage } from './pages/BasicTermsPage';
import { BasicFormulasPage } from './pages/BasicFormulasPage';
import { FormulaPage } from './pages/FormulaPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { QuizBankPage } from './pages/QuizBankPage';
import { CbtExamPage } from './pages/CbtExamPage';
import { WrongNotesPage } from './pages/WrongNotesPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { AdminPage } from './pages/AdminPage';

export const App: React.FC = () => {
  return (
    <StudyProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/start/waterwheel" element={<WaterwheelGuidePage />} />
            <Route path="/start/symbol-unit" element={<SymbolUnitGuidePage />} />
            <Route path="/start/core-vocab" element={<CoreVocabPage />} />
            <Route path="/start/electric-guide" element={<ElectricBasicsGuidePage />} />
            <Route path="/start/basic-terms" element={<BasicTermsPage />} />
            <Route path="/start/math-basics" element={<CourseStudyPage subjectId="math-basics" />} />
            <Route
              path="/start/electricity-basics"
              element={<CourseStudyPage subjectId="electricity-basics" />}
            />
            <Route path="/study/theory" element={<CourseStudyPage subjectId="theory" />} />
            <Route path="/study/machinery" element={<CourseStudyPage subjectId="machinery" />} />
            <Route path="/study/facilities" element={<CourseStudyPage subjectId="facilities" />} />
            <Route path="/formula/basics" element={<BasicFormulasPage />} />
            <Route path="/formula" element={<FormulaPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
            <Route path="/quiz" element={<QuizBankPage />} />
            <Route path="/cbt" element={<CbtExamPage />} />
            <Route path="/wrong-notes" element={<WrongNotesPage />} />
            <Route path="/statistics" element={<StatisticsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </StudyProvider>
  );
};

export default App;

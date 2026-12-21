import { NavLink, Route, Routes, Link } from 'react-router-dom';
import { useStore } from './lib/store';
import Home from './pages/Home';
import LessonLayout from './pages/LessonLayout';
import Review from './pages/Review';
import NotesPage from './pages/NotesPage';
import Library from './pages/Library';
import DataPage from './pages/DataPage';
import ChapterExam from './pages/ChapterExam';

function SaveIndicator() {
  const { saveState } = useStore();
  const label = { idle: '', saving: '保存中…', saved: '已保存', offline: '离线：已暂存本地，稍后自动同步' }[saveState];
  return <span className={`save-ind save-${saveState}`} role="status">{label}</span>;
}

export default function App() {
  const { error, data } = useStore();
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32"><path d="M8 23V9h3l5 7 5-7h3v14h-3v-9l-5 7-5-7v9z" fill="currentColor" /><circle cx="25" cy="7" r="3" fill="#fcc506" /></svg>
          </span>
          <span className="brand-name">Meta Ads Academy</span>
        </Link>
        <nav className="nav" aria-label="主导航">
          <NavLink to="/" end>课程</NavLink>
          <NavLink to="/review">复习</NavLink>
          <NavLink to="/notes">笔记</NavLink>
          <NavLink to="/library">资料库</NavLink>
          <NavLink to="/data">我的数据</NavLink>
        </nav>
        <SaveIndicator />
      </header>
      {error && <div className="banner-error">{error}</div>}
      {!data && !error ? (
        <div className="loading">加载学习数据…</div>
      ) : (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lesson/:lessonId/*" element={<LessonLayout />} />
          <Route path="/chapter/:chapterId/exam" element={<ChapterExam />} />
          <Route path="/review" element={<Review />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/library" element={<Library />} />
          <Route path="/data" element={<DataPage />} />
          <Route path="*" element={<div className="page"><h1>页面不存在</h1><Link to="/">返回课程</Link></div>} />
        </Routes>
      )}
    </div>
  );
}

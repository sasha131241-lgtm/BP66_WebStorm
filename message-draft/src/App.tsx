import { useState, useEffect } from 'react';
import { DraftEditor } from './componennts/DraftEditor.tsx';
import './App.css';

const STORAGE_KEY = 'message-draft';

function loadDraft(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== null ? saved : '';
  } catch {
    return '';
  }
}

function saveDraft(text: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, text);
  } catch (error) {
    console.error('Ошибка при сохранении черновика:', error);
  }
}

export function App() {
  const [text, setText] = useState<string>(() => loadDraft());
  const [showPreview, setShowPreview] = useState<boolean>(false);

  useEffect(() => {
    saveDraft(text);
  }, [text]);

  const handleClear = () => {
    setText('');
  };

  return (
      <main className="app-container">
      <h1>Message Draft</h1>

      <DraftEditor
          text={text}
          onTextChange={setText}
          onClear={handleClear}
          showPreview={showPreview}
          onTogglePreview={() => setShowPreview((prev) => !prev)}
      />
    </main>
  );
}

export default App;
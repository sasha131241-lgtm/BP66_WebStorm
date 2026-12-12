interface DraftEditorProps {
    text: string;
    onTextChange: (newText: string) => void;
    onClear: () => void;
    showPreview: boolean;
    onTogglePreview: () => void;
}

export function DraftEditor({
                                text,
                                onTextChange,
                                onClear,
                                showPreview,
                                onTogglePreview,
                            }: DraftEditorProps) {
    return (
        <section className="editor-card">
      <textarea
          className="draft-textarea"
          rows={6}
          placeholder="Введите текст сообщения..."
          value={text}
          onChange={(event) => onTextChange(event.target.value)}
      />

      <div className="editor-footer">
        <span className="char-counter">Characters: {text.length}</span>

        <div className="button-group">
          <button
              type="button"
              className="btn btn-secondary"
              onClick={onTogglePreview}
          >
            {showPreview ? 'Hide preview' : 'Show preview'}
          </button>

          <button
              type="button"
              className="btn btn-danger"
              onClick={onClear}
              disabled={text.length === 0}
          >
            Clear draft
          </button>
        </div>
      </div>

            {showPreview && (
                <div className="preview-box">
          <h3>Preview</h3>
          <p className="preview-content">
            {text.trim() ? text : 'Черновик пока пуст...'}
          </p>
        </div>
            )}
    </section>
    );
}
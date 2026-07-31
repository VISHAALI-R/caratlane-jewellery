import React from 'react';

const Toolbar = ({ onSaveLook, onDownload }) => {
  return (
    <div className="template-toolbar">
      <button className="btn btn-save" onClick={onSaveLook}>
        <span className="icon">💾</span> Save Look
      </button>
      <button className="btn btn-download" onClick={onDownload}>
        <span className="icon">⬇️</span> Download Preview
      </button>
    </div>
  );
};

export default Toolbar;

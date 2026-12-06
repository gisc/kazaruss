import React from 'react';
import { createRoot } from 'react-dom/client';
import { FileRouter } from './files-shim';
import { App } from './App';
import './_all.css';
createRoot(document.getElementById('root')!).render(<FileRouter><App /></FileRouter>);

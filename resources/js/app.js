import '../css/app.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import Portfolio from './portfolio';

const rootElement = document.getElementById('portfolio-root');

if (rootElement) {
    createRoot(rootElement).render(
        React.createElement(React.StrictMode, null, React.createElement(Portfolio)),
    );
}

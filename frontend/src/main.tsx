import {createRoot} from 'react-dom/client';
import React from 'react';
import './index.css';
import App from "./App.tsx";
import '@mantine/core/styles.css';
import {MantineProvider} from '@mantine/core';
import {BrowserRouter} from 'react-router-dom';

createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <BrowserRouter>
            <MantineProvider>
                <App/>
            </MantineProvider>
        </BrowserRouter>
    </React.StrictMode>
);
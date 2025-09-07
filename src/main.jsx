// src/main.jsx

import React, { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Provider } from 'react-redux';
import { store } from './store';

import App from './App.jsx';
import IssueFormPage from './IssueFormPage';
import ConfirmationPage from './ConfirmationPage';



//import { configureStore } from '@reduxjs/toolkit';

// // Changed from 'export default' to a named export 'const store'
// export const store = configureStore({
//   reducer: {
//   },
// });

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <IssueFormPage />,
      },
      {
        path: "confirmation",
        element: <ConfirmationPage />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
// REMOVE the extra '}' that was here
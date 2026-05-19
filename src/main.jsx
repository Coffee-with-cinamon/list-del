import React from 'react'  // ← ЭТА СТРОЧКА ОБЯЗАТЕЛЬНА!
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'
import { Provider } from 'react-redux'
import store from './redux/store'
undefined
// main.jsx
import './index.css'
// или
import './App.css'


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
)
import {createRoot} from 'react-dom/client';import App from './App.jsx';import './style.css';
createRoot(document.getElementById('root')).render(<App/>);
try{sessionStorage.removeItem('heal')}catch{}if(/[?&]v=\d+$/.test(location.search))history.replaceState(null,'',location.pathname+location.hash);

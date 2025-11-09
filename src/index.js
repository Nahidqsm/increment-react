import { createRoot } from 'react-dom/client';
//import App from './app';
//import 'bootstrap/dist/css/bootstrap.main.css';
import Product from './component/product';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(<Product />);

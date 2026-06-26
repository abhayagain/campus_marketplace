import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000/api' });
// This allows you to call API.get('/products') anywhere in your app
export default API;
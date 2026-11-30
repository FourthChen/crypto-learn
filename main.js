/* ==================== 应用入口 ==================== */
import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';
import App from './RootApp.js';

const app = createApp(App);
app.mount('#app');

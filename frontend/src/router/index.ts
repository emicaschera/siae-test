import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import RegisterWizardView from '../views/RegisterWizardView.vue';
export default createRouter({ history: createWebHistory(), routes: [{ path: '/', component: LoginView }, { path: '/register', component: RegisterWizardView }] });

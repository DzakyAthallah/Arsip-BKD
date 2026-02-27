import { createRouter, createWebHistory } from 'vue-router'

import Login from '../pages/Login.vue'
import Dashboard from '../pages/Dashboard.vue'
import Arsip from '../pages/Arsip.vue'
import UploadArsip from '../pages/UploadArsip.vue'
import NotifikasiUser from '../pages/NotifikasiUser.vue'
import ProfileUser from '../pages/ProfileUser.vue'

const routes = [
  { path: '/', redirect: '/login' },

  { path: '/login', name: 'Login', component: Login },

  { path: '/dashboard', name: 'Dashboard', component: Dashboard },

  { path: '/arsip', name: 'Arsip', component: Arsip },

  { path: '/arsip/upload', name: 'UploadArsip', component: UploadArsip },

  { path: '/notifikasi', name: 'NotifikasiUser', component: NotifikasiUser },

  { path: '/profil', name: 'ProfileUser', component: ProfileUser }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
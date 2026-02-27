<template>
  <div class="container">
    <aside class="sidebar">
      <h2>BKD JATIM</h2>
    <ul>
        <li @click="$router.push('/dashboard')">Dashboard</li>
        <li @click="$router.push('/arsip')">Arsip</li>
        <li class="active">Notifikasi</li>
        <li @click="$router.push('/profil')">Profil</li>
      </ul>
    </aside>

    <div class="main-content">
      <header class="header">
        <h3>Notifikasi</h3>
      </header>

      <div class="notif-card">
        <p>Dokumen SK Pengangkatan berhasil diupload</p>
        <span>10 menit lalu</span>
      </div>
    </div>
  </div>
</template>

<script>
import '../assets/notifikasi.css'

export default {
  name: 'NotifikasiUser'
}
</script>
<template>
  <div class="container">
    <aside class="sidebar">
      <h2>BKD JATIM</h2>
     <ul>
        <li @click="$router.push('/dashboard')">Dashboard</li>
        <li @click="$router.push('/arsip')">Arsip</li>
        <li @click="$router.push('/notifikasi')">Notifikasi</li>
        <li class="active">Profil</li>
      </ul>
    </aside>

    <div class="main-content">
      <header class="header">
        <h3>Profil User</h3>
      </header>

      <div class="profile-card">
        <label>Nama</label>
        <input type="text" value="Samuel Nathaniel">

        <label>Email</label>
        <input type="email" value="Samuel@email.com">

        <button>Simpan</button>
      </div>
    </div>
  </div>
</template>

<script>
import '../assets/profile.css'

export default {
  name: 'ProfileUser'
}
</script>
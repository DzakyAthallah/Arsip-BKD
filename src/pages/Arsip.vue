<template>
  <div class="arsip-container">

    <!-- SIDEBAR -->
    <aside class="sidebar">
      <h2>BKD JATIM</h2>
      <ul>
        <li @click="$router.push('/dashboard')">Dashboard</li>
        <li class="active">Arsip</li>
        <li @click="$router.push('/notifikasi')">Notifikasi</li>
        <li @click="$router.push('/profil')">Profil</li>
      </ul>
    </aside>

    <!-- CONTENT -->
    <div class="main-content">

      <header class="header">
        <h3>Data Arsip</h3>
        <button class="logout-btn">Logout</button>
      </header>

    <!-- TOP BAR -->
    <div class="top-bar">
      <input type="text" placeholder="Cari arsip...">

      <router-link to="/arsip/upload" class="upload-btn">
        + Upload Arsip
      </router-link>
    </div>

      <!-- TABLE -->
      <table>
        <thead>
          <tr>
            <th>Kode</th>
            <th>Nama Dokumen</th>
            <th>Kategori</th>
            <th>Tahun</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>A-001</td>
            <td>SK Pengangkatan</td>
            <td>Kepegawaian</td>
            <td>2024</td>
            <td>
              <button class="btn-view">Lihat</button>
              <button class="btn-delete">Hapus</button>
            </td>
          </tr>
        </tbody>
      </table>

    </div>
  </div>
</template>

<script>
import '../assets/arsip.css'

export default {
  name: 'Arsip'
}
</script>
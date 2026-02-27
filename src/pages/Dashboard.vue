<template>
  <div class="dashboard-container">

    <!-- SIDEBAR -->
    <aside class="sidebar">
      <h2>BKD JATIM</h2>
      <ul>
        <li class="active">Dashboard</li>
        <li @click="$router.push('/arsip')">Arsip</li>
         <li @click="$router.push('/notifikasi')">Notifikasi</li>
        <li @click="$router.push('/profil')">Profil</li>
      </ul>
    </aside>

    <!-- MAIN CONTENT -->
    <div class="main-content">

      <!-- HEADER -->
      <header class="header">
        <h3>Sistem Arsip Digital</h3>
        <button class="logout-btn">Logout</button>
      </header>

      <!-- STAT CARDS -->
      <div class="cards">
        <div class="card">
          <p>Total Arsip</p>
          <h2>1.240</h2>
        </div>

        <div class="card">
          <p>Arsip Aktif</p>
          <h2>1.050</h2>
        </div>

        <div class="card">
          <p>Arsip Nonaktif</p>
          <h2>190</h2>
        </div>

        <div class="card">
          <p>Total User</p>
          <h2>24</h2>
        </div>
      </div>

      <!-- TABLE -->
      <div class="table-section">
        <h3>Arsip Terbaru</h3>

        <table>
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama Dokumen</th>
              <th>Kategori</th>
              <th>Tahun</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A-001</td>
              <td>SK Pegawai</td>
              <td>Kepegawaian</td>
              <td>2024</td>
            </tr>
            <tr>
              <td>A-002</td>
              <td>Surat Mutasi</td>
              <td>Kepegawaian</td>
              <td>2023</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  </div>
</template>

<script>
import '../assets/dashboard.css'

export default {
  name: 'Dashboard'
}
</script>
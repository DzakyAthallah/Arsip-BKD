<template>
  <div class="upload-container">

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

    <!-- MAIN CONTENT -->
    <div class="main-content">

      <!-- HEADER -->
      <header class="header">
        <h3>Upload Arsip</h3>
        <button class="logout-btn">Logout</button>
      </header>

      <!-- FORM -->
      <div class="form-card">
        <form>
          <div class="form-group">
            <label>Kode Arsip</label>
            <input type="text" placeholder="Contoh: A-003">
          </div>

          <div class="form-group">
            <label>Nama Dokumen</label>
            <input type="text" placeholder="Contoh: SK Pengangkatan">
          </div>

          <div class="form-group">
            <label>Kategori</label>
            <select>
              <option>Pilih Kategori</option>
              <option>Kepegawaian</option>
              <option>Keuangan</option>
              <option>Umum</option>
            </select>
          </div>

          <div class="form-group">
            <label>Tahun</label>
            <input type="number" placeholder="2024">
          </div>

          <div class="form-group">
            <label>Upload File</label>
            <input type="file">
          </div>

          <div class="form-action">
            <button type="submit" class="btn-save">Simpan</button>
            <button type="reset" class="btn-cancel">Batal</button>
          </div>
        </form>
      </div>

    </div>
  </div>
</template>

<script>
import '../assets/upload-arsip.css'

export default {
  name: 'UploadArsip'
}
</script>
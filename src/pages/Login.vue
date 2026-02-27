<template>
  <div class="login-box">
    <label>Username</label>
    <input type="text" placeholder="User">

    <label>Password</label>
    <div class="password-wrapper">
      <input type="password" placeholder="User">
      <span>👁</span>
    </div>

    <label>Role</label>
    <select>
      <option>User</option>
      <option>Admin</option>
    </select>

    <button>Confirm</button>
  </div>
</template>

<script>
import '../assets/login.css'

export default {
  name: 'Login'
}
</script>
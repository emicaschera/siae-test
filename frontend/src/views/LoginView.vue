<template><div><input v-model="email" placeholder="Email"/><input type="password" v-model="password" placeholder="Password"/><button @click="login">Login</button><p v-if="error">{{error}}</p></div></template>
<script setup lang="ts">
import { ref } from 'vue'; import { loginUser } from '../services/api'; import { useAuthStore } from '../stores/authStore';
const email=ref(''); const password=ref(''); const error=ref(''); const auth=useAuthStore();
const login=async()=>{ const r=await loginUser(email.value,password.value); if(!r.ok){error.value='Credenziali non valide'; return;} const d=await r.json() as {token:string}; auth.setToken(d.token); };
</script>

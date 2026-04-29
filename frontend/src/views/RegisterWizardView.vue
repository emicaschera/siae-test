<template>
  <div>
    <ProgressStepper :step="currentStep" />
    <div v-if="currentStep===1"><input v-model="state.firstName" placeholder="Nome"/><input v-model="state.lastName" placeholder="Cognome"/><input v-model="state.taxCode" placeholder="Codice fiscale"/></div>
    <div v-else-if="currentStep===2"><input v-model="state.email" placeholder="Email"/><input type="password" v-model="state.password" placeholder="Password"/><input type="password" v-model="state.confirmPassword" placeholder="Conferma password"/></div>
    <div v-else-if="currentStep===3"><input v-model="state.phone" placeholder="Telefono"/><input v-model="state.address" placeholder="Indirizzo"/></div>
    <div v-else-if="currentStep===4"><input v-model="state.photoBase64" placeholder="Foto base64 opzionale"/></div>
    <div v-else-if="currentStep===5"><label><input type="checkbox" value="Musica" v-model="state.repertoires"/>Musica</label></div>
    <div v-else><pre>{{ state }}</pre><button @click="submit">Conferma registrazione</button></div>
    <p v-if="errors.length">{{ errors.join(', ') }}</p>
    <button @click="prev" :disabled="currentStep===1">Indietro</button>
    <button @click="next" :disabled="currentStep===6">Avanti</button>
  </div>
</template>
<script setup lang="ts">
import { reactive, ref } from 'vue';
import ProgressStepper from '../components/stepper/ProgressStepper.vue';
import { validateStep } from '../utils/validation';
import { registerUser } from '../services/api';
import type { RegistrationState } from '../types/registration';
const currentStep = ref(1); const errors = ref<string[]>([]);
const state = reactive<RegistrationState>({ firstName:'', lastName:'', taxCode:'', email:'', password:'', confirmPassword:'', phone:'', address:'', photoBase64:'', repertoires:[] });
const next=()=>{ const e=validateStep(currentStep.value,state); errors.value=e; if(e.length===0 && currentStep.value<6) currentStep.value++;};
const prev=()=>{ if(currentStep.value>1) currentStep.value--; };
const submit=async()=>{ const res=await registerUser(state); if(!res.ok) errors.value=['Registrazione fallita']; else errors.value=[]; };
</script>

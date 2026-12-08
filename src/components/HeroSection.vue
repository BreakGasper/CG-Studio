<script setup>
import { stats } from '../data/content'
import CountUp from './CountUp.vue'
import { openBooking } from '../composables/useUi'

// Cada servicio es un "vial" con su propia tapa de color (misma etiqueta, distinto color)
const vials = [
  { k: 'api', n: 'API', d: 'Integraciones', c: '#7c5cf0' },
  { k: 'app', n: 'App', d: 'Móvil y escritorio', c: '#2b7bf0' },
  { k: 'web', n: 'Web', d: 'Sitios y tiendas', c: '#14c8d8', big: true },
  { k: 'ia', n: 'IA', d: 'Agentes y bots', c: '#f08a2b' },
  { k: 'plat', n: 'SaaS', d: 'Plataformas a medida', c: '#ee4b5a' },
]
</script>

<template>
  <div class="hero">
    <span class="pill hav"><i class="dot"></i>Disponible para proyectos</span>
    <h1 class="disp">Construimos <span class="t2">software &amp; plataformas</span> que la gente recuerda</h1>
    <p class="sub">Web, apps, plataformas y agentes de IA a la medida. Diseño e ingeniería de un solo equipo, con precios en pesos y entregas claras.</p>
    <div class="hcta">
      <a class="btn pri" href="#book" @click.prevent="openBooking('cotiza')">Cotizar mi proyecto</a>
      <a class="btn" href="#book" @click.prevent="openBooking('cita')">Agendar una llamada</a>
      <span class="hnote"><i></i>Respondemos en menos de 24 h</span>
    </div>
    <div class="frame" aria-hidden="true">
      <div class="fbar"><i></i><i></i><i></i><span>cgstudio.web.app</span></div>
      <div class="fscreen">
        <div class="fnav"><b>Web</b><b>App</b><b>IA</b><b>API</b></div>
        <svg class="flogo" viewBox="0 0 1114 530"><use href="#cg" /></svg>
        <div class="vials">
          <div v-for="v in vials" :key="v.k" class="vial" :class="{ big: v.big }" :style="{ '--vc': v.c }">
            <span class="cap"></span>
            <div class="glass"><div class="lab"><small>CG</small><b>{{ v.n }}</b><em>{{ v.d }}</em></div></div>
          </div>
        </div>
      </div>
    </div>
    <div class="hstats">
      <div v-for="s in stats" :key="s.label">
        <CountUp :to="s.to" :suffix="s.suffix" /><span>{{ s.label }}</span>
      </div>
    </div>
  </div>
</template>

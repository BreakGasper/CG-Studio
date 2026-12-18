<script setup>
import { cv, contactEmail } from '../data/content'
const base = import.meta.env.BASE_URL
</script>

<template>
  <section id="cv">
    <div class="eyebrow">Currículum</div>
    <h2 class="disp">Carlos Mendiola, <span class="t2">detrás de CG Studio</span></h2>
    <p class="lead">{{ cv.profile }}</p>
    <div class="cv-meta"><span>{{ cv.role }}</span><span>{{ cv.location }}</span><a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a></div>
    <a class="btn cv-dl" :href="`${base}CV_Carlos_Mendiola.pdf`" download="CV_Carlos_Mendiola.pdf">Descargar CV (PDF)</a>

    <div class="cv-grid">
      <div class="cv-main">
        <h3 class="cv-h">Experiencia laboral</h3>
        <article v-for="j in cv.jobs" :key="j.role + j.period" class="cv-job">
          <header><strong>{{ j.role }}</strong><time>{{ j.period }}</time></header>
          <small>{{ j.org }}</small>
          <ul><li v-for="p in j.points" :key="p">{{ p }}</li></ul>
        </article>
        <h3 class="cv-h">Formación académica</h3>
        <article class="cv-job">
          <header><strong>{{ cv.education.degree }}</strong><time>{{ cv.education.period }}</time></header>
          <small>{{ cv.education.school }}</small>
        </article>
        <h3 class="cv-h">Habilidades técnicas</h3>
        <div class="cv-skills">
          <div v-for="g in cv.skills" :key="g.title" class="cv-sk">
            <h4>{{ g.title }}</h4>
            <div class="chips"><span v-for="i in g.items" :key="i">{{ i }}</span></div>
          </div>
        </div>
      </div>
      <div class="cv-side">
        <div class="cv-box"><h4>Otras tecnologías</h4><div class="chips"><span v-for="t in cv.tools" :key="t">{{ t }}</span></div></div>
        <div class="cv-box"><h4>Habilidades blandas</h4><ul><li v-for="s in cv.soft" :key="s">{{ s }}</li></ul></div>
        <div class="cv-box"><h4>Idiomas</h4><ul><li v-for="l in cv.langs" :key="l">{{ l }}</li></ul></div>
        <div class="cv-box"><h4>Otros datos</h4><ul><li v-for="e in cv.extra" :key="e">{{ e }}</li></ul></div>
      </div>
    </div>
  </section>
</template>

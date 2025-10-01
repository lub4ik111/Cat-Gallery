<template>
  <div id="app">
    <h1>
      <!-- keep your SVG or paste it here -->
      Cat Gallery
    </h1>

    <button @click="fetchCats" :disabled="loading">
      {{ loading ? 'Loading...' : 'Refresh' }}
    </button>

    <div class="gallery" v-if="!loading">
      <img v-for="(cat, index) in cats" :key="index" :src="cat.url" @click="openCat(cat.url)" />
    </div>

    <div class="gallery skeleton" v-else>
      <div class="skeleton-card" v-for="n in 6" :key="n" aria-hidden="true"></div>
    </div>

    <div v-if="selectedCat" class="modal" @click="closeModal">
      <img :src="selectedCat" @click.stop />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const cats = ref([])
const selectedCat = ref(null)
const loading = ref(false)

const fetchCats = async () => {
  try {
    loading.value = true
    const url = `https://api.thecatapi.com/v1/images/search?limit=6&_=${Date.now()}`
    const response = await fetch(url, { cache: 'no-cache' })
    const data = await response.json()
    cats.value = data.slice(0, 6)
  } catch (error) {
    console.error('Error:', error)
  } finally {
    loading.value = false
  }
}

const openCat = (cat) => (selectedCat.value = cat)
const closeModal = () => (selectedCat.value = null)

onMounted(fetchCats)
</script>
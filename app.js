const { createApp, ref, onMounted } = Vue;

createApp({
  setup() {
    const cats = ref([]);       
    const selectedCat = ref(null);
    const loading = ref(false);

    // Fetch cats from the API
    const fetchCats = async () => {
      try {
        loading.value = true;
        const url = `https://api.thecatapi.com/v1/images/search?limit=6&_=${Date.now()}`;
        const response = await fetch(url, { cache: "no-cache" });
        const data = await response.json();
        cats.value = data.slice(0, 6); 
      } catch (error) {
        console.error("Błąd:", error);
      } finally {
        loading.value = false;
      }
    };

// modal window
    const openCat = (cat) => {
      selectedCat.value = cat;
    };


    const closeModal = () => {
      selectedCat.value = null;
    };

    onMounted(fetchCats);

    return {
      cats,
      selectedCat,
      loading,
      fetchCats,
      openCat,
      closeModal
    };
  }
}).mount("#app");

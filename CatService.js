fetch('https://api.thecatapi.com/v1/images/search?limit=6')
  .then(res => res.json())
  .then(data => {
    this.images = data; 
  });
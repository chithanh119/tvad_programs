
async function loadPrograms() {
  const response = await fetch('programs.json');
  const programs = await response.json();

  const grid = document.getElementById('program-grid');
  const filterSelect = document.getElementById('filter');

  // Populate filter options
  const categories = [...new Set(programs.map(p => p.category))];
  categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    filterSelect.appendChild(option);
  });

  function render(list) {
    grid.innerHTML = '';
    list.forEach(p => {
      const card = document.createElement('div');
      card.className = 'program-card';
      const img = document.createElement('img');
      img.src = p.image; // Local image path
      img.onerror = () => { img.src = 'images/placeholder.jpg'; };
      const content = document.createElement('div');
      content.className = 'program-card-content';
      const title = document.createElement('h3');
      title.textContent = p.name;
      const cat = document.createElement('p');
      cat.textContent = 'Thể loại: ' + p.category;
      const summary = document.createElement('p');
      summary.textContent = p.summary ? p.summary.substring(0, 120) + '...' : '';
      content.appendChild(title);
      content.appendChild(cat);
      content.appendChild(summary);
      card.appendChild(img);
      card.appendChild(content);
      card.onclick = () => {
        localStorage.setItem('program', JSON.stringify(p));
        window.location.href = 'detail.html';
      };
      grid.appendChild(card);
    });
  }

  render(programs);

  document.getElementById('search').addEventListener('input', e => {
    const keyword = e.target.value.toLowerCase();
    const filtered = programs.filter(p => p.name.toLowerCase().includes(keyword));
    render(filtered);
  });

  filterSelect.addEventListener('change', e => {
    const value = e.target.value;
    const filtered = value ? programs.filter(p => p.category === value) : programs;
    render(filtered);
  });
}

loadPrograms();

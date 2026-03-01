const views = document.querySelectorAll('.view');
const buttons = document.querySelectorAll('.bottom-nav button');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    views.forEach(v => v.classList.remove('active'));
    buttons.forEach(b => b.classList.remove('active'));
    document.getElementById(btn.dataset.view).classList.add('active');
    btn.classList.add('active');
  });
});

buttons[0].classList.add('active');
document.getElementById('home').innerHTML = `
<h2>Welcome</h2>
<div class="card">Explore sectors and job roles to plan your career path.</div>
`;

document.getElementById('sectors').innerHTML = `
<h2>Sectors</h2>
<div class="card">Technology</div>
<div class="card">Healthcare</div>
<div class="card">Hospitality</div>
<div class="card">Finance</div>
`;

document.getElementById('jobs').innerHTML = `
<h2>Job Roles</h2>
<div class="card">
  <span>Frontend Developer</span>
  <button onclick="addBookmark('Frontend Developer')">Bookmark</button>
</div>
<div class="card">
  <span>Nurse</span>
  <button onclick="addBookmark('Nurse')">Bookmark</button>
</div>
<div class="card">
  <span>Hotel Manager</span>
  <button onclick="addBookmark('Hotel Manager')">Bookmark</button>
</div>
`;

document.getElementById('about').innerHTML = `
<h2>About</h2>
<div class="card">This app helps users explore sectors and career opportunities.</div>
`;

document.getElementById('settings').innerHTML = `
<h2>Settings</h2>
<div class="card">
  <label>
    <span>Dark Mode</span>
    <input type="checkbox" id="darkModeToggle">
  </label>
</div>
`;

const toggle = document.getElementById('darkModeToggle');

if(localStorage.getItem('darkMode') === 'true'){
  document.body.classList.add('dark');
  toggle.checked = true;
}

toggle.addEventListener('change', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('darkMode', toggle.checked);
});

function addBookmark(role) {
  let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
  if (!bookmarks.includes(role)) {
    bookmarks.push(role);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    loadBookmarks();
  }
}

function loadBookmarks() {
  let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
  const container = document.getElementById('myplan');
  container.innerHTML = `<h2>My Plan</h2>`;

  if (bookmarks.length === 0) {
    container.innerHTML += `<div class="card">No bookmarks yet</div>`;
  } else {
    bookmarks.forEach(item => {
      container.innerHTML += `<div class="card">${item}</div>`;
    });
  }
}

loadBookmarks();
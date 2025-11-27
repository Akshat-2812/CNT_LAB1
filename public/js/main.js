
document.addEventListener('DOMContentLoaded', ()=> {
  const api = '/api';

  const lf = document.getElementById('loginForm');
  if(lf){
    lf.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const res = await fetch(api + '/auth/login', {
        method:'POST', headers:{'content-type':'application/json'},
        body: JSON.stringify({email,password})
      });
      const data = await res.json();
      const msg = document.getElementById('msg');
      if(res.ok){ localStorage.setItem('token', data.token); window.location = '/catalog.html'; }
      else msg.textContent = data.error || 'Login failed';
    });
  }

  // Register
  const rf = document.getElementById('registerForm');
  if(rf){
    rf.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('emailR').value;
      const password = document.getElementById('passwordR').value;
      const res = await fetch(api + '/auth/register', {
        method:'POST', headers:{'content-type':'application/json'},
        body: JSON.stringify({name,email,password})
      });
      const data = await res.json();
      const msg = document.getElementById('msgR');
      if(res.ok){ msg.style.color='green'; msg.textContent = 'Registered — please login'; setTimeout(()=>window.location='/login.html',900); }
      else msg.textContent = data.error || 'Registration failed';
    });
  }

  // Catalog
  const booksDiv = document.getElementById('books');
  const searchBtn = document.getElementById('searchBtn');
  if(booksDiv){
    async function load(q=''){
      booksDiv.innerHTML = '<p>Loading…</p>';
      const res = await fetch(api + '/books?q=' + encodeURIComponent(q));
      const list = await res.json();
      if(!Array.isArray(list)) { booksDiv.innerHTML = '<p>No books</p>'; return; }
      booksDiv.innerHTML = list.map(b=>`
        <div class="book">
          <img src="${b.cover || '/assets/covers/default.png'}" alt="${b.title}">
          <div>
            <h4>${b.title}</h4>
            <p>${b.author} · ₹${b.price || '--'}</p>
            <p>${(b.description||'').slice(0,100)}</p>
          </div>
        </div>
      `).join('');
    }
    load();
    if(searchBtn){
      searchBtn.addEventListener('click', ()=> {
        const q = document.getElementById('search').value || '';
        load(q);
      });
      document.getElementById('search').addEventListener('keydown', (e)=>{ if(e.key==='Enter') searchBtn.click(); });
    }
  }
});

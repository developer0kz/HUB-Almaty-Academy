(function(){
  // Theme switcher
  const btn = document.getElementById('themeSwitch');
  const root = document.body;
  const saved = localStorage.getItem('ui-theme');
  if(saved) root.classList.toggle('theme-dark', saved === 'dark');
  btn.addEventListener('click', ()=>{
    const isDark = root.classList.toggle('theme-dark');
    localStorage.setItem('ui-theme', isDark ? 'dark' : 'light');
  });

  // follower
  const follower = document.getElementById('follower');
  document.addEventListener('mousemove', (e)=>{
    follower.style.left = e.clientX + 'px';
    follower.style.top = e.clientY + 'px';
  });

  // logic
  const form = document.getElementById('signupForm');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.innerText = 'Отправка...';
    setTimeout(()=>{
      btn.disabled=false; btn.innerText='Отправить';
      const modal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
      modal.hide();
      alert(`Спасибо, ${payload.name}! Мы свяжемся по ${payload.phone}`);
      form.reset();
    }, 900);
  });
})();




 // Countdown Timer (пример на 5 дней)
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 5);

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      document.getElementById("countdown").innerHTML = "Марафон уже начался!";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML = `
      <div><span>${days}</span><br><small>дней</small></div>
      <div><span>${hours}</span><br><small>часов</small></div>
      <div><span>${minutes}</span><br><small>минут</small></div>
      <div><span>${seconds}</span><br><small>секунд</small></div>
    `;
  }

  setInterval(updateCountdown, 1000);






document.addEventListener("DOMContentLoaded", () => {
  const panel = document.getElementById("coursesPanel");
  const content = document.getElementById("coursesContent");

  // Когда открывается "Каталог курсов"
  panel.addEventListener("show.bs.offcanvas", async () => {
    content.innerHTML = `<div class="text-center text-muted">Загрузка...</div>`;

    try {
      // ⬇️ Вот эта строка загружает курсы из файла courses.json
      const res = await fetch("courses.json");
      const courses = await res.json();

      // Создаём карточки курсов
      content.innerHTML = courses.map(course => `
        <div class="col-10 course-card p-3 bg-white rounded-4 shadow-sm animate__animated animate__fadeInUp">
          <h6 class="fw-bold mb-1 text-primary">${course.title}</h6>
          <p class="mb-2 small text-muted">${course.description}</p>
          <button class="btn btn-outline-primary btn-sm">Подробнее</button>
        </div>
      `).join("");
    } catch (err) {
      content.innerHTML = `<div class="text-danger text-center">Ошибка загрузки курсов 😢</div>`;
      console.error(err);
    }
  });
});




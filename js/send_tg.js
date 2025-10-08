document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("marathonForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // отменяем перезагрузку

    const name = this.name.value;
    const email = this.email.value;
    const phone = this.phone.value;

    const message = `🚀 Новая регистрация на марафон:\n👤 Имя: ${name}\n📧 Почта: ${email}\n📱 Телефон: ${phone}`;

    // === Укажи свои данные ===
    const token = "8318794648:AAHdXEZQIw9dy3fH2MXmA3OS0RB5P3FMtZI";   // токен бота
    const chatId = "7589509362";       // chat_id
    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML"
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.ok) {
          alert("✅ Вы успешно зарегистрированы!");
          form.reset();
        } else {
          alert("❌ Ошибка при регистрации. Попробуйте позже.");
        }
      })
      .catch(err => {
        alert("⚠️ Ошибка подключения.");
        console.error(err);
      });
  });
});

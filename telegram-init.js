// Инициализация Telegram Mini App
window.addEventListener('load', () => {
  const tg = window.Telegram.WebApp;
  
  if (tg) {
    tg.ready();  // Сообщаем Telegram, что app готово
    tg.expand(); // Разворачиваем на весь экран
    
    // Подстраиваем тему под Telegram (светлая/тёмная)
    document.body.style.background = tg.themeParams.bg_color || '#312d3d';  // Фоллбек на ваш градиент
    document.body.style.color = tg.themeParams.text_color || 'white';
    
    // Пример: приветствие пользователя (если есть данные)
    if (tg.initDataUnsafe?.user) {
      console.log('Пользователь Telegram:', tg.initDataUnsafe.user);
      // Можно показать имя: alert(`Привет, ${tg.initDataUnsafe.user.first_name}!`);
    }
    
    // Обработка кнопки "Закрыть" (если нужно)
    tg.enableClosingConfirmation();  // Просить подтверждение при закрытии
  } else {
    console.warn('Не в Telegram — тестируем вне Mini App');
  }
});
document.addEventListener('DOMContentLoaded', () => {
    const btnUp = document.querySelector('.btn-up');
    const btnDown = document.querySelector('.btn-down');
    
    // Собираем все секции твоего сайта по порядку
    const sections = Array.from(document.querySelectorAll('.FirstP, .MainP, .SecondP,  .LastP, .ContactP'));

    // Функция, которая определяет, какая секция сейчас ближе всего к верху экрана
    function getCurrentSectionIndex() {
        let currentIdx = -1;
        let minDistance = Infinity;

        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            // Нам важна секция, верх которой ближе всего к верхней границе экрана (0)
            const distance = Math.abs(rect.top);
            if (distance < minDistance) {
                minDistance = distance;
                currentIdx = index;
            }
        });
        return currentIdx;
    }

    // Клик по стрелке ВНИЗ (Следующая секция)
    if (btnDown) {
        btnDown.addEventListener('click', () => {
            const currentIdx = getCurrentSectionIndex();
            
            // Если есть следующая секция, скроллим к ней
            if (currentIdx !== -1 && currentIdx < sections.length - 1) {
                sections[currentIdx + 1].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                // Если это уже самая последняя секция, плавно опускаемся к футеру
                document.querySelector('footer')?.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Клик по стрелке ВВЕРХ (Предыдущая секция / Самый верх)
    if (btnUp) {
        btnUp.addEventListener('click', () => {
            const currentIdx = getCurrentSectionIndex();
            
            // Проверяем, находится ли пользователь уже в самом верху страницы
            if (window.scrollY < 200 || currentIdx === 0) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (currentIdx > 0) {
                // Скроллим к предыдущей секции
                sections[currentIdx - 1].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});


document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".card-track");
  const container = document.querySelector(".card-container");
  
  if (!track || !container) return;

  // Настраиваем автопрокрутку (в миллисекундах, 3000 = 3 секунды)
  const autoplayInterval = 3000; 
  let scrollSpeed = 1; // 1 — листает вправо, -1 — листает влево

  function moveNext() {
    // Берем первую карточку и вычисляем ее полную ширину с учетом gap
    const firstCard = track.querySelector(".book-card");
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
    const amountToMove = cardWidth + gap;

    // Анимируем сдвиг трека влево
    track.style.transition = "transform 0.5s ease-in-out";
    track.style.transform = `translateX(-${amountToMove}px)`;

    // После завершения анимации перекидываем первый элемент в конец
    track.addEventListener("transitionend", function handler() {
      track.style.transition = "none"; // Выключаем анимацию на время переноса
      track.style.transform = "translateX(0)"; // Сбрасываем позицию трека
      track.appendChild(firstCard); // Перемещаем саму карточку в конец DOM-дерева
      track.removeEventListener("transitionend", handler);
    }, { once: true });
  }

  function movePrev() {
    // Для движения назад сначала перекидываем последнюю карточку в начало
    const cards = track.querySelectorAll(".book-card");
    const lastCard = cards[cards.length - 1];
    if (!lastCard) return;

    const cardWidth = lastCard.offsetWidth;
    const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
    const amountToMove = cardWidth + gap;

    // Сдвигаем трек заранее без анимации, чтобы подготовить место
    track.style.transition = "none";
    track.style.transform = `translateX(-${amountToMove}px)`;
    track.insertBefore(lastCard, track.firstChild);

    // В следующем кадре плавно возвращаем трек в положение 0
    requestAnimationFrame(() => {
      track.style.transition = "transform 0.5s ease-in-out";
      track.style.transform = "translateX(0)";
    });
  }

  // Запуск автоматической прокрутки по кругу
  let autoplay = setInterval(moveNext, autoplayInterval);

  // Останавливаем автопрокрутку, если пользователь навел мышь на карусель
  container.addEventListener("mouseenter", () => clearInterval(autoplay));
  
  // Возобновляем, когда мышь уходит
  container.addEventListener("mouseleave", () => {
    autoplay = setInterval(moveNext, autoplayInterval);
  });
});




window.addEventListener("load", () => {

  document.body.style.overflow = "hidden";

  const tl = gsap.timeline();

  tl.to(".loader-logo span:not(.loader-x)", {
    opacity: 1,
    scale: 1,
    duration: 0.3,
    stagger: 0.08,
    ease: "back.out(2)"
  })

  .to(".loader-x", {
    opacity: 1,
    scale: 1,
    duration: 0.4,
    ease: "power3.out"
  })

  .to(".loader-logo", {
    scale: 1.1,
    duration: 0.3
  })

  .to(".loader-x", {
    scale: window.innerWidth < 768 ? 35 : 55,
    filter: "blur(12px)",
    duration: 1.6,
    ease: "power4.inOut"
  })

  .to("#preloader", {
    opacity: 0,
    duration: 0.35
  })

  .call(() => {
    document.getElementById("preloader").remove();

    document.body.style.overflow = "auto";

    gsap.to("#site-content", {
      opacity: 1,
      duration: 0.7
    });
  });

});
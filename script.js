const devicesRange = document.querySelector("#devicesRange");
const devicesValue = document.querySelector("#devicesValue");
const recommendation = document.querySelector("#recommendation");
const speedValue = document.querySelector("#speedValue");
const leadForm = document.querySelector("#lead");
const formStatus = document.querySelector("#formStatus");

function updateRecommendation() {
  const devices = Number(devicesRange.value);
  devicesValue.textContent = devices;

  if (devices <= 6) {
    recommendation.textContent = "Рекомендуем Дача 100";
    speedValue.textContent = "100 Мбит/с";
    return;
  }

  if (devices <= 18) {
    recommendation.textContent = "Рекомендуем Дача 300";
    speedValue.textContent = "300 Мбит/с";
    return;
  }

  recommendation.textContent = "Рекомендуем Дача 500";
  speedValue.textContent = "500 Мбит/с";
}

devicesRange.addEventListener("input", updateRecommendation);

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Заявка готова. Менеджер Интеркон свяжется с вами для проверки адреса дачи.";
  leadForm.reset();
  updateRecommendation();
});

updateRecommendation();

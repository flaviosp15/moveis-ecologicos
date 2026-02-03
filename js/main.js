var banners = ['Do lixo ao luxo!', 'Reaproveitar é aproveitar!'];
var currentBanner = 0;

function changeBanner() {
  currentBanner = (currentBanner + 1) % 2;
  document.querySelector('h2#mensagem').textContent = banners[currentBanner];
}

setInterval(changeBanner, 1000);

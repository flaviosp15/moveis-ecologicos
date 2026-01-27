var banners = ["Os melhores do Brasil", "Qualidade e preço baixo!"];
var currentBanner = 0;

function changeBanner() {
	currentBanner = (currentBanner + 1) % 2;
	document.querySelector("h2#mensagem").textContent = banners[currentBanner];
};

setInterval(changeBanner, 2000);

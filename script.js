const container = document.querySelector(".container");

const allCountriesSection = document.querySelector(".main__all-countries");

const searchInput = document.querySelector(".main__country-search");
const searchButton = document.querySelector(".main__search-button");

const mainTitle = document.querySelector(".main__title");

async function renderAllCountries() {
  const response = await fetch("https://restcountries.com/v3.1/all?fields=name,flags");
  const data = await response.json();

  data.forEach((country) => {
    // card div
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("card");

    cardDiv.addEventListener("click", () => {
      renderCountry(h2.innerText.trim());
    });

    // flag image div
    const flagImageDiv = document.createElement("div");
    flagImageDiv.classList.add("main__flag-image");

    // flag img src
    const img = document.createElement("img");
    img.setAttribute("src", country.flags.png);
    img.setAttribute("alt", `${country.name.common}-flag`);
    flagImageDiv.append(img);

    // country title
    const h2 = document.createElement("h2");
    h2.classList.add("main__country-name");
    h2.innerText = country.name.common;

    cardDiv.append(flagImageDiv, h2);
    allCountriesSection.append(cardDiv);
  });
}
renderAllCountries();

async function renderCountry(country) {
  let response = await fetch("https://restcountries.com/v3.1/name/" + country + "?fullText=true");
  if (!response.ok) {
    response = await fetch("https://restcountries.com/v3.1/name/" + country);
    if (!response.ok) {
      document.querySelector(".main__alert").style.display = "block";
      setTimeout(() => {
        document.querySelector(".main__alert").style.display = "none";
      }, 3000);
      return;
    }
  }
  const data = await response.json();
  const flag = data[0].flags.png;
  const commonName = data[0].name.common;
  const officialName = data[0].name.official;
  const capital = data[0].capital;
  const region = data[0].region;
  const subregion = data[0].subregion;
  const languages = Object.values(data[0].languages).join(", ");
  const borders =
    data[0].borders && data[0].borders.length
      ? data[0].borders.join(", ")
      : "No bordering countries";

  const coordinates = () => {
    if (!data[0].latlng) {
      return "No coordinates";
    } else {
      const lat = data[0].latlng[0];
      const lng = data[0].latlng[1];

      const firstDegree = lat >= 0 ? "°N" : "°S";
      const secondDegree = lng >= 0 ? "°E" : "°W";

      return `${Math.abs(lat).toFixed(2)}${firstDegree} ${Math.abs(lng).toFixed(2)}${secondDegree}`;
    }
  };

  const area = data[0].area.toLocaleString("en-EN");

  const timezones = data[0].timezones.join(", ");

  const currencies = Object.values(data[0].currencies)
    .map((curr) => curr.name)
    .join(", ");

  container.innerHTML = `
        <img class="single__flag" src=${flag} alt="" />
        <h1 class="single__title">${commonName}</h1>
        <div class="single__cards-grid">
          <div class="single__card">
            <h2 class="single__card-title">Official Name</h2>
            <span>${officialName}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Capital</h2>
            <span>${capital}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Region</h2>
            <span>${region}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Subregion</h2>
            <span>${subregion}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Languages</h2>
            <span>${languages}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Bordering Countries</h2>
            <span>${borders}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Coordinates</h2>
            <span>${coordinates()}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Area</h2>
            <span>${area} km²</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Timezone</h2>
            <span>${timezones}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Population</h2>
            <span>${data[0].population.toLocaleString("en-EN")}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">Currencies</h2>
            <span>${currencies}</span>
          </div>

          <div class="single__card">
            <h2 class="single__card-title">WIKI</h2>
            <span>
            <a class="single__wiki-link" href="https://www.wikiwand.com/en/articles/${country}" target="_blank"
            >Learn More</a>
            </span>
          </div>
        </div>`;
}

searchInput.addEventListener("keydown", async (e) => {
  if (e.key === "Enter") {
    const searchedCountry = searchInput.value.trim();
    e.preventDefault();
    if (!searchedCountry) return;
    await renderCountry(searchedCountry);
  }
});

searchButton.addEventListener("click", async () => {
  const searchedCountry = searchInput.value.trim();
  if (!searchedCountry) return;
  await renderCountry(searchedCountry);
});

mainTitle.addEventListener("click", (e) => {
  e.preventDefault();
  location.reload();
});

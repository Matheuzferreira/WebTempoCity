async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "8ebd8789b836028982244765e69cc754"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=pt_br`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      document.getElementById("weather").innerHTML = `<p>Cidade não encontrada!</p>`;
      return;
    }

    // Converter para Celsius
    const temp = (data.main.temp - 273.15).toFixed(1);
    const desc = data.weather[0].description;
    const icon = data.weather[0].icon;

    document.getElementById("weather").innerHTML = `
      <h2>${data.name}</h2>
      <img src="https://openweathermap.org/img/wn/${icon}@4x.png" alt="Ícone do clima">
      <p><strong>Temperatura:</strong> ${temp} °C</p>
      <p><strong>Condição:</strong> ${desc}</p>
    `;
  } catch (error) {
    document.getElementById("weather").innerHTML = `<p>Erro ao buscar clima!</p>`;
  }
}

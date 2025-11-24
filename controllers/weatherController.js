import axios from "axios";

export const getWeather = async (req, res) => {
  const city = req.params.name;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`;

    const response = await axios.get(url);

    const data = response.data;

    const weatherInfo = {
      city: data.name,
      temperature: data.main.temp,
      humidity: data.main.humidity,
      condition: data.weather[0].description,
    };

    res.json(weatherInfo);
  } catch (error) {
    res.status(404).json({ message: "City not found or API error" });
  }
};

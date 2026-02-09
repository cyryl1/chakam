const API_KEY = 'b23260750a78abc74dd43e44493c8a09';

async function fetchWeather(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);

        if (!response.ok) {
            throw new Error('Weather data not found');
        }

        const data = await response.json();
        
        return {
            city: data.name,
            country: data.sys.country,
            temp: Math.round(data.main.temp),
            description: data.weather[0].description,
            icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed
        };
    } catch (error) {
        console.error('Error fetching weather:', error);
        throw error;
    }
}
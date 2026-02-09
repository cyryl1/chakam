const userLoading = document.getElementById('user-loading');
const userContent = document.getElementById('user-content');
const weatherLoading = document.getElementById('weather-loading');
const weatherContent = document.getElementById('weather-content');
const refreshBtn = document.getElementById('refresh-btn');

function displayUser(user) {
    document.getElementById('user-avatar').src = user.avatar;
    document.getElementById('user-name').textContent = user.name;
    document.getElementById('user-email').textContent = user.email;
    document.getElementById('user-location').textContent = `${user.city}, ${user.country}`;
    document.getElementById('user-phone').textContent = user.phone;

    userLoading.classList.add('hidden');
    userContent.classList.remove('hidden');
}

function displayWeather(weather) {
    document.getElementById('weather-icon').src = weather.icon;
    document.getElementById('weather-city').textContent = `${weather.city}, ${weather.country}`;
    document.getElementById('weather-temp').textContent = `${weather.temp}°C`;
    document.getElementById('weather-description').textContent = weather.description;
    document.getElementById('weather-humidity').textContent = `Humidity: ${weather.humidity}%`;
    document.getElementById('weather-wind').textContent = `Wind Speed: ${weather.windSpeed} m/s`;

    weatherLoading.classList.add('hidden');
    weatherContent.classList.remove('hidden');
}

function showError(elementId, message) {
    const el = document.getElementById(elementId);
    el.textContent = message;
    el.classList.remove('hidden');
    el.classList.add('error');
}

function capitalize(str) {
    return str.replace(/\b\w/g, char => char.toUpperCase());
}

async function loadDashboard() {
    userLoading.classList.remove('hidden');
    weatherLoading.classList.remove('hidden');
    userContent.classList.add('hidden');
    weatherContent.classList.add('hidden');
    refreshBtn.disabled = true;

    try {
        const user = await fetchRandomUser();
        displayUser(user);

        try {
            const weather = await fetchWeather(user.city);
            displayWeather(weather);
        } catch (error) {
            showError('weather-error', 'Failed to load weather data.');
        }
    } catch (error) {
        showError('user-error', 'Failed to load user data.');
    }
    refreshBtn.disabled = false;
}

refreshBtn.addEventListener('click', loadDashboard);

loadDashboard();
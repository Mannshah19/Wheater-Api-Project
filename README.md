# Weather Forecast App

Just a simple weather app I built to play around with the OpenWeatherMap API. You can search by city name or latitude/longitude, and it'll show you the temperature, humidity, wind speed, sunrise/sunset times, and all that good stuff. It also changes the card's background color based on the weather — blueish for rain, white for snow, that kind of thing.

## Screenshots

This is what the app looks like before searching — just the search interface:

![Before searching](./images/Before-search.png)

And here's after searching for a city — weather data shows up inside the card:

![After searching](./images/After-search.png)

Here's a quick demo:

[▶ Watch Demo Video](https://drive.google.com/file/d/1s1q5tlkpJsGGJpt6-atbcipd5goP_X2Y/view?usp=sharing)

## How to run

Just open `index.html` in your browser. No build tools, no npm install, nothing fancy. The repo already has a demo API key so it should work right away.

If you want to use your own key, open `script.js` and swap out the `API_KEY` variable. You can get a free one from [OpenWeatherMap](https://openweathermap.org/api).

## What's inside

- `index.html` — the layout
- `style.css` — all the styling (glassmorphism, animations, responsive stuff)
- `script.js` — fetching weather data, updating the UI, switching themes

## Things to know

- Units are in metric (°C, km/h)
- It uses your browser's geolocation if you click the location button
- The theme class (clear, clouds, rain, etc.) gets applied to the card dynamically


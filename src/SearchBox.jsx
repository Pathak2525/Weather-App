
import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';

export default function SearchBox({ updateInfo }) {

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "ad49f934eb5a7564bfc6a9c7d75bc460";

    const [city, setCity] = useState("");
    const [error, setError] = useState("");

    const getWeatherInfo = async () => {
      try {
        const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);

        const jsonResponse = await response.json();

        console.log(jsonResponse);

        if (jsonResponse.cod !== 200) {
            alert(jsonResponse.message);
            return null;
        }

        const result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        };

        console.log(result);

        return result;
      } catch (error) {
        setError("Failed to fetch weather information. Please try again later.");
      }
        
    };

    const handleChange = (evt) => {
        setCity(evt.target.value);
    };

    const handleSubmit = async (evt) => {

      try {
          evt.preventDefault();

        if (!city.trim()) {
            return;
        }

        const newInfo = await getWeatherInfo();

        if (newInfo) {
            updateInfo(newInfo);
        }

        setCity("");
      } catch (error) {
        setError("An error occurred while fetching weather information. Please try again later.");
      }
    };

    return (
        <div className="search-box">

            <form onSubmit={handleSubmit}>

                <TextField
                    id="City"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />

                <br />
                <br />

                <br />
                <br />

                <Button
                    variant="contained"
                    type="submit"
                >
                    Search
                </Button>
                {error && <p style={{ color: 'red' }}>No such place exists.</p>}
            </form>

        </div>
    );
}





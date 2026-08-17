
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';

export default function InfoBox({ info }) {

    const INIT_URL =
        "https://images.unsplash.com/photo-1662377824580-a540e7728635?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGR1c3R5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
       
    const HOT_URL = "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL = "https://images.unsplash.com/photo-1593435713463-e8bf5bea9786?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Q09MRF8lMjB3ZWF0aGVyfGVufDB8fDB8fHww";
    const RAIN_URL = "https://images.unsplash.com/photo-1623925226045-be7b15b368a3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fFJBSU5fJTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";



    return (
        <div className="Info-box">

     

            <div className="cardContainer">

                <Card sx={{ maxWidth: 345 }}>

                    <CardMedia
                        sx={{ height: 140 }}
                        image={info.humidity > 50 ? HOT_URL : info.humidity < 30 ? COLD_URL : RAIN_URL}
                        title="weather"
                    />

                    <CardContent>

                        <Typography
                            gutterBottom
                            variant="h5"
                            component="div"
                        >
                            {info.city}
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{ color: 'text.secondary' }}
                            component="div"
                        >

                            <p>
                                Temperature: {info.temp}&deg;C
                            </p>

                            <p>
                                Humidity: {info.humidity}%
                            </p>

                            <p>
                                Weather: {info.weather}
                            </p>

                            <p>
                                Min Temp: {info.tempMin}&deg;C
                            </p>

                            <p>
                                Max Temp: {info.tempMax}&deg;C
                            </p>

                            <p>
                                The weather can be described as {info.weather}
                                and feels like: {info.feelsLike}&deg;C
                            </p>

                        </Typography>

                    </CardContent>

                </Card>

            </div>

        </div>
    );
}
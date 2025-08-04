import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";

import Typography from "@mui/material/Typography";
import "./InfoBox.css";

import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import AcUnitOutlinedIcon from "@mui/icons-material/AcUnitOutlined";
import UmbrellaOutlinedIcon from "@mui/icons-material/UmbrellaOutlined";

export default function InfoBox({ info }) {
  const INIT_URL =
    "https://media.istockphoto.com/id/611879528/photo/evening-over-noida-delhi-buildings.webp?a=1&b=1&s=612x612&w=0&k=20&c=8cCqAqPpaZJDIrndCmzPGoK7jS3Zq3b5MK6kBMN_BSA=";

  const HOT_URL =
    "https://media.istockphoto.com/id/1323823418/photo/low-angle-view-thermometer-on-blue-sky-with-sun-shining.webp?a=1&b=1&s=612x612&w=0&k=20&c=JfCdjP7brx9oUlLT6TIx9OTtEgvEGNpxDcDFqEz0Fo0=";
  const COLD_URL =
    "https://media.istockphoto.com/id/868098786/photo/thermometer-on-snow-shows-low-temperatures-zero-low-temperatures-in-degrees-celsius-and.webp?a=1&b=1&s=612x612&w=0&k=20&c=ID6SPra-gNgAYY7F9p_7_eVLgoxZJeD3N95Nu3LOY9I=";
  const RAIN_URL =
    "https://media.istockphoto.com/id/624868974/photo/its-raining-in-kolkata.jpg?s=612x612&w=0&k=20&c=GTqHBBmBtUULAAm3XPsbms6JrVp7Z4gjx-Agqe0DrjM=";

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              info.humidity > 80
                ? RAIN_URL
                : info.temp > 15
                ? HOT_URL
                : COLD_URL
            }
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
              {info.humidity > 80 ? (
                <UmbrellaOutlinedIcon />
              ) : info.temp > 15 ? (
                <WbSunnyOutlinedIcon />
              ) : (
                <AcUnitOutlinedIcon />
              )}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              <p>Temperature = {info.temp}&deg;C</p>
              <p>Humidity = {info.humidity}&deg;C</p>
              <p>Min Temp = {info.tempMin}&deg;C</p>
              <p>Max Temp = {info.tempMax}&deg;C</p>
              <p>
                {" "}
                The Weather can be described as <i>{info.weather}</i> and
                feels_like = {info.feels_like}&deg;C
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

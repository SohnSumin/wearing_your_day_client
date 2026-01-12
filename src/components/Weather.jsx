import "./Weather.css";
import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const Weather = ({ forecastTemp, setForecastTemp }) => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const today = new Date();

  const getExactHour = (today) => {
    let hour = today.getHours();
    if (hour === 12) {
      return `오후 ${hour}`;
    } else if (hour < 12) {
      return `오전 ${hour}`;
    } else return `오후 ${hour - 12}`;
  };

  useEffect(() => {
    const fetchWeather = async () => {
      const serviceKey =
        "JjSOcMvdVaZjQsnOTBOcrTDgIrHlLATVvhxkkP7QI%2F3F2qTzSThU0VL3MIkovmueGlMey20HiBh4BPFsfd2uPQ%3D%3D"; // 실제 인증키로 교체
      const today = new Date();
      const yyyyMMdd = today.toISOString().slice(0, 10).replace(/-/g, "");
      const baseTimeShort = "0600"; // 초단기 실황 base_time
      const baseTimeForecast = "0500"; // 예보 base_time
      const nx = 62;
      const ny = 120;

      // 실시간 날씨 (초단기실황)
      const shortUrl = `https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtNcst?serviceKey=${serviceKey}&base_date=${yyyyMMdd}&base_time=${baseTimeShort}&nx=${nx}&ny=${ny}&dataType=JSON`;

      const shortRes = await axios.get(shortUrl);
      const shortItems = shortRes.data.response.body.items.item;

      const current = {};
      shortItems.forEach((item) => {
        current[item.category] = item.obsrValue;
      });
      setCurrentWeather(current);

      // 최고/최저 기온 (예보)
      const forecastUrl = `https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst?serviceKey=${serviceKey}&numOfRows=1000&pageNo=1&dataType=JSON&base_date=${yyyyMMdd}&base_time=${baseTimeForecast}&nx=${nx}&ny=${ny}`;

      const forecastRes = await axios.get(forecastUrl);
      const forecastItems = forecastRes.data.response.body.items.item;

      let maxTemp = null;
      let minTemp = null;

      forecastItems.forEach((item) => {
        if (item.category === "TMX") maxTemp = item.fcstValue;
        if (item.category === "TMN") minTemp = item.fcstValue;
      });

      setForecastTemp({ max: maxTemp, min: minTemp });
    };

    fetchWeather();
  }, []);

  if (!currentWeather) return <div>Loading...</div>;

  return (
    <div className="weather-form">
      <div className="current-time">
        {`${today.getFullYear()}년 ${
          today.getMonth() + 1
        }월 ${today.getDate()}일 ${getExactHour(
          today
        )}시 ${today.getMinutes()}분`}{" "}
      </div>
      <div className="current-location">경기도 용인시 기흥구 기준</div>
      <div className="current-temps">
        <div className="current-temps-text">현재 기온</div>
        <div className="current-temps-data">{currentWeather.T1H}℃</div>
      </div>
      <div className="maxmin-temps">
        <div>최고 기온 | {forecastTemp?.max ?? "정보 없음"}℃</div>
        <div>최저 기온 | {forecastTemp?.min ?? "정보 없음"}℃</div>
      </div>
      <div className="humidity-windspeed">
        <div>습도: {currentWeather.REH}%</div>
        <div>풍속: {currentWeather.WSD} m/s</div>
      </div>
      <div className="rain">
        {currentWeather.PTY === "0"
          ? "오늘은 비/눈 예보가 없습니다."
          : "오늘은 비/눈 예보가 있습니다. 우산을 꼭 챙기세요!"}
      </div>
    </div>
  );
};

export default Weather;

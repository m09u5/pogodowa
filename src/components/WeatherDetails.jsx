import WeatherIcon from './WeatherIcon'
import { useSelector } from 'react-redux'
import { convertTemperature, getUnitSymbol } from '../utils/temperature'

function WeatherDetails({ miasto }) {
  const unit = useSelector(state => state.settings.temperatureUnit)
  const unitSymbol = getUnitSymbol(unit)

  if (!miasto) return null

  const renderTemperature = temp =>
    temp !== undefined && temp !== null
      ? `${convertTemperature(temp, unit)}${unitSymbol}`
      : '-'

  return (
    <div className="details-panel">
      <h2>Szczegóły pogody dla {miasto.miasto}</h2>

      <div className="details-row">
        <div className="details-item">
          <strong>Temperatura</strong>
          <div>{renderTemperature(miasto.aktualnaTemperatura)}</div>
        </div>

        <WeatherIcon condition={miasto.aktualnaPogoda} />

        <div className="details-item">
          <strong>Warunki</strong>
          <div>{miasto.aktualnaPogoda}</div>
        </div>

        <div className="details-item">
          <strong>Wiatr</strong>
          <div>{miasto.aktualnyWiatr}</div>
        </div>

        <div className="details-item">
          <strong>Kierunek wiatru</strong>
          <div>{miasto.aktualnyKierunekWiatru}</div>
        </div>

        <div className="details-item">
          <strong>Zachmurzenie</strong>
          <div>{miasto.aktualneZachmurzenie}</div>
        </div>
      </div>

      {Array.isArray(miasto.prognoza5Dni) && (
        <div className="forecast">
          <h3>5-dniowa prognoza</h3>

          <div className="forecast-row">
            {miasto.prognoza5Dni.map(dzien => (
              <div className="forecast-day" key={dzien.dzien}>
                <WeatherIcon condition={dzien.pogoda} />

                <strong>{dzien.dzien}</strong>

                <div>{renderTemperature(dzien.temperatura)}</div>

                <div>Pogoda: {dzien.pogoda}</div>

                {dzien.kierunekWiatru && (
                  <div>
                    Kierunek wiatru: {dzien.kierunekWiatru}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
export default WeatherDetails
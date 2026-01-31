import WeatherIcon from './WeatherIcon'
import { useSelector } from 'react-redux'
import { convertTemperature, getUnitSymbol } from '../utils/temperature'

function WeatherDetails({ miasto }) {
  const unit = useSelector(state => state.settings.temperatureUnit)
  const unitSymbol = getUnitSymbol(unit)

  if (!miasto) return null

  const renderTemperature = temp =>
    `${convertTemperature(temp, unit)}${unitSymbol}`

  return (
    <div className="card details-panel">
      <h2>Szczegóły pogody dla {miasto.miasto}</h2>

      <div className="details-row">
        <div className="details-item">
          <strong>Temperatura</strong>
          <div>{renderTemperature(miasto.temperatura)}</div>
        </div>

        <WeatherIcon condition={miasto.pogoda} />

        <div className="details-item">
          <strong>Warunki</strong>
          <div>{miasto.pogoda}</div>
        </div>

        <div className="details-item">
          <strong>Wiatr</strong>
          <div>{miasto.wiatr}</div>
        </div>

        <div className="details-item">
          <strong>Kierunek wiatru</strong>
          <div>{miasto.kierunekWiatru}</div>
        </div>

        <div className="details-item">
          <strong>Zachmurzenie</strong>
          <div>{miasto.zachmurzenie}</div>
        </div>
      </div>

      {Array.isArray(miasto.prognoza5Dni) && (
        <div className="forecast">
          <h3>5-dniowa prognoza</h3>

          <div className="forecast-row">
            {miasto.prognoza5Dni.map(dzien => (
              <div className="forecast-day" key={dzien.dzien}>
                <WeatherIcon condition={dzien.pogoda} />

                <div className="details-item">
                  <strong>{dzien.dzien}</strong>
                </div>

                <div>{renderTemperature(dzien.temperatura)}</div>

                <div className="details-item">
                  Pogoda: {dzien.pogoda}
                </div>

                {dzien.kierunekWiatru && (
                  <div className="details-item">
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

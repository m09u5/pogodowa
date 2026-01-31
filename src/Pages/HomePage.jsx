import { useState, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import WeatherCard from '../components/WeatherCard'
import UnitSwitcher from '../components/UnitSwitcher'
import { searchAndAddCity } from '../services/weatherService'

function HomePage({ miasta, onAddCity, onRemoveCity }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [newCitySearch, setNewCitySearch] = useState('')
  const [searchMessage, setSearchMessage] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const navigate = useNavigate()

  const handleClick = useCallback(
    (miasto) => {
      navigate(`/miasto/${miasto.id}`)
    },
    [navigate]
  )

  const handleSearchNewCity = async () => {
    if (!newCitySearch.trim()) return

    const cityExist = miasta.some(
      miasto => miasto.miasto.toLowerCase() === newCitySearch.toLowerCase()
    )

    if (cityExist) {
      setSearchMessage('To miasto już jest na liście')
      setNewCitySearch('')
      return
    }

    try {
      setIsSearching(true)
      setSearchMessage('Szukam miasta...')

      const newCity = await searchAndAddCity(newCitySearch)

      const cityExistById = miasta.some(miasto => miasto.id === newCity.id)
      if (cityExistById) {
        setSearchMessage('To miasto już jest na liście')
        setNewCitySearch('')
        return
      }

      onAddCity(newCity)
      setSearchMessage(`Dodano miasto: ${newCity.miasto}`)
      setNewCitySearch('')
    } catch (error) {
      setSearchMessage(`Błąd: ${error.message}`)
    } finally {
      setIsSearching(false)
    }
  }

  const filteredMiasta = useMemo(() => {
    return miasta.filter(miasto =>
      miasto.miasto.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [miasta, searchTerm])

  return (
    <>
      <h1>Pogoda w Polsce</h1>

      <button onClick={() => navigate('/ulubione')}>
        Ulubione miasta
      </button>

      <UnitSwitcher />

      <div>
        <h3>Dodaj nowe miasto</h3>

        <input
          type="text"
          placeholder="Wpisz nazwę miasta"
          value={newCitySearch}
          onChange={e => setNewCitySearch(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') handleSearchNewCity()
          }}
          disabled={isSearching}
        />

        <button
          onClick={handleSearchNewCity}
          disabled={isSearching}
        >
          {isSearching ? 'Szukam...' : 'Dodaj miasto'}
        </button>

        {searchMessage && <p>{searchMessage}</p>}
      </div>

      <div>
        <input
          type="text"
          placeholder="Szukaj miasta..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="cities-container">
        {filteredMiasta.map(dane => (
          <div key={dane.id}>
            <WeatherCard
              cityId={dane.id}
              miasto={dane.miasto}
              temperatura={dane.aktualnaTemperatura}
              onClick={() => handleClick(dane)}
            />
            <button onClick={() => onRemoveCity(dane.id)}>
              Usuń miasto
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

export default HomePage

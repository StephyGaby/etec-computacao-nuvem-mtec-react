import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [paises, setPaises] = useState([])
  const [loading, setLoading] = useState(true)
  const [busca, setBusca] = useState('')
  const [paisSelecionado, setPaisSelecionado] = useState(null)

  // Lê a variável de ambiente configurada no Render (com fallback para a URL padrão)
  const API_URL = import.meta.env.VITE_API_URL || 'https://restcountries.com/v3.1'

  useEffect(() => {
    fetch(`${API_URL}/all?fields=name,capital,region,population,flags,cca3`)
      .then(res => res.json())
      .then(data => {
        // Ordena os países por nome alfabeticamente
        const paisesOrdenados = data.sort((a, b) => a.name.common.localeCompare(b.name.common))
        setPaises(paisesOrdenados)
        setLoading(false)
      })
      .catch(err => {
        console.error("Erro ao buscar dados dos países:", err)
        setLoading(false)
      })
  }, [API_URL])

  // Filtra os países pelo nome digitado na barra de pesquisa
  const paisesFiltrados = paises.filter(p => 
    p.name.common.toLowerCase().includes(busca.toLowerCase())
  )

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>ETEC - Computação em Nuvem</h1>
      <h2>Consulta de Países (REST Countries)</h2>

      <input 
        type="text" 
        placeholder="Pesquisar país (ex: Brasil, Japan)..." 
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '20px', fontSize: '16px', boxSizing: 'border-box' }}
      />

      {loading ? (
        <p>Carregando países...</p>
      ) : (
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <ul style={{ flex: 1, minWidth: '250px', listStyle: 'none', padding: 0, maxHeight: '450px', overflowY: 'auto', border: '1px solid #ddd', borderRadius: '4px' }}>
            {paisesFiltrados.map((pais) => (
              <li key={pais.cca3} style={{ borderBottom: '1px solid #eee' }}>
                <button 
                  onClick={() => setPaisSelecionado(pais)}
                  style={{ width: '100%', padding: '12px', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '15px' }}
                >
                  {pais.name.common}
                </button>
              </li>
            ))}
          </ul>

          {paisSelecionado && (
            <div style={{ flex: 1, minWidth: '250px', border: '1px solid #ccc', padding: '20px', borderRadius: '8px', textAlign: 'center', backgroundColor: '#f9f9f9' }}>
              <h3>{paisSelecionado.name.common}</h3>
              <img 
                src={paisSelecionado.flags.svg} 
                alt={`Bandeira de ${paisSelecionado.name.common}`} 
                style={{ width: '140px', border: '1px solid #ddd', marginBottom: '15px' }}
              />
              <p><strong>Capital:</strong> {paisSelecionado.capital ? paisSelecionado.capital[0] : 'Não informada'}</p>
              <p><strong>Região:</strong> {paisSelecionado.region}</p>
              <p><strong>População:</strong> {paisSelecionado.population.toLocaleString('pt-BR')} habitantes</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default App
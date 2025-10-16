import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Home() {
  const [clientName, setClientName] = useState('')
  const [linkSent, setLinkSent] = useState(false)

  const sendLink = async () => {
    if (!clientName) return alert('Ingresa el nombre del cliente')

    // Aquí se genera un link simple para el cliente (por ahora simulado)
    const clientLink = `${window.location.href}routines/${encodeURIComponent(clientName)}`
    alert(`Link generado para ${clientName}:\n\n${clientLink}`)
    setLinkSent(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="w-full max-w-md bg-gray-800 p-6 rounded-lg shadow">
        <h1 className="text-2xl font-semibold mb-4 text-white">TrainRestRepeat</h1>
        <p className="text-sm text-gray-300 mb-4">
          Ingresa el nombre del cliente para generar su link de rutina.
        </p>
        <input
          value={clientName}
          onChange={e => setClientName(e.target.value)}
          placeholder="Nombre del cliente"
          className="w-full p-2 border rounded mb-4 bg-gray-700 border-gray-600 text-white"
        />
        <button
          onClick={sendLink}
          className="w-full py-2 bg-green-600 hover:bg-green-500 text-white rounded"
        >
          Generar Link
        </button>
        {linkSent && <p className="

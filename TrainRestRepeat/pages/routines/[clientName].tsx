import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

interface Exercise {
  id: string
  name: string
  video_url: string
  description: string
  sets: number
  reps: number
  notes: string
}

export default function ClientRoutine() {
  const router = useRouter()
  const { clientName } = router.query
  const [exercises, setExercises] = useState<Exercise[]>([])

  useEffect(() => {
    if (!clientName) return

    const fetchRoutine = async () => {
      // Aquí traemos los ejercicios de Supabase filtrando por rutina del cliente
      const { data, error } = await supabase
        .from('routines')
        .select(`
          id,
          routine_exercises(
            sets,
            reps,
            notes,
            exercises(
              id,
              name,
              video_url,
              description
            )
          )
        `)
        .eq('client_name', clientName)

      if (error) {
        console.error(error)
        return
      }

      if (data && data.length > 0) {
        const routineExercises: Exercise[] = data[0].routine_exercises.map((re: any) => ({
          id: re.exercises.id,
          name: re.exercises.name,
          video_url: re.exercises.video_url,
          description: re.exercises.description,
          sets: re.sets,
          reps: re.reps,
          notes: re.notes
        }))
        setExercises(routineExercises)
      }
    }

    fetchRoutine()
  }, [clientName])

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">Rutina de {clientName}</h1>
      {exercises.length === 0 && <p className="text-gray-400">No hay ejercicios asignados.</p>}
      <div className="space-y-6">
        {exercises.map(ex => (
          <div key={ex.id} className="bg-gray-800 p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{ex.name}</h2>
            <p className="text-gray-300 mb-2">{ex.description}</p>
            {ex.video_url && (
              <div className="mb-2">
                <iframe
                  width="100%"
                  height="200"
                  src={ex.video_url.replace('watch?v=', 'embed/')}
                  title={ex.name}
                  allowFullScreen
                />
              </div>
            )}
            <p>
              Sets: {ex.sets} | Reps: {ex.reps} <br />
              Notas: {ex.notes}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

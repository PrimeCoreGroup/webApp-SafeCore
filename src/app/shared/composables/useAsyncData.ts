import { onMounted, onUnmounted, ref, type Ref } from 'vue'

type Opciones = {
  // Recarga silenciosa periódica (ms) para reflejar eventos nuevos sin recargar la página
  refrescarCada?: number
}

// Carga datos al montar y expone loading, error y reload
export function useAsyncData<T>(loader: () => Promise<T>, opciones: Opciones = {}) {
  const data = ref<T | null>(null) as Ref<T | null>
  const loading = ref(true)
  const error = ref<string | null>(null)
  let temporizador: ReturnType<typeof setInterval> | undefined
  let enCurso = false

  async function reload() {
    loading.value = true
    error.value = null
    try {
      data.value = await loader()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'No se pudo cargar la información'
    } finally {
      loading.value = false
    }
  }

  // No muestra el indicador de carga ni borra los datos si la red falla un momento
  async function refrescar() {
    if (enCurso || document.hidden) return
    enCurso = true
    try {
      data.value = await loader()
      error.value = null
    } catch {
      // Se conserva la última información válida
    } finally {
      enCurso = false
    }
  }

  onMounted(() => {
    void reload()
    if (opciones.refrescarCada && opciones.refrescarCada > 0) {
      temporizador = setInterval(() => void refrescar(), opciones.refrescarCada)
    }
  })

  onUnmounted(() => {
    if (temporizador) clearInterval(temporizador)
  })

  return { data, loading, error, reload }
}

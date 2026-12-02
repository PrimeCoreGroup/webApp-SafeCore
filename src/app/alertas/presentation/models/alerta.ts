export type SeveridadAlerta = "critica" | "advertencia" | "informacion";
export type EstadoAlerta = "activa" | "resuelta" | "archivada";

export type Alerta = {
  id: string;
  evento: string;
  severidad: SeveridadAlerta;
  ubicacion: string;
  estado: EstadoAlerta;
  fecha: string;
  // Nombre del dispositivo y, si es un sensor, su id
  dispositivo: string;
  dispositivoId: string | null;
  // Componente del nodo que originó la alerta
  componente?: string | null;
  descripcion: string;
  // Origen: sensor (regla del backend), Edge (evento sísmico clasificado) o manual
  origen?: string;
  // Mediciones del evento sísmico informadas por el Edge
  medicion?: string | null;
};

export type ReconocimientoAlerta = {
  nombre: string;
  correo: string;
  fecha: string;
};

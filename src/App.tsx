import { useState } from "react";

// Clase Cola simple
class Cola {
  private elementos: number[] = [];
  private max: number;

  constructor(capacidad: number) {
    this.max = capacidad;
  }

  encolar(dato: number) {
    if (this.elementos.length < this.max) this.elementos.push(dato);
    else alert("La cola está llena");
  }

  desencolar() {
    if (this.elementos.length > 0) return this.elementos.shift()!;
    alert("La cola está vacía");
    return null;
  }

  peek() {
    return this.elementos[0] ?? null;
  }

  estaVacia() {
    return this.elementos.length === 0;
  }

  getElementos() {
    return [...this.elementos];
  }
}

// Componente React
export default function App() {
  const [cola] = useState(new Cola(5));
  const [valor, setValor] = useState("");
  const [elementos, setElementos] = useState<string>("");

  const actualizar = () => setElementos(cola.getElementos().join(", "));

  const encolar = () => {
    if (valor.trim() !== "" && !isNaN(Number(valor))) {
      cola.encolar(Number(valor));
      setValor("");
      actualizar();
    }
  };

  const desencolar = () => {
    const eliminado = cola.desencolar();
    if (eliminado !== null) actualizar();
  };

  return (
    <div style={{ padding: 20 }}>
      <input
        type="number"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        placeholder="Ingrese un número"
      />
      <button onClick={encolar}>Encolar</button>
      <button onClick={desencolar}>Desencolar</button>
      <button onClick={() => alert(cola.peek() ?? "La cola está vacía")}>Peek</button>
      <button onClick={() => alert(cola.estaVacia() ? "Vacía" : "No vacía")}>¿Está vacía?</button>

      <h3>Cola actual:</h3>
      <div>{elementos}</div>
    </div>
  );
}
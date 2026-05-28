class Queue<T> {
  private elementos: T[] = [];

  public put(elemento: T): void {
    this.elementos.push(elemento);
  }

  public add(elemento: T): void {
    this.elementos.push(elemento);
  }

  public pop(): T | undefined {
    return this.elementos.shift();
  }

  public size(): number {
    return this.elementos.length;
  }

  public get(index: number): T | undefined {
    return this.elementos[index];
  }
}
console.log("--- SIMULACIÓN 1 - COLA DE BOOLEANOS ---");
const colaLuces = new Queue<boolean>();


colaLuces.put(true);   
colaLuces.add(false);  
colaLuces.put(true);   

console.log("Estado de la cola:", colaLuces);
console.log(`Tamaño inicial: ${colaLuces.size()}`);
console.log(`Estado luz posición 0: ${colaLuces.get(0)}`);
console.log(`Estado luz posición 1: ${colaLuces.get(1)}`);
console.log(`Estado luz posición 2: ${colaLuces.get(2)}`);

console.log(`Ejecutando y sacando primer estado: ${colaLuces.pop()}`); // Saca el primer true
console.log(`Nuevo tamaño: ${colaLuces.size()}`);
console.log("Estado final de la cola:", colaLuces);
console.log("\n--- SIMULACIÓN 2 - COLA DE ARRAYS (COORDENADAS GPS) ---");
const colaRuta = new Queue<number[]>();


colaRuta.put([40.7128, -74.0060]); 
colaRuta.add([34.0522, -118.2437]); 
colaRuta.put([51.5074, -0.1278]);   

console.log("Estado de la cola:", colaRuta);
console.log(`Tamaño inicial: ${colaRuta.size()}`);

const coord0 = colaRuta.get(0);
const coord1 = colaRuta.get(1);
const coord2 = colaRuta.get(2);

console.log(`Coordenada 0: Lat: ${coord0?.[0]}, Lng: ${coord0?.[1]}`);
console.log(`Coordenada 1: Lat: ${coord1?.[0]}, Lng: ${coord1?.[1]}`);
console.log(`Coordenada 2: Lat: ${coord2?.[0]}, Lng: ${coord2?.[1]}`);

console.log(`Alcanzando y sacando destino actual: ${colaRuta.pop()}`);
console.log(`Nuevo tamaño de ruta restante: ${colaRuta.size()}`);
console.log("Estado final de la cola:", colaRuta);
console.log("\n--- SIMULACIÓN 3 - COLA DE OBJETOS COMPLEJOS (PEDIDOS) ---");

interface Pedido {
  idPedido: number;
  platillo: string;
  esParaLlevar: boolean;
}

const colaCocina = new Queue<Pedido>();


colaCocina.put({ idPedido: 501, platillo: "Hamburguesa con queso", esParaLlevar: true });
colaCocina.add({ idPedido: 502, platillo: "Pizza Familiar Pepperoni", esParaLlevar: false });
colaCocina.put({ idPedido: 503, platillo: "Ensalada César", esParaLlevar: true });

console.log("Estado de la cola:", colaCocina);
console.log(`Tamaño inicial de pedidos: ${colaCocina.size()}`);

const pedido0 = colaCocina.get(0);
const pedido1 = colaCocina.get(1);
const pedido2 = colaCocina.get(2);

console.log(`Pedido en pos 0: ${pedido0?.platillo} - ¿Para llevar?: ${pedido0?.esParaLlevar ? "Sí" : "No"}`);
console.log(`Pedido en pos 1: ${pedido1?.platillo} - ¿Para llevar?: ${pedido1?.esParaLlevar ? "Sí" : "No"}`);
console.log(`Pedido en pos 2: ${pedido2?.platillo} - ¿Para llevar?: ${pedido2?.esParaLlevar ? "Sí" : "No"}`);

const pedidoDespachado = colaCocina.pop();
console.log(`¡Pedido Entregado!: Nro ${pedidoDespachado?.idPedido} - ${pedidoDespachado?.platillo}`);
console.log(`Pedidos pendientes en cocina: ${colaCocina.size()}`);
console.log("Estado final de la cola:", colaCocina);
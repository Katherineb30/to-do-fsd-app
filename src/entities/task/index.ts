export type { Task } from "./model/task.types"; 

/* 

export
Re-expone (vuelve a exportar) algo que vive en otro módulo para que pueda importarse desde este archivo. Útil para crear un barrel (API pública) en la capa.

type
Indica que la re-exportación es solo de tipos (type-only).
No genera código JavaScript en el build (se elimina en tiempo de compilación).
Evita imports “fantasma” en runtime y ayuda a tree-shaking.
Reduce el riesgo de efectos secundarios por cargar módulos innecesarios.

{ Task }
Es un named export que debe existir en el archivo de origen. Aquí “Task” es un alias de tipo (o podría ser una interface) declarado en el origen.

from "./model/task.types"
Ruta relativa al archivo que define el tipo. Suele omitirse la extensión en TS.
En tu FSD, esto normalmente está dentro de src/entities/task/.

Beneficios:
Encapsulación: otras capas no conocen tu estructura interna (model/…).
Refactors seguros: puedes mover/renombrar archivos internos sin romper imports externos.
Contratos claros: defines qué sale de entities/task y qué se queda privado.

*/

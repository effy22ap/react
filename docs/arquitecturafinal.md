# Arquitectura de Software y Robustez del Sistema (Laboratorio 3)

Este documento detalla cómo la implementación de conceptos avanzados de TypeScript ha optimizado la robustez de la aplicación y minimizado drásticamente la carga de errores en tiempo de ejecución (*runtime*) en comparación con un desarrollo equivalente en JavaScript.

---

## 1. Componentes Genéricos (`DataTable<T>`)
* **Reducción de Riesgos:** En JavaScript una tabla de datos genérica procesa arreglos de objetos (`Object[]`) de manera ciega. Cualquier intento de acceder o mutar dinámicamente un campo inexistente resulta en celdas vacías en la UI o errores fatales.
* **Seguridad en TypeScript:** Mediante el uso de un parámetro genérico `<T>` y restricciones basadas en índices (`keyof T`), garantizamos estáticamente que el mapeo de columnas coincida exclusivamente con propiedades existentes de la entidad elegida (ej. `Estudiante`). Cualquier error tipográfico se detecta en tiempo de compilación y no en producción.

## 2. Tipos de Utilidad (`Partial<T>`)
* **Reducción de Riesgos:** Al gestionar el estado temporal de edición de formularios, JavaScript suele heredar estructuras mutables parciales. Si el código asume que una propiedad existe y el usuario aún no la ha modificado, se produce un error clásico de referencia nula.
* **Seguridad en TypeScript:** El uso implícito de `Partial<T>` obliga al programador y a la interfaz de usuario a validar de forma explícita los escenarios donde ciertas propiedades pueden ser transitoriamente `undefined`, blindando los campos de entrada antes de confirmar el guardado definitivo.

## 3. Uniones Discriminadas y el Tipo `never`
* **Reducción de Riesgos:** El flujo de control mediante condicionales (`switch`/`if`) en JavaScript tradicional carece de memoria sobre las ramificaciones cubiertas. Si se introduce un nuevo estado en la base de datos (por ejemplo, una nueva modalidad de matrícula), la lógica antigua lo ignora silenciosamente o falla inesperadamente.
* **Seguridad en TypeScript:** Al estructurar los estados mediante una unión discriminada por una propiedad común (`tipo`), el compilador deduce de manera estricta qué campos existen en cada bloque de ejecución. El uso de la asignación exhaustiva en el bloque `default` conectada al tipo `never` actúa como una alerta en tiempo de diseño: si añadimos un tipo de matrícula en el futuro y no lo programamos en el reporte, el proyecto se negará a compilar, erradicando los "falsos positivos".

## 4. Conclusión Analítica
La migración de la lógica de negocio a un entorno fuertemente tipado ha transformado las alertas de fallos lógicos desde el entorno del cliente final (el navegador) hacia el entorno integrado del desarrollador (fase de compilación). Esto elimina por completo las interrupciones críticas por punteros nulos o lecturas indefinidas.
# 7. Manual de usuario

La aplicación interna de MB Transfer permite consultar el itinerario diario, registrar traslados, corregir horas de recogida e importar servicios de Sacbé.

## Iniciar sesión

1. Abre la dirección de la aplicación. Si está instalada en tu equipo, abre `http://localhost:3000`.
2. Escribe tu correo o número de identificación en **Identificador**. Introduce tu clave en **Llave de acceso** y selecciona **Entrar**.
3. Al iniciar sesión se abre el itinerario. En la base de demostración puedes usar `operaciones@example.test` y la llave `mbt-demo-2026`.

## Consultar el itinerario

1. En el menú, abre **Itinerario → Visualización**.
2. Pulsa la fecha que aparece encima del itinerario y selecciona un día en el calendario. Los indicadores muestran cuántos servicios hay por fecha.
3. Busca un traslado por hora, cliente, código, vuelo o lugar. También puedes filtrar por tipo de servicio o aliado.
4. Selecciona la fila de un traslado para abrir sus detalles. Para copiar los resultados de la consulta, selecciona **Copiar** y elige **Formato legible** o **Formato CSV**.

## Registrar un traslado

1. En la pantalla del itinerario, selecciona **Nuevo servicio**.
2. Confirma la fecha y completa la hora de recogida, el tipo, el aliado, el nombre del cliente y la cantidad de pasajeros. Indica los lugares de **Recogida** y **Destino**.
3. Para una llegada, selecciona un aeropuerto del catálogo en **Recogida**. Para una salida, selecciónalo en **Destino**. Completa los datos opcionales que correspondan, como el vehículo o el equipaje.
4. Pulsa **Guardar servicio** y verifica que el traslado aparezca en el itinerario de la fecha elegida.

## Corregir la hora de recogida

1. Abre el detalle del traslado y selecciona **Editar**.
2. Cambia el campo **Hora** y pulsa **Guardar cambios**.
3. Abre **Itinerario → Visualización de Horas** para comparar la hora original con la modificada. Para salidas y transferencias, esta pantalla también muestra la hora operativa, adelantada 15 minutos.

Los itinerarios anteriores a ayer se pueden consultar y tienen la edición bloqueada.

## Importar servicios de Sacbé

1. Abre **Itinerario → Importar Sacbé** y elige la fecha que vas a trabajar.
2. Selecciona **Cargar XLSX**, luego **Seleccionar XLSX**, y abre el archivo de Sacbé. La aplicación busca la hoja de la fecha elegida.
3. Revisa los servicios y el estado de cada fila. Si hay un dato incorrecto, corrígelo en el archivo y vuelve a cargarlo.
4. Pulsa **Guardar nuevos**. La aplicación omite los duplicados y las filas inválidas y muestra un resumen de los registros creados, omitidos y con errores.
5. Regresa a **Itinerario → Visualización** para comprobar los servicios importados.

El [README del proyecto](../../README.md#demostración) indica cómo generar un Excel de ejemplo.

## Cerrar sesión

Abre el menú de tu perfil y selecciona **Cerrar sesión**.

# JJFOOX Launcher 0.4.0 experimental

Launcher independiente de JJFOOX CLIENT con interfaz visual renovada.

## Novedades v0.4.0
- Interfaz mucho más cuidada y moderna.
- Vista destacada del usuario con render de su skin.
- Tarjetas de estado y panel de juego más visuales.
- Mantiene Java 21 privado dentro de `~/.jjfooxclient/runtime/java21`.
- Sigue usando Microsoft login, `minecraft-launcher-core` y `msmc`.
- Compilación mediante `.github/workflows/build.yml`.

## Limitaciones actuales
- La skin se obtiene desde un servicio web externo (`mc-heads.net`), así que necesita internet para mostrarla.
- Todavía no incluye editor de HUD ni el rediseño del menú de mods dentro de Minecraft; esta actualización mejora solo el launcher.
- No he probado aquí la compilación final en Windows ni el inicio real del juego tras el cambio visual, por lo que debes verificarlo en GitHub Actions y en tu PC.

## Integración del cliente 0.4.0 y rendimiento
Compila primero JJFOOX-CLIENT y copia su JAR de ejecución (no sources ni dev) a `assets/JJFOOX-Client-0.4.0.jar`. La compilación del instalador fallará deliberadamente si falta. Se elimina el JAR anterior del directorio de juego al instalar el nuevo. Descarga seis mods y dependencias requeridas desde Modrinth, verifica SHA-512. Ajusta VSync, FPS y distancia la primera vez; requiere prueba real en Windows. No se ha cambiado el motor de descarga de assets de Minecraft ni la autenticación.

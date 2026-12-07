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

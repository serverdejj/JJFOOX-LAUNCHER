# JJFOOX Launcher 0.2.0 experimental
Subir todos los archivos a un repositorio nuevo, incluyendo .github/workflows/build.yml. Actions > Build Windows launcher > Artifacts. Descomprimir el artefacto y ejecutar el instalador sin firma. Java 21 debe estar instalado y disponible en PATH. El motor usa minecraft-launcher-core y MSMC; autenticación y lanzamiento no verificados con una cuenta real. Una aplicación pública puede necesitar registro y aprobación de Microsoft/Minecraft. No se incluye Minecraft ni se usa el launcher oficial. Sin actualizaciones automáticas todavía. No se guardan tokens entre sesiones. La mascota es provisional. No publicar como versión estable hasta probar.

## v0.3.0
Java 21 Temurin privado en ~/.jjfooxclient/runtime/java21. Descarga verificada, reutilización y reparación del runtime inválido. Fabric API verificada por SHA-512. No requiere Java en PATH. Compilar con Actions existente.

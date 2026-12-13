# GIT — Estrategia de ramas

Estrategia propuesta para la entrega y mantenimiento. Las versiones ZIP anteriores no equivalen a commits históricos de Git; no se inventará un historial retrospectivo.

## Ramas
- `main`: versión académica estable.
- `develop`: integración de futuros cambios.
- `feature/nombre`: nuevas funcionalidades autorizadas.
- `fix/nombre`: correcciones específicas.
- `docs/nombre`: cambios de documentación.

## Commits
Mensajes breves y descriptivos, por ejemplo `docs: añadir documentación académica` o `fix: mejorar etiquetas de contacto`. Son ejemplos, no commits ya realizados.

## Publicación inicial
Crear un repositorio vacío en GitHub, preferiblemente privado hasta revisar derechos de los recursos. Desde la carpeta del proyecto que contiene index.html y los seis Markdown, ejecutar:

```bash
git init -b main
git add .
git commit -m "chore: entrega académica versión 11.3"
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

Sustituir la URL por la del repositorio real. Si ya existe un repositorio local, revisar `git status` y `git remote -v` antes de ejecutar estos comandos. No sobrescribir historial existente.

Opcionalmente, después de verificar la entrega, crear una etiqueta `git tag v11.3` y subirla con `git push origin v11.3`. No publicar credenciales ni recursos sin permisos. La subida aún no está confirmada.

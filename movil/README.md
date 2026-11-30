# Heavy Hands para Android

La app de Android es la misma app web (`www/`) dentro de Capacitor, con voz nativa del móvil y pantalla siempre encendida durante el entreno.

- `www/` se genera con `desarrollo/build.py`. No se edita a mano.
- `recursos.py` genera los iconos y la pantalla de carga desde `marca/`.
- GitHub compila la app sola en cada cambio (pestaña **Actions** → **Android**):
  - **heavy-hands-apk-prueba**: APK para instalar directamente en el móvil.
  - **heavy-hands-google-play**: el `.aab` firmado para subir a Google Play (necesita los secretos de la clave).

Identificador de la app: `com.heavyhands.app` (no se puede cambiar una vez publicada).

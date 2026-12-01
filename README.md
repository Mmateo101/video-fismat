# ¿Sismo o ruido?

**Análisis espectral de Fourier para alertas de señales sísmicas inclusivas**

Mateo Rodolfo Flores Torres · Víctor Manuel Sánchez Chávez · Sofía Martínez Alanis
Análisis de Métodos Matemáticos para la Física · Dr. Luis Miguel Méndez Díaz · Tecnológico de Monterrey · Expo Ingenierías 2026

## Video

[![Ver el video (4 min)](expo/extra/sismo_o_ruido.gif)](https://sismo-o-ruido.vercel.app/media/sismo_o_ruido.mp4)

<video src="https://sismo-o-ruido.vercel.app/media/sismo_o_ruido.mp4" poster="web/public/media/poster.jpg" controls width="100%"></video>

▶ [Ver el video completo](https://sismo-o-ruido.vercel.app/media/sismo_o_ruido.mp4) · [archivo en el repo](web/public/media/sismo_o_ruido.mp4)

## Enlaces

| | |
|---|---|
| Prototipo web | https://sismo-o-ruido.vercel.app |
| Presentación (Espacio para avanzar) | https://sismo-o-ruido.vercel.app/presentacion/ |
| Proyecto en Expo Ingenierías | https://expoing.vercel.app/proyectos/ver-proyecto/cmvpzouqz00onpjw40walvzpv |
| Reporte Expo (PDF) | [reporte/Fismat_SismoORuido.pdf](reporte/Fismat_SismoORuido.pdf) |
| Reporte de clase (PDF) | [reporte/Fismat_Reporte_Clase.pdf](reporte/Fismat_Reporte_Clase.pdf) |
| Póster A0 | [poster/Poster_SismoORuido.pdf](poster/Poster_SismoORuido.pdf) |
| Tríptico | [triptico/Triptico_SismoORuido.pdf](triptico/Triptico_SismoORuido.pdf) |

## Qué hicimos

1. **Experimento controlado.** Dos registros del USGS (21 y 16 datos, Δt = 0.4 s).
   - Una serie de Fourier muestra que un solo armónico de 4.2 s explica el 94.8 % de la señal.
   - Una regresión trigonométrica da la amplitud del sismo: 5.9 veces la del ruido, unas 35 veces la energía.
   - El hallazgo es que 4 s también es el periodo de los microsismos del mar. La frecuencia sola no basta.
2. **Expansión a datos reales.** Son 20 sismos de México (M ≥ 6.8, 1993–2026) vistos desde la estación G.UNM en Ciudad Universitaria.
   - Usamos la transformada de Fourier por ventanas.
   - La huella del ruido se aprende antes de la onda P y se resta en cada frecuencia.
   - La señal queda +10.5 dB (11 veces) más clara en promedio, y mejoran los 20 de 20 sismos.

## Estructura

| Carpeta | Contenido |
|---|---|
| `analisis/` | `sismos_fourier.py`: descarga, STFT, sustracción espectral, validación y figuras |
| `web/public/` | Prototipo web (se despliega solo en Vercel con cada push) |
| `video/` | Video en HTML + GSAP (`index.html`) y presentación (`presentacion.html`) |
| `guion/` | Guion del video por persona y guion de la presentación |
| `reporte/` | Reportes en LaTeX |
| `poster/`, `triptico/`, `expo/` | Material para Expo Ingenierías |

Más detalle en [HANDOFF.md](HANDOFF.md).

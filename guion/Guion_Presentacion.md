# Guion de la presentación · ¿Sismo o ruido?

**Duración:** 10 minutos · **51 pausas** · Se avanza con **Espacio**.

## Cómo usarla

- **Abrir:** https://sismo-o-ruido.vercel.app/presentacion/
  - Sin internet, abre `video/presentacion.html` desde un servidor local. Ver el final de este archivo.
- **Antes de empezar:**
  - Espera unos 10 segundos a que cargue.
  - Presiona **F** para pantalla completa.
  - La portada se arma sola.
- **Teclas:**
  - **Espacio**, **→** o el clicker: anima hasta la siguiente pausa.
  - Si presionas otra vez mientras anima, termina de golpe.
  - **←**: regresa a la pausa anterior.
  - **Shift + →**: salta sin animar.
  - **G**: muestra el número de pausa, por ejemplo "23 / 51 · Metodología".
  - **Inicio**: regresa a la portada.
- **Regla de oro:** habla con la imagen quieta.
  - Primero presiona Espacio, deja que la animación termine y luego explica.
  - Cada pausa tiene su número. Con **G** lo ves en la esquina para seguir este guion.
- **Ritmo:** hay una meta de tiempo por bloque.
  - Si vas tarde, recorta los "Si te sobra tiempo".

| Bloque | Pausas | Tiempo | Acumulado |
|---|---|---|---|
| Portada | 1 | 0:20 | 0:20 |
| Historia del sismo | 2–8 | 1:05 | 1:25 |
| Equipo | 9–10 | 0:25 | 1:50 |
| El problema | 11–14 | 0:50 | 2:40 |
| La idea | 15–17 | 0:50 | 3:30 |
| Alcance | 18–20 | 0:45 | 4:15 |
| Metodología | 21–27 | 1:45 | 6:00 |
| Resultados | 28–33 | 1:30 | 7:30 |
| Demo | 34–39 | 0:50 | 8:20 |
| Conclusiones | 40–43 | 0:40 | 9:00 |
| Lo que construimos | 44–46 | 0:35 | 9:35 |
| Enlaces | 47–49 | 0:20 | 9:55 |
| Gracias | 50–51 | 0:05 | 10:00 |

---

## Pausa 1 · Portada (0:20)

**En pantalla:**
- Fondo azul noche y el mandala de anillos de colores.
- Una onda azul quieta se vuelve sismo rojo.
- El título "¿Sismo o ruido?" y los chips con los tres nombres.

**Qué decir:**
- Buenos días. Somos Mateo, Víctor y Sofía.
- Nuestro proyecto se llama "Análisis espectral de Fourier para alertas de señales sísmicas inclusivas".
- La pregunta es simple. Cuando una estación tiembla, ¿es un sismo o es ruido?
- En diez minutos les vamos a contar cómo lo respondimos con matemáticas.

**Conceptos:**
- **Análisis espectral:** estudiar una señal por sus frecuencias, no por el tiempo.
- **Inclusivas:** que la alerta llegue igual de bien a comunidades con pocos sensores.

---

## Historia del sismo (pausas 2–8 · 1:05)

### Pausa 2 · Dos placas que se empujan
**En pantalla:**
- Corte de la Tierra bajo la costa.
- La placa azul se mete debajo de la continental, con flechas.
- La zona de contacto se calienta.

**Qué decir:**
- Bajo la costa de Guerrero, la placa de Cocos se mete debajo de la placa Norteamericana.
- Lo hace unos centímetros por año, desde hace millones de años.
- La roca se deforma y acumula energía, como un resorte.

**Conceptos:**
- **Subducción:** una placa se hunde bajo otra. Es la causa de casi todos los grandes sismos de México.

### Pausa 3 · La roca se rompe
**En pantalla:** un destello en la falla. Es el hipocentro.

**Qué decir:**
- Hasta que la roca se rompe.
- Toda la energía acumulada se libera en segundos.
- El punto donde empieza la ruptura es el hipocentro. Sobre él, en la superficie, está el epicentro.

### Pausa 4 · La onda P
**En pantalla:**
- Anillos punteados salen del hipocentro.
- Un recuadro dice "onda P · compresión ≈ 6 km/s". Los puntos se aprietan y se separan.

**Qué decir:**
- La energía viaja en ondas.
- La primera es la onda P, de primaria. Empuja y jala el suelo en la misma dirección en que viaja, como un resorte.
- Es la más rápida, unos 6 km/s, pero es débil.

**Conceptos:**
- **Onda P:** onda de compresión. Viaja en sólidos y líquidos.
- **Matemáticamente:** sale del potencial escalar de Helmholtz, $\mathbf{u}_P = \nabla\phi$. No tiene rotacional.

### Pausa 5 · La onda S y el mapa
**En pantalla:**
- El corte se convierte en el mapa de México, con un reloj "t = … s".
- Las primeras estaciones (triángulos) aparecen.

**Qué decir:**
- Después llega la onda S, de secundaria. Mueve el suelo de lado, perpendicular a su avance.
- Es más lenta, unos 3.5 km/s, pero más fuerte. Es la que tira casas.
- La diferencia de tiempo entre P y S es la ventana de la alerta.

**Conceptos:**
- **Onda S:** onda de corte. No viaja en líquidos.
- **Matemáticamente:** sale del potencial vectorial, $\mathbf{u}_S = \nabla\times\boldsymbol{\psi}$. No tiene divergencia.
- **Teorema de Helmholtz:** todo campo de desplazamiento es $\mathbf{u} = \nabla\phi + \nabla\times\boldsymbol{\psi}$.

### Pausa 6 · Las estaciones escuchan
**En pantalla:**
- Los anillos de la onda cruzan el país.
- Cada estación se enciende y dibuja un mini sismograma.

**Qué decir:**
- Las estaciones sismológicas escuchan el sismo en segundos.
- Las que están cerca lo detectan primero. Esa ventaja es la que usa una alerta como el SASMEX.

### Pausa 7 · El suelo nunca está quieto
**En pantalla:**
- Un sismograma con eje de tiempo, la marca P, la marca S y la flecha "tS − tP".
- Arriba hay íconos de mar, viento y edificios.

**Qué decir:**
- Este es un sismograma. Antes de la P el registro no está plano.
- El mar, el viento y la ciudad también mueven el suelo todo el tiempo. Eso es el ruido sísmico.
- La distancia entre P y S dice qué tan lejos fue el sismo.

**Conceptos:**
- **tS − tP:** a mayor distancia, mayor diferencia. La distancia es d ≈ (tS − tP) · vP·vS/(vP − vS).

### Pausa 8 · ¿Cómo separar el sismo del ruido?
**En pantalla:** "¿Sismo o ruido?" sobre el sismograma, con el ruido en azul y el sismo en rojo.

**Qué decir:**
- Entonces la pregunta del proyecto es esta. ¿Cómo separar lo azul de lo rojo?
- Una alerta que no lo hace bien se equivoca o llega tarde.

---

## Equipo (pausas 9–10 · 0:25)

### Pausa 9 · Quiénes somos
**En pantalla:**
- Los tres cameos saludando y "Proyecto · Análisis espectral de Fourier…".
- Chips con la materia, el profesor y "Profesional · Tecnológico de Monterrey".

**Qué decir:**
- Somos estudiantes de profesional del Tec de Monterrey.
- Hicimos este proyecto en Análisis de Métodos Matemáticos para la Física, con el Dr. Luis Miguel Méndez Díaz.

### Pausa 10 · Logo
**En pantalla:** "Sismo o ruido" y una línea que late.

**Qué decir:** Desarrollamos un análisis de Fourier para separar los sismos del ruido. Le pusimos "Sismo o ruido".

---

## El problema (pausas 11–14 · 0:50)

### Pausa 11 · Falsa alarma
**En pantalla:** cameo de Víctor, un registro con un pico de ruido, una campana y el chip "falsa alarma".

**Qué decir:**
- Las alertas deciden en segundos.
- Si confunden un pico de ruido con un sismo, suenan sin razón.
- Cada falsa alarma hace que la gente confíe menos en la siguiente.

### Pausa 12 · Aviso tarde
**En pantalla:**
- El registro con la zona rosa, donde la onda P queda tapada.
- "SNR < 0 dB" y el chip "aviso tarde".

**Qué decir:**
- El error contrario. Si el ruido es más fuerte que la onda P, la estación no la ve.
- El aviso sale tarde. Cerca del epicentro, eso ya es la diferencia entre salir o no.

**Conceptos:**
- **SNR (relación señal a ruido):** $\mathrm{SNR} = 10\log_{10}(P_\text{señal}/P_\text{ruido})$ en decibeles.
- **SNR < 0 dB:** el ruido tiene más potencia que el sismo.

### Pausa 13 · Comunidades con pocos sensores
**En pantalla:**
- Mapa oscuro de México.
- Las estaciones (puntos amarillos) se concentran en el centro. Las casitas de la costa tienen pocas cerca.

**Qué decir:**
- Esto afecta más a las comunidades con pocos sensores y poco tiempo para salir.
- Una estación rural con mucho ruido es justo donde más importa limpiar la señal.

### Pausa 14 · Cada segundo cuenta
**En pantalla:** un cronómetro.

**Qué decir:**
- Cada segundo cuenta.
- Un segundo alcanza para alejarse de una ventana. Diez alcanzan para salir de una casa.

---

## La idea (pausas 15–17 · 0:50)

### Pausa 15 · El prisma
**En pantalla:** cameo de Sofía. Un rayo blanco entra a un prisma y sale como arcoíris.

**Qué decir:**
- Nuestra idea fue usar Fourier.
- Funciona como un prisma. La luz blanca parece una sola cosa, pero está hecha de colores.
- Una señal parece una línea, pero está hecha de ondas simples.

### Pausa 16 · Fourier separa en frecuencias
**En pantalla:**
- La ecuación de la transformada discreta $X_k = \sum_i x_i\, e^{-i2\pi ki/N}$.
- Una señal entra al prisma y salen cuatro ondas de colores con barras de energía.

**Qué decir:**
- Fourier separa cualquier señal en senos y cosenos, cada uno con su frecuencia.
- La barra de cada color dice cuánta energía tiene esa frecuencia. A eso le llamamos espectro.
- Si el sismo y el ruido tienen frecuencias distintas, podemos quitar las del ruido.

**Conceptos:**
- **Serie de Fourier:** $f(t) = a_0 + \sum_n [a_n\cos(n\omega_0 t) + b_n\sin(n\omega_0 t)]$.
- **Transformada discreta (DFT):** es la serie de Fourier de N datos. Funciona porque las raíces de la unidad son ortogonales.
- **Parseval:** la energía en el tiempo es igual a la energía sumada en frecuencias.

### Pausa 17 · Por qué es innovadora
**En pantalla:** tres íconos, "sin IA", "casi gratis" y "en tu navegador".

**Qué decir:**
- No usa inteligencia artificial. Cada paso se puede explicar con una ecuación.
- No necesita entrenar con miles de sismos.
- Cuesta casi nada de cómputo y corre en cualquier navegador.

**Si te preguntan "¿por qué no IA?":**
- Modelos como PhaseNet (Zhu 2019) son muy buenos, pero necesitan datos etiquetados y GPU.
- Además son cajas negras.
- Nuestro método es transparente y ligero. Puede servir de filtro previo para esos modelos.

---

## Alcance (pausas 18–20 · 0:45)

### Pausa 18 · Etapa 1, datos de prueba del USGS
**En pantalla:**
- "Expediente del USGS". Puntos rojos (sensor, 21 datos) y azules (ambiental, 16 datos), con la marca "0.4 s".
- La ecuación Δt = 0.4 s · N = 21 · f_max = 1/(2Δt) = 1.25 Hz.

**Qué decir:**
- Empezamos con un experimento controlado. Son dos registros cortos del USGS, con un dato cada 0.4 segundos.
- El sensor tiene 21 datos y registra un sismo. El ambiental tiene 16 y solo registra ruido.

**Conceptos:**
- **Frecuencia de Nyquist:** $f_\text{max} = 1/(2\Delta t) = 1.25$ Hz. No se puede ver nada más rápido que eso.
- **Ventana:** $T_0 = 21 \cdot 0.4 = 8.4$ s.

### Pausa 19 · Etapa 2, veinte sismos reales
**En pantalla:** una línea de tiempo de 1993 a 2026 con 20 globos. El tamaño es la magnitud.

**Qué decir:**
- Luego llevamos el método a datos reales.
- Son veinte sismos de México de magnitud 6.8 o más, de 1993 a 2026.
- Entre ellos están Puebla-Morelos 2017, Chiapas 2017 y Acapulco 2021.

### Pausa 20 · Una sola estación
**En pantalla:**
- Mapa con arcos desde cada epicentro hasta Ciudad Universitaria.
- Chips "✓ reconocer" y "predecir" tachado.
- Pie: "G.UNM · canal BHZ · 20 muestras/s".

**Qué decir:**
- Todos los sismos los vemos desde la misma estación, G.UNM en Ciudad Universitaria.
- Así comparamos todos con el mismo ruido de fondo.
- No buscamos predecir sismos. Nadie puede. Buscamos reconocerlos mejor.

**Conceptos:**
- **BHZ:** canal de banda ancha, componente vertical.
- **Datos:** catálogo USGS ComCat, descargados con ObsPy desde EarthScope.

---

## Metodología (pausas 21–27 · 1:45)

### Pausa 21 · Primero, la serie de Fourier
**En pantalla:** cameo de Mateo y los 21 puntos del sensor.

**Qué decir:** primero ajustamos una serie de Fourier a los datos del USGS.

### Pausa 22 · Un solo armónico
**En pantalla:**
- La serie $f(t) = a_0 + \Sigma[a_n\cos + b_n\sin]$.
- La onda ajustada pasa por los puntos.
- Barras de energía por armónico, donde solo la 2 es alta, con "94.8 %" y "un armónico · periodo de 4 s".

**Qué decir:**
- Calculamos los coeficientes $a_n$ y $b_n$ con las integrales de Fourier en forma discreta.
- Un solo armónico, el segundo, explica el 94.8 % de la variación.
- Su periodo es 8.4/2 = 4.2 s. Entre crestas medimos 4.0 s.
- Con ese periodo fijo hicimos una regresión trigonométrica por mínimos cuadrados para medir la amplitud.

**Conceptos:**
- **Coeficientes:** $a_n = \frac{2}{N}\sum x_i\cos(n\omega_0 t_i)$ y $b_n = \frac{2}{N}\sum x_i\sin(n\omega_0 t_i)$.
- **Amplitud:** $A_n = \sqrt{a_n^2 + b_n^2}$.
- **Porcentaje de energía:** por Parseval, $p_n = A_n^2 / \sum A_k^2$.
- **Regresión:** $x(t) = c + a\cos\omega t + b\sin\omega t$. Se resuelven las ecuaciones normales $(X^TX)\beta = X^Ty$.
- **R² del ajuste:** 94.6 % en el sensor y 98.3 % en el ambiental.

### Pausa 23 · Registros largos
**En pantalla:** un sismograma real largo con la marca "onda P".

**Qué decir:**
- Un sismo real dura minutos y cambia con el tiempo.
- Una sola serie para todo el registro no basta, porque mezcla el antes y el después.

### Pausa 24 · Transformada por ventanas
**En pantalla:**
- La ecuación $X(m,k) = \sum_i x_{i+mH}\, w_i\, e^{-i2\pi ki/L}$ con L = 25.6 s.
- Abajo, el espectrograma: tiempo contra frecuencia, con colores de energía.

**Qué decir:**
- Por eso usamos la transformada de Fourier por ventanas.
- Cortamos la señal en pedazos de 25.6 segundos y a cada uno le sacamos su espectro.
- El resultado es este mapa. Abajo está lo lento y arriba lo rápido. El color es la energía.
- Se ve clarito cuándo llega el sismo.

**Conceptos:**
- **STFT:** ventana de Hann de 512 muestras (25.6 s a 20 muestras/s), encimadas al 75 %.
- **Espectrograma:** $|X(m,k)|^2$.
- **Compromiso tiempo-frecuencia:** una ventana larga da buena frecuencia pero mal tiempo.

### Pausa 25 · Aprender la huella del ruido
**En pantalla:**
- Un recuadro "solo ruido" antes de la onda P y la ecuación $P_R(k) = \frac{1}{M}\sum |X(m,k)|^2$.
- A la derecha, la "huella del ruido" como histograma.

**Qué decir:**
- La clave es que antes de que llegue la onda P solo hay ruido.
- Ahí promediamos la energía del ruido en cada frecuencia. Esa es su huella.
- La ventana de ruido termina 40 segundos antes de la P, para no contaminarla con el sismo.

### Pausa 26 · Restar el ruido
**En pantalla:**
- La ecuación $G = \sqrt{\max(1 - \beta P_R/|X|^2,\ g_\text{min}^2)}$ con β = 2.
- La señal separada en sismo (rojo) y ruido (azul).

**Qué decir:**
- Después restamos esa huella en cada frecuencia y en cada instante.
- G es una ganancia entre 0 y 1. Donde domina el ruido, G baja. Donde domina el sismo, G se queda cerca de 1.
- Multiplicamos, invertimos la transformada y regresamos a una señal limpia.

**Conceptos:**
- **Sustracción espectral:** Boll (1979). La sobre-resta con β = 2 es de Berouti (1979).
- **g_min = 0.02:** es un piso. Evita el "ruido musical", que son pitidos que aparecen si se resta de más.
- **Relación con Wiener:** el filtro de Wiener óptimo es $G = \mathrm{SNR}/(1+\mathrm{SNR})$. La resta espectral es una versión simple.

### Pausa 27 · Lo probamos
**En pantalla:** chips "✓ sismos sintéticos" y "✓ ruido real".

**Qué decir:**
- Para saber si funciona, lo probamos de dos formas.
- Primero, con un sismo sintético al que le sumamos ruido conocido.
- Segundo, con ruido real de la estación, mezclado a distintos niveles.

**Conceptos:**
- **Sustitutos de Fourier:** Theiler (1992). Se baraja la fase y se conserva el espectro. Así se crea ruido nuevo con la misma huella.

---

## Resultados (pausas 28–33 · 1:30)

### Pausa 28 · ×6 en amplitud
**En pantalla:** la onda roja del sensor, la azul ambiental, "×6" y $A_x/A_r = 0.365/0.062 = 5.9$.

**Qué decir:**
- En la etapa 1, la onda del sensor es casi seis veces más alta que la del ruido.
- Las amplitudes son 0.365 y 0.062.

**Conceptos:** las incertidumbres son ±0.021 y ±0.002. Salen del error estándar de la regresión.

### Pausa 29 · 35 veces más energía y λ = 18 km
**En pantalla:** "λ = vT = (4500 m/s)(4.0 s) = 18 000 m" y una onda de 18 km sobre montañas.

**Qué decir:**
- La energía crece con el cuadrado de la amplitud. Entonces es unas 35 veces más energía.
- Con una velocidad de 4500 m/s y periodo de 4 s, la longitud de onda es de 18 kilómetros.

**Conceptos:**
- **Cociente de energía:** $R = (A_x/A_r)^2 = 35 \pm 5$.
- **Cuidado:** no es "el 97 % es sismo". Los dos registros son de estaciones y momentos distintos.
- **Energía por unidad de volumen:** $\bar e = \rho A^2/(2\omega^2)$ con ρ = 2700 kg/m³.
- **Unidades:** los datos son aceleración. Por eso se divide entre ω².

### Pausa 30 · El hallazgo: 4 s también es el mar
**En pantalla:** "sismo 4 s = 4 s mar", un barco sobre olas.

**Qué decir:**
- Aquí está el hallazgo de la etapa 1. El ruido ambiental también tiene periodo de 4 segundos.
- Cuatro segundos es justo el ritmo de los microsismos del mar.
- Conclusión: la frecuencia sola no basta. Hace falta ver también el tiempo. Por eso pasamos a la etapa 2.

**Conceptos:**
- **Microsismos:** olas que chocan entre sí en el océano y empujan el fondo marino (Longuet-Higgins, 1950).
- Tienen periodos de 3 a 10 s y salen en las curvas de ruido de Peterson (1993).

### Pausa 31 · Once veces más clara
**En pantalla:**
- Gráfica de mancuernas con los 20 sismos. Antes en azul, después en rojo.
- "11× más clara", $\mathrm{SNR} = 10\log_{10}(P_s/P_r)$ y "+10.5 dB".

**Qué decir:**
- En los veinte sismos reales, todos mejoraron.
- En promedio la relación señal a ruido subió 10.5 dB. Eso es once veces más clara.
- Cada línea es un sismo. El punto azul es antes y el rojo después.

**Conceptos:**
- **Promedio:** de 57.2 a 67.6 dB. En los primeros 10 s de la onda P, de 36.3 a 46.3 dB.
- **+10.5 dB:** $10^{10.5/10} \approx 11$ veces en potencia.

### Pausa 32 · Con ruido tan fuerte como el sismo
**En pantalla:** dos anillos, "71 % con ruido" y "86 % separado". Abajo, ρ = corr(ŝ, s) y "SNR de entrada = 0 dB".

**Qué decir:**
- La prueba más dura. Mezclamos el sismo con ruido real de la misma potencia.
- El parecido con la onda verdadera subió de 71 a 86 por ciento.

**Conceptos:**
- **Correlación:** con −5 dB pasó de 0.48 a 0.67.
- **Prueba sintética:** correlación 0.996 y SNR de 5.9 a 22.5 dB.

### Pausa 33 · Cómo es el ruido de la ciudad
**En pantalla:**
- El espectro del ruido de CU, de lento a rápido.
- Una banda del mar marcada "~6 s" y otra de ruido urbano arriba de 1 Hz con edificios.

**Qué decir:**
- Así es el ruido real de Ciudad Universitaria.
- En la ciudad domina el ruido rápido, arriba de 1 Hz. Son coches, máquinas y gente.
- El del mar llega en ondas de unos seis segundos.

**Conceptos:**
- **Pico del mar:** mediana de 6.4 s (de 3.0 a 9.6 s).
- **Peso:** esa banda tiene solo el 14 % de la energía del ruido. El resto es urbano.

---

## Demo (pausas 34–39 · 0:50)

> **Opción en vivo:** en la pausa 39 puedes dar clic en el QR o abrir sismo-o-ruido.vercel.app en otra pestaña y hacer la demo real. Si lo haces, cuenta 1:30 en vez de 0:50 y recorta los "Si te sobra tiempo".

### Pausa 34 · La página
**En pantalla:** la página web con el mapa de México y la lista de sismos.

**Qué decir:**
- Con todo esto construimos "Sismo o ruido", una página web abierta para cualquiera.
- Ves el mapa con los veinte sismos.

### Pausa 35 · Elegir un sismo
**En pantalla:** la ficha de Puebla-Morelos 2017, con magnitud 7.1, 115 km hasta CU y 48 km de profundidad.

**Qué decir:** eliges un sismo. Por ejemplo, el de Puebla-Morelos del 19 de septiembre de 2017.

### Pausa 36 · Separar
**En pantalla:** el botón "Separar". La señal se divide en sismo (rojo) y ruido (azul), con el ruido amplificado mil veces.

**Qué decir:**
- Con un botón la señal se separa en sismo y ruido.
- Corre exactamente el mismo método del reporte.

### Pausa 37 · Frecuencias y antes/después
**En pantalla:**
- El espectro con las bandas "olas del mar" y "ciudad", y el espectrograma antes y después.
- Tarjetas de este sismo: 58 veces más clara, 956 mil veces más energía, 5.6 s por ola del mar.

**Qué decir:**
- Ves sus frecuencias y cómo cambia el espectrograma antes y después del filtro.
- Para este sismo, la señal quedó 58 veces más clara.

### Pausa 38 · Escucharlo
**En pantalla:** el cursor sobre el botón para reproducir el sismo.

**Qué decir:**
- Hasta puedes escuchar el sismo, acelerado 400 veces.
- Así entra en el rango que oye el oído humano.

### Pausa 39 · Está en línea
**En pantalla:** la página y el QR de sismo-o-ruido.vercel.app.

**Qué decir:** es gratis, no pide registro, funciona en el celular y ya está en línea.

---

## Conclusiones (pausas 40–43 · 0:40)

### Pausa 40 · Frecuencias distintas
**En pantalla:** cameos de Víctor y Sofía, con el chip "frecuencias distintas ✓".

**Qué decir:** Fourier sí separa el sismo del ruido cuando sus frecuencias son distintas.

### Pausa 41 · Misma frecuencia
**En pantalla:** tres cameos y el chip "misma frecuencia → ver el tiempo".

**Qué decir:**
- Cuando comparten frecuencia, como con el mar, también hay que ver el tiempo.
- Por eso la transformada por ventanas, más lo que pasa antes de la onda P, fue la clave.

### Pausa 42 · Barata y abierta
**En pantalla:** chip "barata y abierta".

**Qué decir:** es una herramienta barata, abierta y explicable. Puede acercar las alertas a donde hay menos sensores.

### Pausa 43 · Una alerta solo sirve si llega a todos
**En pantalla:** "Sismo o ruido", los tres saludando y el pie con la URL.

**Qué decir:** porque una alerta solo sirve si llega a todos. Eso conecta con los ODS 11, 9 y 10.

**Limitaciones (dilas si te preguntan):**
- Usamos una sola estación.
- El método supone que el ruido de antes de la P se parece al de después.
- Todavía no corre en tiempo real.
- La separación P/S de Helmholtz es teórica. No la hicimos con los datos.

---

## Lo que construimos (pausas 44–46 · 0:35)

### Pausa 44 · Análisis y web
**En pantalla:** tarjetas 1 "Análisis en Python" y 2 "Página web".

**Qué decir:**
- Esto es todo lo que construimos.
- Un script de Python que baja los datos, limpia, separa, valida y hace las gráficas.
- Y la página web que acaban de ver.

### Pausa 45 · Video y reportes
**En pantalla:** tarjetas 3 "Video animado" y 4 "Dos reportes".

**Qué decir:**
- Un video animado de 4 minutos con nuestras voces.
- Dos reportes. Uno de 18 páginas para la Expo, como artículo de investigación. Otro de 23 páginas para la clase, con todo el desarrollo matemático.

### Pausa 46 · Póster y tríptico
**En pantalla:** tarjetas 5 "Póster científico" y 6 "Tríptico".

**Qué decir:** un póster científico en A0 y este tríptico de dos caras, para que cualquiera entienda el proyecto en un minuto.

---

## Enlaces (pausas 47–49 · 0:20)

### Pausa 47 · Prototipo
**En pantalla:** tarjeta "Prototipo web" con QR y botón "Abrir".

**Qué decir:** si quieren probarlo, escaneen este código. Los lleva a la página.

### Pausa 48 · Expo Ingenierías
**En pantalla:** tarjeta "Expo Ingenierías" con QR.

**Qué decir:** aquí está nuestro proyecto en la página de Expo Ingenierías.

### Pausa 49 · GitHub
**En pantalla:** tarjeta "Código en GitHub" con QR.

**Qué decir:** y aquí está todo el código. El análisis, la web, el video y los reportes son abiertos.

> Los tres botones "Abrir" se pueden presionar con el mouse. Se abren en otra pestaña.

---

## Gracias (pausas 50–51)

### Pausa 50 · Gracias
**En pantalla:** mandala, "Gracias" y "que cada alerta llegue a tiempo".

**Qué decir:** muchas gracias. ¿Tienen alguna pregunta?

### Pausa 51 · Fin
- Presiona Espacio solo al terminar las preguntas. El mandala se recoge en un punto.

---

## Preguntas probables y cómo responderlas

- **¿Por qué series de Fourier y no la transformada?**
  - En la etapa 1 hay 21 datos de una señal casi periódica. Ahí la serie basta y se interpreta directo.
  - En la etapa 2 los registros duran minutos y cambian con el tiempo. Ahí usamos la transformada discreta por ventanas, que es la serie aplicada a cada pedazo.
- **¿Cómo afecta el ruido al espectro?**
  - Suma energía en todas las frecuencias. Si es ruido blanco, levanta el piso de forma pareja.
  - Si es ruido del mar, crea un pico entre 3 y 10 s.
  - Si su potencia se parece a la del sismo, tapa la onda P.
- **¿Qué es un decibel?**
  - Es una escala logarítmica. +10 dB es 10 veces más potencia. +20 dB es 100 veces.
- **¿Por qué la energía va con A²?**
  - La energía de una onda es proporcional al cuadrado de su amplitud, tanto la cinética como la elástica.
- **¿El método predice sismos?**
  - No. Reconoce mejor un sismo que ya está pasando, para que la alerta sea más confiable.
- **¿Funciona en tiempo real?**
  - Todavía no. Lo probamos con registros completos.
  - El paso siguiente es actualizar la huella del ruido de forma continua y procesar ventana por ventana.
- **¿Por qué una sola estación?**
  - Para comparar los 20 sismos con el mismo ruido de fondo. Probar más estaciones es una recomendación.
- **¿Qué es β?**
  - Cuánto se sobre-resta el ruido. Con β = 2 se quita más ruido, a cambio de perder un poco de sismo débil.
- **¿Por qué 25.6 s de ventana?**
  - Para ver hasta periodos de unos 10 s, que es donde está el mar.
  - Una ventana más corta no separa esas frecuencias lentas.
- **¿Qué relación tiene con funciones armónicas y teoría del potencial?**
  - Los potenciales φ y ψ de Helmholtz cumplen ecuaciones de onda.
  - Fuera de las fuentes, en estado estacionario, cumplen Laplace. Sus soluciones son armónicas.

## Números clave (para no fallar)

| Dato | Valor |
|---|---|
| Δt, datos sensor / ambiental | 0.4 s · 21 / 16 |
| Ventana T₀, Nyquist | 8.4 s · 1.25 Hz |
| Armónico dominante | n = 2 · 4.2 s · 94.8 % |
| Periodo entre crestas | 4.0 s (ω = 1.571 rad/s) |
| Amplitudes | 0.365 ± 0.021 y 0.062 ± 0.002 |
| Cociente de amplitud y energía | 5.9 · R = 35 ± 5 |
| Longitud de onda | λ = 4500 · 4.0 = 18 km |
| Sismos reales | 20 · M ≥ 6.8 · 1993–2026 · G.UNM BHZ 20 muestras/s |
| Ventana STFT | Hann 512 (25.6 s) · 75 % |
| Ganancia | β = 2 · g_min = 0.02 |
| SNR promedio | 57.2 → 67.6 dB (+10.5 dB, ×11) |
| Primeros 10 s de P | 36.3 → 46.3 dB |
| Robustez 0 dB / −5 dB | 0.71 → 0.86 / 0.48 → 0.67 |
| Prueba sintética | ρ = 0.996 · 5.9 → 22.5 dB |
| Pico del mar en CU | 6.4 s (3.0–9.6) · 14 % de la energía |

## Abrirla sin internet

```powershell
cd video-fismat
python -m http.server 5602 --bind 127.0.0.1
```

- Luego abre `http://127.0.0.1:5602/video/presentacion.html`.
- Sin internet, los botones de los QR no abren nada. Los códigos sí se pueden escanear con el celular.

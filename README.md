# 🧪 FermentIA — Laboratorio de Métodos Numéricos y Cinética de Fermentación

**FermentIA** es una aplicación web interactiva diseñada para modelar, simular y analizar procesos de fermentación (cerveza, vino, hidromiel, kombucha y panadería/masa madre) bajo distintas condiciones térmicas y barométricas, con especial énfasis en el impacto de la **altitud geográfica** (como regiones andinas a más de 3,600 m s. n. m.).

A nivel computacional, funciona como un **laboratorio numérico en tiempo real** que resuelve sistemas de Ecuaciones Diferenciales Ordinarias (EDOs) acopladas, compara métodos de integración, construye polinomios interpoladores y ejecuta algoritmos de búsqueda de raíces paso a paso.

## 📋 Tabla de Contenidos

1. [Características Principales](#-características-principales)

2. [Arquitectura y Estructura del Proyecto](#-arquitectura-y-estructura-del-proyecto)

3. [Fundamento Físico-Biológico y Métodos Numéricos](#-fundamento-físico-biológico-y-métodos-numéricos)

4. [Guía de Uso](#-guía-de-uso)

5. [Tecnologías y Librerías Utilizadas](#-tecnologías-y-librerías-utilizadas)

6. [Ejecución Local](#-ejecución-local)

## ✨ Características Principales

* **Simulador Cinético en Tiempo Real:** Modifica parámetros críticos (temperatura, altitud, gravedad inicial `OG`, atenuación objetivo, tasa de inóculo y nutrientes) con actualización instantánea de KPIs y curvas de evolución.

* **Laboratorio Interactivo de Métodos Numéricos:**

  * Comparación visual directa entre **Runge-Kutta de 4.º Orden (RK4)** y el **Método de Euler (1.er orden)** al variar el paso temporal $\Delta t$.

  * Construcción dinámica de tablas de **Diferencias Divididas de Newton** alrededor del punto de cruce de densidad.

  * Comparativa de convergencia logarítmica e iteraciones paso a paso entre **Newton-Raphson**, **Secante** y **Bisección**.

  * **Solucionador Inverso ISA:** Calcula la altitud equivalente a partir de una presión barométrica en kPa mediante Newton-Raphson.

* **Geolocalización y Clima en Vivo:** Mapa topográfico interactivo (Leaflet + Esri) integrado con la API de **Open-Meteo** para obtener elevación y temperatura ambiental real de cualquier coordenada o ciudad del mundo.

* **Catálogo Biológico y Recetario:** Base de datos de 7 cepas/cultivos (Ale, Lager, Vino/Hidromiel, SCOBY, Levadura instantánea y Masa Madre) con parámetros cinéticos calibrados ($E_a$, $\mu_{\text{ref}}$, $K_s$, $X_{\max}$, $Y_{X/S}$, $m_s$) y 7 recetas preconfiguradas.

* **Módulo Especial de Panadería:** Cálculo de tiempos de activación, fermentación en bloque y segunda fermentación ajustados mediante coeficiente térmico $Q_{10}$ y presión atmosférica.

## 📁 Arquitectura y Estructura del Proyecto

El proyecto sigue una arquitectura limpia y autocontenida (*zero-build*), sin necesidad de compiladores ni empaquetadores:

```
├── index.html   # Estructura semántica, pestañas de navegación, paneles de control y contenedores de gráficos
├── styles.css   # Estilos personalizados, estética de laboratorio oscuro (cyber-grid, glassmorphism) y scrollbars
└── script.js    # Catálogos de dominio, motor matemático/numérico, renderizado Chart.js/KaTeX y conexión Open-Meteo

```

## 🧮 Fundamento Físico-Biológico y Métodos Numéricos

### 1. Modelo Atmósfera Estándar Internacional (ISA)

Para evaluar el efecto de la altitud $h$ (en metros) sobre la presión atmosférica $P(h)$ en la troposfera:

$$
P(h) = P_0 \left(1 - \frac{L \cdot h}{T_0}\right)^{\frac{g \cdot M}{R \cdot L}}
$$

Donde $P_0 = 101\,325\text{ Pa}$, $T_0 = 288.15\text{ K}$, $L = 0.0065\text{ K/m}$, $g = 9.80665\text{ m/s}^2$, $M = 0.0289644\text{ kg/mol}$ y $R = 8.3144626\text{ J/(mol}\cdot\text{K)}$. La presión resultante modula un factor barométrico que afecta la tasa de crecimiento y el escape de $\text{CO}_2$.

### 2. Cinética Térmica de Arrhenius

La temperatura del mosto ($T_{\text{mosto}} = T_{\text{amb}} + 1.8\,^\circ\text{C}$, considerando calor metabólico exotérmico) ajusta la velocidad específica de crecimiento respecto a la temperatura de referencia de cada cepa:

$$
f_{\text{Arrh}}(T) = \exp\left[-\frac{E_a}{R}\left(\frac{1}{T_{\text{mosto}}} - \frac{1}{T_{\text{ref}}}\right)\right]
$$

### 3. Sistema de Ecuaciones Diferenciales Ordinarias (EDOs) Acopladas

El estado del biorreactor se modela mediante tres variables acopladas: biomasa celular $X(t)$ $[\text{g/L}]$, concentración de sustrato fermentable $S(t)$ $[\text{g/L}]$ y actividad fisiológica/adaptación celular $A(t) \in [0, 1]$:

$$
\begin{aligned} \frac{dA}{dt} &= k_{\text{lag}}(1 - A) \\ \mu(S, X, A) &= \mu_{\text{eff}} \cdot A \cdot \left(\frac{S}{K_s + S}\right) \left(1 - \frac{X}{X_{\max}}\right) \\ \frac{dX}{dt} &= \mu X - k_d X \\ \frac{dS}{dt} &= -\left(\frac{\mu}{Y_{X/S}} + m_s \cdot A \cdot \frac{S}{K_s + S}\right) X \end{aligned}
$$

* **Cinética de Monod:** $\frac{S}{K_s + S}$ modela la saturación por disponibilidad de azúcares.

* **Crecimiento Logístico:** $\left(1 - \frac{X}{X_{\max}}\right)$ limita la población máxima en el medio.

* **Mantenimiento Celular (Pirt):** El término $m_s$ representa el consumo basal de sustrato sin generación de nueva biomasa.

### 4. Integración Numérica: RK4 vs. Euler

* **Runge-Kutta de 4.º Orden (RK4):** Método principal del simulador con error de truncamiento local $O(\Delta t^5)$ y global $O(\Delta t^4)$, garantizando estabilidad incluso con pasos $\Delta t$ amplios.

* **Método de Euler Explícito:** Implementado en paralelo ($O(\Delta t^2)$ local) con fines pedagógicos para visualizar la acumulación de error numérico al incrementar el control deslizante $\Delta t$.

### 5. Interpolación de Newton y Búsqueda de Raíces ($t^*$)

Para determinar el instante exacto $t^*$ en el que la gravedad específica alcanza el valor objetivo $S_{\text{target}}$:

1. Se seleccionan hasta 5 nodos discretos de la trayectoria RK4 alrededor del cruce y se construye el **Polinomio Interpolador de Newton mediante Diferencias Divididas** $P_n(t)$.

2. Se define la función residuo $f(t) = P_n(t) - S_{\text{target}}$ y se resuelve $f(t^*) = 0$ simultáneamente mediante tres algoritmos:

   * **Newton-Raphson** (convergencia cuadrática, $p \approx 2$, con derivada numérica centrada).

   * **Método de la Secante** (convergencia superlineal, $p \approx 1.618$).

   * **Método de Bisección** (convergencia lineal garantizada, $p = 1$).

## 🚀 Guía de Uso

1. **Pestaña `Simulador`:**

   * Selecciona una **Receta rápida** (ej. *American Pale Ale (Altura)* o *Hogaza de Masa Madre*) o personaliza una cepa y sus variables mediante los controles deslizantes.

   * Observa los indicadores superiores (**Latencia**, **Fermentación Activa**, **Tiempo Total** $t^*$ y **FG / Alcohol Estimado**) y analiza las curvas de densidad $S(t)$, biomasa $X(t)$ y sensibilidad térmica/altitudinal.

   * Ajusta el deslizador **Paso numérico** $\Delta t$ para comprobar la divergencia del método de Euler frente a RK4.

2. **Pestaña `Métodos Numéricos`:**

   * Revisa las ecuaciones renderizadas en LaTeX, la tabla de diferencias divididas de Newton y el gráfico semilogarítmico de error $\vert{}f(t_k)\vert{}$ para comparar la velocidad de convergencia de los tres métodos de raíces.

   * Utiliza el **Solucionador Inverso ISA** en la parte inferior ingresando cualquier presión barométrica (ej. `64.6 kPa` para La Paz) para obtener la altitud iteración por iteración.

3. **Pestaña `Mapa & Clima`:**

   * Busca una ciudad por nombre, selecciona una de las 6 ciudades preajustadas o haz clic directamente sobre cualquier punto del mapa topográfico.

   * Presiona **Aplicar al Simulador** para transferir automáticamente la altitud y temperatura reales al modelo cinético.

4. **Pestaña `Cepas & Recetas`:**

   * Filtra las cepas por categoría (*Cerveza*, *Vino e Hidromiel*, *Kombucha*, *Panadería*), inspecciona sus constantes bioquímicas y cárgalas en el simulador con un clic.

## 🛠️ Tecnologías y Librerías Utilizadas

* **Frontend:** HTML5, CSS3, JavaScript (ES6+ Vanilla).

* **Estilos e Iconografía:** [Tailwind CSS](https://tailwindcss.com/) (v3.4 CDN) y [Lucide Icons](https://lucide.dev/).

* **Visualización de Datos:** [Chart.js](https://www.chartjs.org/) (v4.4) para curvas cinéticas, ejes duales, gráficos de barras de sensibilidad y escalas logarítmicas.

* **Renderizado Matemático:** [KaTeX](https://katex.org/) (v0.16) para tipografía matemática LaTeX de alto rendimiento.

* **Cartografía y Datos Meteorológicos:** [Leaflet.js](https://leafletjs.com/) + tiles topográficos de Esri + API gratuita de [Open-Meteo](https://open-meteo.com/) (Geocoding y Forecast/Elevation).

## 💻 Ejecución Local

Al no requerir dependencias de compilación (`npm` o `node_modules`), puedes ejecutar el proyecto de dos formas:

1. **Apertura directa:** Clona el repositorio y abre `index.html` directamente en cualquier navegador moderno (Chrome, Firefox, Edge, Safari).

2. **Servidor local (recomendado):**

   ```
   git clone https://github.com/tu-usuario/fermentia.git
   cd fermentia
   python -m http.server 8000
   
   ```

   Luego accede a `http://localhost:8000` en tu navegador.

3. Enlace directo a la AppWeb: https://alexander-426.github.io/FermentacionMetodos-Numericos/ 
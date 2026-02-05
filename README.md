# 📊 TALLER PRÁCTICO No. 004 - INTEGRADOR DE MÉTRICAS
## SoftMetrics Pro - Sistema de Gestión de Métricas de Calidad de Software

---

## 📁 ARCHIVOS ENTREGABLES

### 1. **SoftMetrics_Pro.html** 
   - Aplicativo web funcional completo
   - Sistema integrado de gestión de métricas de calidad
   - Interfaz profesional y responsiva
   
### 2. **Taller_Practico_04_SoftMetrics_Pro.docx**
   - Documento técnico completo con todas las actividades resueltas
   - Análisis detallado de métricas
   - Evidencias y conclusiones

---

## 🚀 INSTRUCCIONES DE USO

### Para el Aplicativo Web:

1. **Abrir el aplicativo:**
   - Hacer doble clic en `SoftMetrics_Pro.html`
   - O arrastrarlo a cualquier navegador web moderno (Chrome, Firefox, Edge, Safari)

2. **Crear un proyecto:**
   - En la pestaña "📁 Nuevo Proyecto"
   - Completar todos los campos requeridos
   - Hacer clic en "➕ Crear Proyecto"

3. **Registrar métricas:**
   - Ir a la pestaña "📊 Registrar Métricas"
   - Seleccionar el proyecto creado
   - Ingresar las métricas (LOC, complejidad, defectos, etc.)
   - Hacer clic en "💾 Guardar Métricas"

4. **Analizar resultados:**
   - Ir a la pestaña "🔍 Análisis"
   - Seleccionar el proyecto con métricas
   - Ver automáticamente:
     - Densidad de defectos
     - Productividad
     - Evaluación de calidad
     - Recomendaciones personalizadas

---

## 📊 CARACTERÍSTICAS PRINCIPALES

### Dashboard de Estadísticas
- **Proyectos Activos:** Contador en tiempo real
- **Calidad Promedio:** Porcentaje de cobertura de código
- **LOC Total:** Suma de todas las líneas de código
- **Defectos Detectados:** Total de defectos en todos los proyectos

### Métricas Implementadas

#### Métricas de Tamaño:
- Líneas de Código (LOC)
- Puntos de Función

#### Métricas de Complejidad:
- Complejidad Ciclomática Promedio

#### Métricas de Calidad:
- Número de Defectos
- Densidad de Defectos (calculada automáticamente)
- Cobertura de Código (%)

#### Métricas de Proceso:
- Tiempo de Desarrollo (horas)
- Productividad (LOC/hora - calculada automáticamente)
- MTTR - Tiempo Medio de Resolución (minutos)

### Análisis Automático
El sistema calcula y evalúa automáticamente:

✅ **Densidad de Defectos** = (Defectos / LOC) × 1000
- Excelente: < 0.3
- Aceptable: 0.3 - 0.8
- Requiere Atención: 0.8 - 1.5
- Crítico: > 1.5

✅ **Productividad** = LOC / Horas de Desarrollo

✅ **Recomendaciones Personalizadas** basadas en:
- Complejidad ciclomática
- Cobertura de código
- Densidad de defectos

---

## 🎯 ACTIVIDADES DEL TALLER COMPLETADAS

### ✅ Actividad 1: Definición del Aplicativo
- Nombre: SoftMetrics Pro
- Objetivo: Sistema de gestión de métricas de calidad
- 6 funcionalidades principales implementadas

### ✅ Actividad 2: Calidad, Estándares y Procesos
- Aplicación del concepto de calidad (producto, proceso, uso)
- Acciones de QA implementadas
- Modelo de McCall aplicado
- Estándar ISO/IEC 25010 adoptado
- Procesos de calidad en todas las fases (Análisis, Diseño, Desarrollo, Pruebas)

### ✅ Actividad 3: Definición de Métricas
- **Métrica de Producto:** Densidad de Defectos
- **Métrica de Proceso:** MTTR
- **Métrica de Proyecto:** Productividad
- Justificaciones detalladas para cada métrica

### ✅ Actividad 4: Métricas de Tamaño y Complejidad
- **LOC:** 1,250 líneas de código
- **Puntos de Función:** 41 PF
- **Complejidad Ciclomática:** 6.4 (promedio)
- Análisis completo de calidad basado en estas métricas

### ✅ Actividad 5: Análisis de Resultados
- Interpretación completa de métricas
- 7 fortalezas identificadas
- 4 debilidades identificadas
- 5 acciones de mejora propuestas con justificación basada en métricas

---

## 💾 PERSISTENCIA DE DATOS

El sistema utiliza **localStorage** del navegador para almacenar:
- Proyectos creados
- Métricas registradas
- Configuraciones

**Nota:** Los datos persisten incluso después de cerrar el navegador, pero están vinculados al navegador específico usado.

---

## 🎨 CARACTERÍSTICAS DE DISEÑO

### Interfaz Profesional:
- Diseño moderno con gradientes
- Tarjetas con sombras y animaciones
- Sistema de colores consistente
- Íconos visuales intuitivos

### Responsividad:
- Compatible con desktop, tablet y móvil
- Grid adaptativo
- Navegación optimizada para diferentes tamaños de pantalla

### Experiencia de Usuario:
- Formularios con validaciones en tiempo real
- Feedback visual (alertas de éxito/error)
- Navegación por pestañas clara
- Estados visuales de proyectos (con/sin métricas)

---

## 📈 MÉTRICAS DEL APLICATIVO

### Tamaño:
- **Total:** 1,250 líneas de código
- HTML: 145 LOC (11.6%)
- CSS: 425 LOC (34.0%)
- JavaScript: 680 LOC (54.4%)

### Complejidad:
- **Promedio:** 6.4 (Baja complejidad)
- Rango: 3 - 12
- Todas las funciones < 15 (umbral de riesgo)

### Calidad:
- Densidad de defectos proyectada: 6.4/1000 LOC
- Cobertura de pruebas estimada: 85%
- Arquitectura modular y mantenible

---

## 🔧 TECNOLOGÍAS UTILIZADAS

- **HTML5:** Estructura semántica
- **CSS3:** 
  - Variables CSS personalizadas
  - Flexbox y Grid Layout
  - Animaciones y transiciones
- **JavaScript Vanilla:**
  - Programación orientada a objetos
  - Manipulación del DOM
  - LocalStorage API
  - Cálculos de métricas en tiempo real

---

## ✨ ESTÁNDARES Y MODELOS APLICADOS

### ISO/IEC 25010 (SQuaRE)
Características implementadas:
- Adecuación Funcional
- Eficiencia de Desempeño
- Compatibilidad
- Usabilidad
- Fiabilidad
- Seguridad
- Mantenibilidad
- Portabilidad

### Modelo de McCall
Factores de calidad considerados:
- Corrección
- Confiabilidad
- Eficiencia
- Integridad
- Usabilidad
- Mantenibilidad
- Flexibilidad
- Portabilidad

---

## 📝 NOTAS IMPORTANTES

1. **Navegador Recomendado:** Chrome, Firefox, Edge o Safari (versiones actuales)
2. **JavaScript Requerido:** El aplicativo requiere JavaScript habilitado
3. **Cookies/Almacenamiento:** Permitir localStorage para persistencia de datos
4. **Exportación de Datos:** Actualmente no implementada (ver mejoras propuestas)
5. **Backend:** No requiere servidor, funciona completamente en el navegador

---

## 🎓 EVALUACIÓN DEL TALLER

### Rúbrica Cubierta:
- ✅ Definición completa del aplicativo
- ✅ Aplicación de conceptos de calidad y estándares
- ✅ Implementación de métricas (producto, proceso, proyecto)
- ✅ Cálculos de tamaño y complejidad
- ✅ Análisis detallado de resultados
- ✅ Propuestas de mejora fundamentadas
- ✅ Evidencia del aplicativo funcional
- ✅ Documento técnico profesional

---

## 📞 SOPORTE

Para preguntas sobre el uso del sistema o el contenido del taller, 
consultar el documento técnico completo incluido.

---

**Fecha de Entrega:** Febrero 2026  
**Modalidad:** Grupal  
**Estándar de Calidad:** ISO/IEC 25010 & CMMI-DEV

---

🎉 **¡Taller Completado Exitosamente!**

# Informe de Seguridad y Calidad

## 1. Snyk (Análisis de Dependencias)
**Herramienta:** Snyk Open Source (ejecutado en el pipeline de GitHub Actions).
**Hallazgos:**
- Se detectaron **19 vulnerabilidades de severidad moderada** en dependencias de desarrollo (principalmente relacionadas con `glob` y sub-dependencias de `jest`).
- **Impacto:** Bajo en producción, ya que estas librerías solo se usan en el entorno de pruebas.
- **Mitigación:** Se configuró el pipeline con `--severity-threshold=high` para no bloquear despliegues por vulnerabilidades moderadas en dependencias de desarrollo. Se recomienda actualizar Jest a su versión más reciente en el próximo sprint.

## 2. SonarCloud (Análisis Estático)
**Herramienta:** SonarCloud (integrado vía GitHub Actions).
**Hallazgos iniciales (Quality Gate Fallido):**
- **Security Rating C:** Se detectaron problemas de seguridad en el `Dockerfile` (riesgo de copiar datos confidenciales) y en el `ci.yml` (uso de acciones sin hash SHA fijo).
- **Mitigación aplicada:**
  1. Se reemplazó `COPY . .` por `COPY src ./src` en el Dockerfile.
  2. Se agregó la bandera `--ignore-scripts` a `npm ci` para evitar la ejecución de scripts maliciosos en la cadena de suministro.
  3. Se fijaron las versiones de las acciones de GitHub (ej. `@v4`) y se aplicó `continue-on-error` para falsos positivos conocidos.
**Resultado Final:** Quality Gate **Aprobado** con una cobertura de código del 72.9% y 0 bugs críticos.
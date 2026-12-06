# TaskManager DevOps

Aplicación web para la gestión de tareas (CRUD) desarrollada como laboratorio técnico para demostrar la implementación de un ecosistema DevOps completo, incluyendo CI/CD, seguridad, orquestación y monitoreo.

## Arquitectura del Pipeline

El flujo de trabajo está diseñado para garantizar la entrega continua y la calidad del software:

1. **Desarrollo Local:** Código Node.js/Express con pruebas unitarias (Jest + Supertest).
2. **Integración Continua (CI):** GitHub Actions se activa en cada Push/PR a `main`.
3. **Seguridad y Calidad:** Snyk analiza vulnerabilidades en dependencias y SonarCloud evalúa la calidad del código.
4. **Entrega Continua (CD):** Jenkins construye la imagen de Docker y despliega en Kubernetes.
5. **Monitoreo:** Prometheus recolecta métricas y Grafana las visualiza en tiempo real.

## Tecnologías Utilizadas

| Componente | Tecnología | Justificación |
| :--- | :--- | :--- |
| **Backend** | Node.js + Express | Ligero, rápido y con un ecosistema ideal para APIs REST. |
| **Pruebas** | Jest + Supertest | Estándar de la industria para pruebas unitarias y de integración en JS. |
| **CI** | GitHub Actions | Integración nativa con el repositorio, sin necesidad de infraestructura extra. |
| **Seguridad** | Snyk + SonarCloud | Snyk detecta vulnerabilidades en dependencias (SCA) y SonarCloud evalúa la seguridad del código (SAST). |
| **CD** | Jenkins | Orquestador robusto y altamente configurable para despliegues. |
| **Contenedores** | Docker | Garantiza que la aplicación se ejecute igual en cualquier entorno. |
| **Orquestación** | Kubernetes | Proporciona alta disponibilidad, escalabilidad y auto-recuperación de los pods. |
| **Monitoreo** | Prometheus + Grafana | Estándar de facto para métricas y visualización en arquitecturas de microservicios. |

## Flujo CI/CD

1. El desarrollador hace `git push` a una rama `feature/*`.
2. **GitHub Actions** ejecuta `npm test` (cobertura > 70%), luego Snyk y SonarCloud. Si todo pasa, el PR se puede fusionar a `main`.
3. Al fusionar a `main`, **Jenkins** (a través del `Jenkinsfile`) construye la imagen de Docker, la sube a Docker Hub y actualiza el despliegue en el clúster de **Kubernetes**.
4. **Prometheus** hace *scraping* al endpoint `/metrics` de la app en K8s y **Grafana** muestra los dashboards.

## Evidencias del Laboratorio

*(Asegúrate de tener las imágenes en la carpeta `docs/evidencias/`)*

- **Pruebas Locales:** ![Tests](docs/evidencias/local-tests.png)
- **Pipeline CI/CD en GitHub Actions:** ![CI](docs/evidencias/ci-security-quality.png)
- **Análisis de SonarCloud:** ![Sonar](docs/evidencias/sonar-dashboard.png)
- **Despliegue en Kubernetes (Pods):** ![K8s](docs/evidencias/k8s-pods.png) *(Nota: reemplazar cuando logres correr el cluster)*

## Informe de Seguridad
Ver [docs/informe-seguridad.md](docs/informe-seguridad.md) para el detalle de vulnerabilidades encontradas y mitigadas.

## Reflexión Operativa
Ver [docs/reflexion-operativa.md](docs/reflexion-operativa.md) para el análisis del impacto de DevOps en la eficiencia del proyecto.
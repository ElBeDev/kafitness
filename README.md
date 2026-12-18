# KA Fitness

Lo digital de Karin Schröder, Coach Fitness y Personal Trainer de Buenos Aires. Son **dos productos separados** con la misma marca:

| | La web | La app |
|---|---|---|
| Qué es | Su página de inicio, su sitio y su tienda, con panel para administrarlos | **Guerreras Fit**, la app de sus alumnas: rutinas, entrenamiento, progreso y desafíos |
| Carpeta | [apps/web](./apps/web) | [apps/entrenar](./apps/entrenar) |
| Documentación | [docs/web](./docs/web/web.md) | [docs/app](./docs/app/producto.md) |
| En línea | <https://kafitness-web.vercel.app> | <https://kafitness-seven.vercel.app> |
| Proyecto de Vercel | `kafitness-web` | `kafitness` |
| Base | Neon `kafitness-web-db` | La suya, aparte |

Cada carpeta es un proyecto independiente: tiene sus dependencias, su base, sus
pruebas y su proyecto de Vercel, y ninguna importa código de la otra. Un cambio
en una no vuelve a publicar la otra. No hay nada que instalar en la raíz.

Lo único que comparten:

- **La marca**: letras, colores y voz, en [docs/marca.md](./docs/marca.md).
- **`crear-acceso.sh`**, que crea la cuenta de Karin en los dos paneles de una vez.

**Dónde estamos y qué sigue:** [docs/README.md](./docs/README.md). El plan general
es [docs/plan-web-y-app.md](./docs/plan-web-y-app.md) y lo hecho, día por día,
está en la [bitácora](./docs/bitacora.md).

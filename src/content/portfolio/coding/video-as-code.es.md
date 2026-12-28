---
name: "video-as-code"
description: "Describe la edición de un vídeo en YAML y genera a partir de ella proyectos de Kdenlive/MLT, para poder versionar vídeos con Git (o cualquier otro VCS), igual que el código."
status: "in-development"
category: "technical"
image: "/images/projects/video-as-code/logo.svg"
lang: "es"
stack:
  - Python
  - YAML
  - Kdenlive / MLT
  - CLI
url: "https://github.com/juanramirez/video-as-code"
---

video-as-code genera proyectos de [Kdenlive](https://kdenlive.org) a partir de una descripción declarativa en YAML. El fichero YAML es lo que se guarda en el control de versiones; el proyecto `.kdenlive` se regenera a partir de él de forma determinista.

Desde la línea de comandos se puede generar el proyecto, validarlo, renderizarlo directamente a vídeo con `melt` o importar un proyecto de Kdenlive ya existente de vuelta a YAML. Admite clips, fundidos, cambios de velocidad, títulos, transiciones, corrección de color, efectos Ken Burns e imagen dentro de imagen.

Además, está pensado para funcionar en equipos modestos: puede renderizar por segmentos sin pasarse de un límite de memoria y generar previsualizaciones a partir de copias ligeras de solo las partes de cada clip que usa la línea de tiempo.

<div class="note"><a href="https://video-as-code.juan-ramirez.es/">Lee la documentación</a>, con una galería en la que se ve cada efecto y transición.</div>

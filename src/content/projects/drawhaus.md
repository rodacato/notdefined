---
name: Drawhaus
tagline: 'Un pizarrón para ti y tus agentes de código: ellos dibujan, tú editas y comentas.'
product: >-
  Un pizarrón para ti y tus agentes de código, montado sobre Excalidraw. El
  agente dibuja por MCP, tú editas y comentas en el tablero, y él te contesta
  ahí mismo. También hay colaboración en vivo, historial de versiones, links
  para compartir y diagramas desde Mermaid o PlantUML. Lo corres en tu servidor,
  sin plan de paga.
technical: >-
  Monorepo con React + Vite montado sobre el editor de Excalidraw y un backend
  Express en Node, con PostgreSQL. La colaboración en vivo va por Socket.IO y
  escala entre contenedores vía Redis. El MCP corre por HTTP dentro del mismo
  backend, sin nada que instalar, y hay una API REST para lo demás. Deploy con
  Kamal y calidad con SonarQube por workspace.
stack:
  - TypeScript
  - React
  - MCP
  - Excalidraw
  - Express
  - Node.js
  - PostgreSQL
  - WebSockets
  - Kamal
repo: https://github.com/rodacato/drawhaus
site: https://rodacato.github.io/drawhaus/
accent: '#3b82f6'
icon: /projects/icons/drawhaus.svg
image: /projects/shots/drawhaus.webp
featured: true
accessByRequest: true
order: 1
---

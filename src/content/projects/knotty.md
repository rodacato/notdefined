---
name: Knotty
tagline: Muebles de triplay a tu medida, con su lista de cortes.
product: >-
  Diseño de muebles de triplay para hacerlos tú. Eliges una base del catálogo,
  la ajustas a tu espacio en 3D y sales con la lista de cortes y los materiales
  estimados. Si un cambio va a fallar, como una repisa que se pandea, te avisa y
  te propone el arreglo. No necesita IA; si quieres pedir otros cambios,
  conectas un LLM con tu propia llave.
technical: >-
  PWA en TypeScript, sin backend. El modelo del mueble, las validaciones y las
  reglas de estructura son TypeScript puro, con arquitectura hexagonal y una
  prueba que revisa que ninguna capa importe lo que no debe. La escena 3D va con
  React Three Fiber y los diseños se guardan en IndexedDB.
stack:
  - TypeScript
  - React
  - React Three Fiber
  - PWA
  - Hexagonal
  - IndexedDB
repo: https://github.com/rodacato/knotty
site: https://rodacato.github.io/knotty/
icon: /projects/icons/knotty.svg
image: /projects/shots/knotty.webp
order: 5
---

<div align="center">

# Simulador de Horarios

**Creador y simulador de horarios de clases universitarias**

[![Vercel](https://img.shields.io/badge/deploy-vercel-000?logo=vercel)](https://simulador-de-horarios.vercel.app)
[![React](https://img.shields.io/badge/react-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/typescript-6.0-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/tailwind-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/vite-8-646CFF?logo=vite)](https://vitejs.dev)
![Licencia pendiente](https://img.shields.io/badge/licencia-por%20definir-lightgrey)

</div>

## 🚀 Demo

**→ [simulador-de-horarios.vercel.app](https://simulador-de-horarios.vercel.app)**

## ✨ Funcionalidades

| Funcionalidad | Descripción |
|---|---|
| **Gestión de cursos** | Crear, editar y eliminar cursos con múltiples secciones y sesiones (día + horario) |
| **Selector inteligente** | Cursos agrupados por código con acordeón expandible. Cada sección se agrega al tablero con un clic |
| **Validación en vivo** | Las secciones con **cruce de horario** o del **mismo curso** se deshabilitan automáticamente |
| **Tablero visual** | Grilla Lun–Sáb 8:00–22:00 con bloques que muestran nombre, sección, horario y profesor |
| **Panel redimensionable** | Arrastra el borde del panel lateral para ajustar su ancho en desktop. En tablets tiene ancho fijo |
| **Responsive** | Diseño adaptativo: drawer overlay en móvil, sidebar fijo en tablet, sidebar redimensionable en desktop |
| **Persistencia** | Los cursos y horarios se guardan automáticamente en localStorage |
| **Guardar/Cargar horarios** | Guarda combinaciones de cursos con nombre personalizado y recárgalas después |
| **Datos semilla** | 38 secciones de 7 cursos precargados listos para simular |
| **Cálculo de horas** | Muestra el total de horas académicas (1h académica = 45 min) de los cursos en el tablero |

## 🛠️ Stack

- **React 19** con TypeScript 6
- **Tailwind CSS 4** para estilos
- **Vite 8** como bundler
- **Vercel** para despliegue continuo

## 📦 Instalación local

```bash
git clone https://github.com/EdhuMS/Simulador-de-Horarios.git
cd Simulador-de-Horarios
npm install
npm run dev
```

## 🧪 Comandos

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Compila TypeScript + build de Vite |
| `npm run preview` | Previsualiza el build local |
| `npm run lint` | Ejecuta Oxlint |

## 🔄 CI/CD

El repositorio utiliza la rama `master`. El despliegue publicado se encuentra en Vercel; la ejecución automática de despliegues depende de la configuración del proyecto en Vercel y no queda demostrada únicamente por este README.

## 📁 Estructura

```
src/
├── components/        # Componentes React
│   ├── CourseForm.tsx       # Formulario crear/editar curso
│   ├── CourseGroupList.tsx  # Acordeón de cursos agrupados
│   ├── CoursePanel.tsx      # Panel lateral
│   ├── Icons.tsx            # Iconos SVG inline
│   ├── ResizableSidebar.tsx # Sidebar con drag para redimensionar
│   ├── ScheduleBoard.tsx    # Tablero de horarios
│   ├── ScheduleModal.tsx    # Modal guardar/cargar
│   └── Toolbar.tsx          # Barra superior
├── data/
│   └── seed.ts              # Datos de ejemplo
├── utils/
│   └── conflicts.ts         # Detección de cruces
├── types.ts                 # Interfaces compartidas
├── store.tsx                # Context + Reducer + localStorage
├── App.tsx                  # Layout principal
├── index.css                # Estilos globales
└── main.tsx                 # Entry point
```


## 📄 Licencia y alcance de uso

**Pendiente de regularizar.** La insignia anterior indicaba MIT, pero no había un archivo `LICENSE` en el repositorio que estableciera esos términos. Hasta comprobar los derechos del código y de los recursos utilizados, no se afirma que exista una licencia open source. La demostración pública no concede por sí sola permisos generales de redistribución. Las tecnologías y recursos externos conservan sus propias licencias.

## 🔐 Privacidad

Los horarios se guardan en el `localStorage` del navegador. No introduzcas información sensible en equipos compartidos y revisa o borra los datos locales cuando dejes de utilizar el equipo.

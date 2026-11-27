document.addEventListener("DOMContentLoaded", () => {
  // Datos detallados de proyectos para el modal de inspección
  const projectDetails = {
    applypilot: {
      title: "ApplyPilot — Sistema de Emparejamiento Laboral",
      role: "Diseño UI/UX & Desarrollo Full Stack",
      architecture: "HTML5, CSS3, Vanilla JS, PHP, Node.js",
      highlights: [
        "Lectura y extracción estructurada de datos desde CVs en formato PDF.",
        "Visualización interactiva mediante nodos de red neuronal para mapear afinidad con ofertas.",
        "Flujo semiautomatizado con validación previa del usuario antes de postular."
      ],
      repoUrl: "https://github.com/bjndiazespinoza-blip"
    },
    b2bmatch: {
      title: "B2BMatch — Plataforma de Conexión Empresarial",
      role: "Desarrollador Front-End & Integración DB",
      architecture: "HTML5, CSS3, JavaScript, Neon PostgreSQL",
      highlights: [
        "Diseño e implementación de vistas principales orientadas a navegación rápida.",
        "Conexión e integración de persistencia de datos con Neon PostgreSQL.",
        "Trabajo colaborativo con control de versiones en GitHub y gestión ágil."
      ],
      repoUrl: "https://github.com/bjndiazespinoza-blip"
    },
    "genshin-sim": {
      title: "Simulador de Builds y Cálculo de Daño",
      role: "Diseño & Desarrollo Web",
      architecture: "HTML5, CSS3, Vanilla JS, PHP",
      highlights: [
        "Importación automática de personajes, armas y artefactos mediante UID.",
        "Edición manual de estadísticas en tiempo real para pruebas de rendimiento.",
        "Interfaz compacta con tarjetas codificadas por color y paneles dinámicos."
      ],
      repoUrl: "https://github.com/bjndiazespinoza-blip"
    },
    "codigo-museo": {
      title: "Código Museo — Museo Ferroviario de Quinta Normal",
      role: "Diseño UI/UX & Arquitectura de Información",
      architecture: "Wireframing, Prototipado UI, Diseño Centrado en el Usuario",
      highlights: [
        "Reestructuración de contenidos patrimoniales para mejorar la exploración digital.",
        "Creación de wireframes de baja y alta fidelidad.",
        "Enfoque en accesibilidad visual y jerarquía clara de información."
      ],
      repoUrl: "#"
    },
    kayman: {
      title: "Kayman Estudio — Propuesta Web Corporativa",
      role: "Consultoría Estructural & Diseño WordPress",
      architecture: "WordPress, Arquitectura Web, Optimización UI",
      highlights: [
        "Diagnóstico técnico y estructural del sitio web existente.",
        "Diseño de propuesta modular enfocada en claridad de servicios y conversión.",
        "Planificación de implementación escalable en WordPress."
      ],
      repoUrl: "#"
    }
  };

  // Filtrado de proyectos
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Modal de inspección
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.getElementById("close-modal");

  document.querySelectorAll(".btn-detail").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const data = projectDetails[id];
      if (!data) return;

      const listItems = data.highlights
        .map((item) => `<li><strong>◈</strong> ${item}</li>`)
        .join("");

      modalBody.innerHTML = `
        <h3>${data.title}</h3>
        <p><strong>Rol:</strong> ${data.role} &nbsp;|&nbsp; <strong>Stack:</strong> ${data.architecture}</p>
        <ul class="modal-list">${listItems}</ul>
        <a href="${data.repoUrl}" target="_blank" rel="noopener" class="btn btn-primary">Ver Repositorio / Enlace</a>
      `;
      modal.classList.remove("hidden");
    });
  });

  closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  // Notificación tipo Sistema y copia de correo
  const toast = document.getElementById("sys-toast");
  const toastMsg = document.getElementById("toast-msg");
  const copyEmailBtn = document.getElementById("copy-email-btn");

  function showSystemToast(message) {
    toastMsg.textContent = message;
    toast.classList.remove("hidden");
    setTimeout(() => {
      toast.classList.add("hidden");
    }, 3000);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      const email = copyEmailBtn.dataset.email;
      navigator.clipboard.writeText(email).then(() => {
        showSystemToast(`[SISTEMA] Correo copiado: ${email}`);
      });
    });
  }
});

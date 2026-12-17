const $ = selector => document.querySelector(selector)
const $$ = selector => [...document.querySelectorAll(selector)]

/* ==========================================
   ENTRADA VIP
========================================== */

const entry = $('#entry')
const enterButton = $('#enter')

if (entry && enterButton) {
  enterButton.addEventListener('click', () => {
    enterButton.disabled = true
    entry.classList.add('entering')

    setTimeout(() => entry.classList.add('hide'), 900)
    setTimeout(() => entry.remove(), 1700)
  })
}

/* ==========================================
   CARTA
========================================== */

const envelope = $('#envelope')
const letter = $('#letter')

if (envelope && letter) {
  envelope.addEventListener('click', () => {
    const open = envelope.getAttribute('aria-expanded') !== 'true'

    envelope.setAttribute('aria-expanded', String(open))
    envelope.classList.toggle('open', open)
    letter.hidden = !open

    if (open) {
      setTimeout(() => {
        letter.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }, 200)
    }
  })
}

/* CERRAR CARTA */

const closeLetterButton = $('#close-letter')

if (closeLetterButton && envelope && letter) {
  closeLetterButton.addEventListener('click', () => {
    letter.hidden = true
    envelope.classList.remove('open')
    envelope.setAttribute('aria-expanded', 'false')

    envelope.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    })
  })
}

/* ==========================================
   INFORMACIÓN DE LAS PELÍCULAS
========================================== */

const movieData = {
  'Michael Jackson': {
    place: 'Portal Rosario',
    room: '6',
    row: 'J',
    seats: '23 y 24',
    date: '2 de mayo de 2026',
    time: '16:20',
    special: true,
    dedication:
      'La primera vez que nos conocimos, nuestra primera salida y el comienzo de tantos recuerdos juntos.'
  },

  'Hokum: La maldición de la bruja': {
    place: 'Alto Rosario',
    room: '13',
    row: '14',
    seats: '15 y 16',
    date: '9 de mayo de 2026',
    time: '22:30'
  },

  Obsession: {
    place: 'Portal Rosario',
    room: '5',
    row: 'N',
    seats: '16 y 17',
    date: '17 de mayo de 2026',
    time: '20:15'
  },

  Backrooms: {
    place: 'Portal Rosario',
    room: '2',
    row: 'D',
    seats: '8 y 9',
    date: '30 de mayo de 2026',
    time: '22:50'
  },

  'Scary Movie': {
    place: 'Village',
    room: 'Sin registrar',
    row: 'Sin registrar',
    seats: 'Sin registrar',
    date: 'Sin registrar',
    time: 'Sin registrar'
  },

  'Toy Story 5': {
    place: 'Portal Rosario',
    room: '6',
    row: 'L',
    seats: '3 y 4',
    date: '4 de julio de 2026',
    time: '21:30'
  },

  'Evil Dead': {
    place: 'Cine Las Tipas, Paso del Bosque',
    room: 'Sin registrar',
    row: 'Sin registrar',
    seats: 'Sin registrar',
    date: 'Sin registrar',
    time: 'Sin registrar'
  },

  'El final de la calle Oak': {
    place: 'Portal Rosario',
    room: '1',
    row: 'N',
    seats: '2 y 3',
    date: '15 de agosto de 2026',
    time: '22:50'
  },

  'La noche del demonio: están entre nosotros': {
    place: 'Portal Rosario',
    room: '6',
    row: 'L',
    seats: '6 y 7',
    date: '6 de septiembre de 2026',
    time: '20:15'
  },

  'Resident Evil: Noche Cero': {
    place: 'Portal Rosario',
    room: '4',
    row: 'N',
    seats: '8 y 9',
    date: '10 de octubre de 2026',
    time: '19:00'
  },

  'Madre siniestra': {
    place: 'Portal Rosario',
    room: '6',
    row: 'L',
    seats: '4 y 5',
    date: '17 de octubre de 2026',
    time: '22:50'
  },

  'La asistente de la morgue': {
    place: 'Cine Las Tipas, Paso del Bosque',
    room: 'Sin registrar',
    row: 'Sin registrar',
    seats: 'Sin registrar',
    date: 'Sin registrar',
    time: 'Sin registrar'
  }
}

/* ==========================================
   VENTANAS EMERGENTES
========================================== */

const modal = $('#modal')
const modalContent = $('#modal-content')
const closeModal = $('#close-modal')

function escapeHTML (value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function show (content) {
  if (!modal || !modalContent) return

  modalContent.innerHTML = content
  modal.showModal()
}

if (closeModal && modal) {
  closeModal.addEventListener('click', () => modal.close())

  modal.addEventListener('click', event => {
    if (event.target === modal) {
      modal.close()
    }
  })
}

/* ==========================================
   FICHAS PERSONALIZADAS DE PELÍCULAS
========================================== */

$$('.movie-card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.dataset.title
    const img = card.dataset.img
    const data = movieData[title]

    if (!data) {
      console.warn(`No hay información registrada para: ${title}`)
      return
    }

    const details = [
      { icon: '📍', label: 'Lugar', value: data.place },
      { icon: '🎬', label: 'Sala', value: data.room },
      { icon: '↔', label: 'Fila', value: data.row },
      { icon: '💺', label: 'Butacas', value: data.seats },
      { icon: '📅', label: 'Fecha', value: data.date },
      { icon: '🕒', label: 'Hora', value: data.time }
    ]

    const specialHeader = data.special
      ? `
        <div class="first-date-header">
          <span class="first-date-heart">♥</span>
          <span>NUESTRO PRIMER RECUERDO</span>
        </div>

        <div class="first-date-dedication">
          <h3>Nuestra primera cita</h3>
          <p>${escapeHTML(data.dedication)}</p>
        </div>
      `
      : `
        <span class="movie-detail-eyebrow">
          NUESTROS RECUERDOS
        </span>
      `

    const subtitle = data.special
      ? 'Donde todo comenzó. ❤️'
      : 'Una película, una salida y un recuerdo juntos. ❤️'

    const footer = data.special
      ? `
        <div class="first-date-footer">
          <span>02 · 05 · 2026</span>
          <p>El primer capítulo de nosotros.</p>
          <span>♥</span>
        </div>
      `
      : `
        <p class="movie-detail-footer">
          Un recuerdo más de nosotros.
        </p>
      `

    show(`
      <div class="movie-detail ${data.special ? 'movie-detail-first' : ''}">

        <div class="movie-detail-poster">
          <img
            src="${escapeHTML(img)}"
            alt="Póster de ${escapeHTML(title)}"
          />
        </div>

        <div class="movie-detail-info">

          ${specialHeader}

          <h2>${escapeHTML(title)}</h2>

          <p class="movie-detail-subtitle">
            ${subtitle}
          </p>

          <div class="movie-detail-list">

            ${details
              .map(
                item => `
              <div class="movie-detail-item">
                <span class="movie-detail-icon">${item.icon}</span>

                <div>
                  <small>${item.label}</small>
                  <strong>${escapeHTML(item.value)}</strong>
                </div>
              </div>
            `
              )
              .join('')}

          </div>

          ${footer}

        </div>
      </div>
    `)
  })
})

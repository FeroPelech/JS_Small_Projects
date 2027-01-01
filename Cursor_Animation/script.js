const customCursor = document.querySelector('.cursor')
const navLinks = document.querySelectorAll('.nav-links li')

document.addEventListener('mousemove', moveCursor)

function moveCursor(e) {
  updateCursorPosition(e)
}

function updateCursorPosition(e) {
  customCursor.computedStyleMap.top = e.pageY + 'px'
  customCursor.computedStyleMap.left = e.pageX + 'px'
}

navLinks.forEach((link) => {
  link.addEventListener('moseenter', () => {
    animateCursor()
  })
})

function animateCursor() {}

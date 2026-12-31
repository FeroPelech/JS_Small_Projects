const customCursor = document.querySelector('.cursor')

document.addEventListener('mousemove', moveCursor)

function moveCursor(e) {
  updateCursorPosition(e)
}

function updateCursorPosition(e) {
  customCursor.computedStyleMap.top = e.pageY + 'px'
  customCursor.computedStyleMap.left = e.pageX + 'px'
}

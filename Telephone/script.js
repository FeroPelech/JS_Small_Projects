const input = document.querySelector('input')
let firstspace = ' '

input.addEventListener('input', (e) => {
  const inputValue = e.target.value
  if (inputValue.length === 7) {
    e.target.value = inputValue + firstspace
  }
  if (inputValue.length === 11) {
    e.target.value = inputValue + firstspace
  }
})

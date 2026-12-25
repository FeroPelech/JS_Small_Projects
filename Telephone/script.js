const input = document.querySelector('input')
let firstspace = ' '

input.addEventListener('input', (e) => {
  const inputValue = e.target.value
  if (inputValue.length === 3) {
    console.log('jop')
  }
})

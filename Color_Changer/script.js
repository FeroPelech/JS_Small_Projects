const red = document.querySelector('.red')
const blue = document.querySelector('.blue')
const yellow = document.querySelector('.yellow')
const silver = document.querySelector('.silver')
const white = document.querySelector('.white')

red.addEventListener('click', () => {
  document.body.style.backgroundColor = 'red'
})

blue.addEventListener('click', () => {
  document.body.style.backgroundColor = 'blue'
})

yellow.addEventListener('click', () => {
  document.body.style.backgroundColor = 'yellow'
})

silver.addEventListener('click', () => {
  document.body.style.backgroundColor = 'silver'
})

white.addEventListener('click', () => {
  document.body.style.backgroundColor = 'white'
})

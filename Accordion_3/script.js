const kotlin1 = document.querySelector('.kotlin1')
const text1 = document.querySelector('.text1')
const kotlin2 = document.querySelector('.kotlin2')
const text2 = document.querySelector('.text2')
const kotlin3 = document.querySelector('.kotlin3')
const text3 = document.querySelector('.text3')
const kotlin4 = document.querySelector('.kotlin4')
const text4 = document.querySelector('.text4')

kotlin1.addEventListener('click', () => {
  var visibilityCheck = getComputedStyle(text1).display
  if (visibilityCheck == 'none') {
    text1.style.display = 'block'
  } else {
    text1.style.display = 'none'
  }
})

kotlin2.addEventListener('click', () => {
  var visibilityCheck = getComputedStyle(text2).display
  if (visibilityCheck == 'none') {
    text2.style.display = 'block'
  } else {
    text2.style.display = 'none'
  }
})

kotlin3.addEventListener('click', () => {
  var visibilityCheck = getComputedStyle(text3).display
  if (visibilityCheck == 'none') {
    text3.style.display = 'block'
  } else {
    text3.style.display = 'none'
  }
})

kotlin4.addEventListener('click', () => {
  var visibilityCheck = getComputedStyle(text4).display
  if (visibilityCheck == 'none') {
    text4.style.display = 'block'
  } else {
    text4.style.display = 'none'
  }
})

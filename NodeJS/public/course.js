const burger = document.getElementById('burger')
const menu = document.getElementById('menu')

burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open')
  burger.setAttribute('aria-expanded', open)
})

const toast = document.getElementById('toast')
let toastTimeout

document.querySelectorAll('.enroll').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('done')) return

    button.classList.remove('btn-primary')
    button.classList.add('done')
    button.textContent = 'Enrolled ✓'
    toast.textContent = `You enrolled in ${button.dataset.name}. Happy learning!`
    toast.classList.add('show')

    clearTimeout(toastTimeout)
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000)
  })
})

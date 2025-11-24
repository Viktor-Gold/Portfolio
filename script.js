const mouseMove = document.querySelector('.mouseMove')
const border = document.querySelector('.border')

mouseMove.addEventListener('mousemove', () => {
    border.style.animation = 'superLight 1s linear infinite running'
})

mouseMove.addEventListener('mouseleave', () => {
    border.style.animation = 'paused'
})


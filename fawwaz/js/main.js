document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle")
  const navLinks = document.getElementById("nav-links")

  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      navLinks.classList.toggle("active")
    })
  }

  const elements = document.querySelectorAll(".wave-text")
  if (elements.length) {
    elements.forEach((el) => {
      const html = el.innerHTML
      el.innerHTML = ""

      const chars = []

      html.split(/(<br\s*\/?>)/i).forEach((part) => {
        if (part.match(/<br\s*\/?>/i)) {
          el.insertAdjacentHTML("beforeend", part)
        } else {
          ;[...part].forEach((char) => {
            const span = document.createElement("span")
            span.innerHTML = char === " " ? "&nbsp;" : char
            span.style.display = "inline-block"
            span.style.willChange = "transform"
            el.appendChild(span)
            chars.push(span)
          })
        }
      })

      let t = 0
      function animate() {
        t += 0.04
        chars.forEach((char, i) => {
          const y = Math.sin(t + i * 0.2) * 4
          char.style.transform = `translateY(${y}px)`
        })
        requestAnimationFrame(animate)
      }

      animate()
    })
  }
})

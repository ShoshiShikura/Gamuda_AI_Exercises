function BrokenComponent () {
  const message = "Hello World"

  return (
    <div>
      <h1>Welcome</h1>
      <p>Message: {message}</p>
      <img src="https://zonalogo.com/assets/vite-logo-png-svg.webp?asset=2864&w=240" alt="Logo">
      </img>
      <div class="container">
        <span>Item 1</span>
        <span>Item 2</span>
      </div>
    </div>
  )
}
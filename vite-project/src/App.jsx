function App()  {
  let names = JSON.parse(localStorage.getItem("names"))

  if (!names){
    names =[
      "Мухаммад",
      "Мухаммадсаид",
      "Мухаммадзиё",
    ];
    localStorage.setItem("names", JSON.stringify(names))
  }

  return (
    <div>
      <p>Мухаммад</p>
      <p>Мухаммадсаид</p>
      <p>Мухаммадзиё</p>
    </div>
  )
}

export default App

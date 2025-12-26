export const scrolldiv = (id: string) => {
  var elem = document.getElementById(id)
  elem?.scrollIntoView({ behavior: 'smooth' })
}

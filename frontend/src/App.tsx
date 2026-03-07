import './App.css'
import teamData from './CollegeBasketballTeams.json'

function Header() {
  return (
    <>
      <h1>College Basketball Teams</h1>
    </>
  )
}

interface Team {
  tid: number
  school: string
  name: string
  abbrev: string
  pop: number
  city: string
  state: string
}

function teamInfo(): Team[] {
  return teamData.teams
}

function Teams() {
  const teams = teamInfo()

  return (
    <>
      {teams.map((team) => (
        <div key={team.tid}>
          <h2>{team.school}</h2>
          <p>Mascot: {team.name}</p>
          <p>Abbreviation: {team.abbrev}</p>
          <p>Population: {team.pop}</p>
          <p>Location: {team.city}, {team.state}</p>
        </div>
      ))}
    </>
  )
}

function App() {
  return (
    <>
      <Header />
      <Teams />
    </>
  )
}



export default App

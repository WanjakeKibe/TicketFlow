import Sidebar from './components/sidebar'
import Topbar from './components/topbar'
import './App.css'

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <section className="dashboard-content">
          <h2>Overview</h2>
          <p>Monitor and manage your organization's support tickets.</p>
        </section>
      </main>
    </div>
  )
}

export default App

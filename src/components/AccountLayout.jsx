import './AccountLayout.css'

export default function AccountLayout({ children }) {
  return (
    <main className="account-layout">
      <section className="account-card">{children}</section>
    </main>
  )
}

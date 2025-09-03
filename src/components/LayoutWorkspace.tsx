import Header from '@/components/Header'
// import Footer from '@/components/Footer'

const LayoutWorkspace = ({ children }: { children: React.ReactNode }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      <Header />
      <div style={{ flex: 1 }}>{children}</div>
      {/* <Footer /> */}
    </div>
  )
}

export default LayoutWorkspace

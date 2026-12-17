import logo from '@/assets/logo.png';

const Header = () => {
  return (
    <>
      <header className="bg-cf-dark-red fixed w-full z-50">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <a href="/">
            <img src={logo} alt="" className="my-4 h-16"/>
          </a>
          <nav className="flex gap-4 text-white font-medium">
            <a href="/" className="text-white hover:underline hover:underline-offset-4"
            >
              To-do App
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Header;
import logo from "@/assets/logo.png";
import { keycloak } from "@/shared/keycloak.ts";

const Header = () => {
  return (
    <>
      <header className="bg-cf-dark-red fixed w-full z-50">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <a href="/">
            <img src={logo} alt="" className="my-4 h-16" />
          </a>
          <nav className="flex gap-4 text-white font-medium">
            <span className="font-bold border  px-1">
              {keycloak.tokenParsed?.preferred_username}
            </span>
            <button
              className="cursor-pointer hover:underline hover:underline-offset-4"
              onClick={() => keycloak.logout()}
            >
              Logout
            </button>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;

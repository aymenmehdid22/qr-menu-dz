import { Link } from "react-router-dom";
import logo from "../../assets/logo.svg";

const Logo = () => {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 hover:opacity-[0.7] transition-all cursor-pointer"
    >
      <img
        src={logo}
        alt="Logo"
        className="h-20 w-auto"
      />
    </Link>
  );
};

export default Logo;
import React from "react"
import { Link } from "react-router-dom";
import RickAndMortySvg from "./Svg/RickAndMorty";

type NavProps = {
    brand: string;
}

const Nav: React.FC<NavProps> = ({ brand }) => {
    return <div className="flex items-center p-2">
        <Link to="/" className="flex gap-1 items-end hover:text-blue-500 hover:fill-blue-500 transition-all duration-200">
            <RickAndMortySvg />
            <span className="font-semibold text-lg">{brand}</span>
        </Link>
    </div>
}

export default Nav;
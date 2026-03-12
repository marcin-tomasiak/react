import React from 'react'
import Nav from "../components/Nav"

type LayoutProps = React.PropsWithChildren & {
    brand: string;
}

const Layout: React.FC<LayoutProps> = ({ children, brand }) => {
    return <div className="container mx-auto">
        <Nav brand={brand} />

        <div className="p-2">
            {children}
        </div>
    </div>
}

export default Layout;
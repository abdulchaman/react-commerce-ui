const Header = () => {
    return (
        <div className="px-3 py-6  bg-black text-white">
            <nav className="flex items-center justify-between">
                <div className="text-3xl font-bold underline">LOGO</div>
                <ul className="flex gap-8 text-lg">
                    <li>Products</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Cart</li>
                </ul>
            </nav>
        </div>
    )
}

export default Header
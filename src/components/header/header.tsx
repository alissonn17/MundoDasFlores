export default function Header(){
    // Header do site, com logo e menu

    return (
        <header className="w-full p-1 flex flex-row items-center gap-8 justify-between">
            <h1>Mundo das Flores</h1>
            <nav className="flex flex-row">
                <ul className="flex flex-row gap-5">
                    <li><a href="/">Home</a></li>
                    <li><a href="/flores">Flores</a></li>
                    <li><a href="/sobre">Sobre</a></li>
                </ul>
            </nav>
        </header>
    );
};
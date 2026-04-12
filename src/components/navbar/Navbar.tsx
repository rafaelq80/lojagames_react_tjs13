import { ShoppingCartIcon, UserIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import SearchForm from "./SearchForm";

function Navbar() {
   
    return (
        <>
            {/* Navbar fixa no topo, visível em todas as telas */}
            <div className='fixed top-0 left-0 z-50 flex justify-center w-full py-4 text-white bg-slate-800 md:py-2'>
                <div className="container flex items-center justify-between mx-6 mt-2 text-lg">
                    {/* Logo da loja, sempre visível, redireciona para Home */}
                    <Link to='/home'>
                        <img
                            src="https://ik.imagekit.io/vzr6ryejm/games/logolg.png"
                            alt="Logo"
                            className='w-50 md:w-60'
                        />
                    </Link>

                    {/* Barra de busca */}
                    <div className="relative flex items-center justify-center w-2/5 text-black max-md:hidden">
                        <SearchForm />
                    </div>

                    {/* Menu de navegação desktop/tablet */}
                    <div className='items-center hidden gap-4 py-4 md:flex'>
                        Produtos
                        Categorias
                        Cadastrar Categoria
                        <UserIcon size={32} weight='bold' />
                        <ShoppingCartIcon size={32} weight='bold' />
                    </div>
                </div>
            </div>

        </>
    )
}

export default Navbar
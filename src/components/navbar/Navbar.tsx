import { ShoppingCartIcon, UserIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import SearchForm from "./SearchForm";

function Navbar() {
   
    return (
        <>
            {/* Navbar fixa no topo, visível em todas as telas */}
            <div className='w-full flex justify-center py-4 text-white bg-slate-800 md:py-2'>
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
                        <Link to='/produtos' className='hover:underline'>Produtos</Link>
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <Link to='/cadcategoria' className='hover:underline'>Cadastrar Categoria</Link>
                        <UserIcon size={32} weight='bold' />
                        <ShoppingCartIcon size={32} weight='bold' />
                    </div>
                </div>
            </div>

        </>
    )
}

export default Navbar
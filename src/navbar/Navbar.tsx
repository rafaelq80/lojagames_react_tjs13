import { ListIcon, ShoppingCartIcon, UserIcon, XIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import SearchForm from "./SearchForm";

function Navbar() {

    /**
     * Estado local para controlar se o menu mobile está aberto (true) ou fechado (false).
     * 
     * Usando useState com boolean é a forma mais simples e direta de representar
     * dois estados possíveis: aberto/fechado, visível/oculto, ligado/desligado.
     * O valor inicial é false (menu fechado).
     */
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

    /**
     * Abre o menu mobile ao clicar no botão hambúrguer.
     */
    const openMenu = (): void => {
        setIsMenuOpen(true);
    };

    /**
     * Fecha o menu mobile. Usado tanto no botão X quanto nos Links de navegação,
     * garantindo que o menu feche sempre que o usuário navegar para outra página.
     */
    const closeMenu = (): void => {
        setIsMenuOpen(false);
    };

    return (
        <>
            {/* ── Navbar fixa no topo ── visível em todas as telas ────────────── */}
            <div className="fixed top-0 left-0 z-50 flex justify-center w-full py-4 text-white bg-slate-800 md:py-2">
                <div className="container flex items-center justify-between mx-6 mt-2 text-lg">

                    {/* Logo — sempre visível, redireciona para Home */}
                    <Link to="/home">
                        <img
                            src="https://ik.imagekit.io/vzr6ryejm/games/logolg.png"
                            alt="Logo"
                            className="w-50 md:w-60"
                        />
                    </Link>

                    {/* Barra de busca — aparece apenas em telas médias/grandes */}
                    <div className="relative flex items-center justify-center w-2/5 text-black max-md:hidden">
                        <SearchForm />
                    </div>

                    {/* ── Menu de navegação desktop ────────────────────────────── */}
                    <div className="items-center hidden gap-4 py-4 md:flex">
                        <Link to="/produtos" className="hover:underline">Produtos</Link>
                        <Link to="/categorias" className="hover:underline">Categorias</Link>
                        <Link to="/cadcategoria" className="hover:underline">Cadastrar Categoria</Link>

                        <UserIcon size={32} weight="bold" />

                        {/* Carrinho com badge de quantidade */}
                        <Link to="" className="relative">
                            <ShoppingCartIcon size={32} weight="bold" />
                        </Link>
                    </div>

                    {/* ── Botão hambúrguer ── apenas em telas pequenas ────────── */}
                    {!isMenuOpen && (
                        <button
                            className="p-2 cursor-pointer md:hidden"
                            onClick={openMenu}
                            aria-label="Abrir menu"
                        >
                            <ListIcon size={32} weight="bold" />
                        </button>
                    )}

                </div>
            </div>

            {/* ── Menu mobile ── sobrepõe o conteúdo quando aberto ─────────── */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-50 bg-slate-800/99 md:hidden">
                    <div className="flex flex-col items-start gap-2 p-6 text-lg text-white">

                        {/* Cabeçalho do menu: logo à esquerda e botão X à direita */}
                        <div className="flex items-center justify-between w-full mb-2">
                            <img
                                src="https://ik.imagekit.io/vzr6ryejm/games/logolg.png"
                                alt="Logo"
                                className="w-50"
                            />
                            <button
                                type="button"
                                aria-label="Fechar menu"
                                className="p-2 cursor-pointer hover:text-gray-300"
                                onClick={closeMenu}
                            >
                                <XIcon size={32} weight="bold" />
                            </button>
                        </div>

                        {/* Barra de busca mobile */}
                        <div className="w-full mb-4">
                            <SearchForm />
                        </div>

                        {/* Links de navegação — cada um fecha o menu ao ser clicado */}
                        <Link to="/home" onClick={closeMenu} className="w-full py-2 hover:text-gray-300">
                            Home
                        </Link>
                        <Link to="/produtos" onClick={closeMenu} className="w-full py-2 hover:text-gray-300">
                            Produtos
                        </Link>
                        <Link to="/cadproduto" onClick={closeMenu} className="w-full py-2 hover:text-gray-300">
                            Cadastrar Produto
                        </Link>
                        <Link to="/categorias" onClick={closeMenu} className="w-full py-2 hover:text-gray-300">
                            Categorias
                        </Link>
                        <Link to="/cadcategoria" onClick={closeMenu} className="w-full py-2 hover:text-gray-300">
                            Cadastrar Categoria
                        </Link>

                        {/* Ícones de usuário e carrinho */}
                        <div className="flex gap-4 mt-4">
                            <Link to="" onClick={closeMenu}>
                                <UserIcon size={32} weight="bold" />
                            </Link>

                            <Link to="" onClick={closeMenu} className="relative">
                                <ShoppingCartIcon size={32} weight="bold" />
                            </Link>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
}

export default Navbar;
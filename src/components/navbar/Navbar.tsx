import { ListIcon, ShoppingCartIcon, UserIcon, XIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import SearchForm from "./SearchForm";


function Navbar() {

    /**
     * Estado local para controlar se o menu mobile está aberto (true) ou fechado (false).
     */
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

    /**
     * Função para abrir o menu mobile
     */
    const openMenu = (): void => {
        setIsMenuOpen(true);
    };

    /**
     * Função para fechar o menu mobile
     */
    const closeMenu = (): void => {
        setIsMenuOpen(false);
    };

    return (
        <>
            {/* ── Navbar fixa no topo ────────────────────────────────────────── */}
            <div className="fixed top-0 left-0 z-50 w-full bg-slate-800 text-white">
                <div className="flex items-center justify-between gap-4 px-4 py-2 w-full">

                    {/* Logo */}
                    <Link to="/home" className="shrink-0">
                        <img
                            src="https://ik.imagekit.io/vzr6ryejm/games/logolg.png"
                            alt="Logo"
                            className="w-48 md:w-56"
                        />
                    </Link>

                    {/* Barra de busca — desktop */}
                    <div className="hidden md:flex flex-1 max-w-sm text-black">
                        <SearchForm />
                    </div>

                    {/* ── Menu de navegação desktop ────────────────────────── */}
                    <nav className="hidden md:flex items-center gap-4 text-lg shrink-0">
                        <Link to="/produtos" className="hover:underline whitespace-nowrap">Produtos</Link>
                        <Link to="/categorias" className="hover:underline whitespace-nowrap">Categorias</Link>
                        <Link to="/cadcategoria" className="hover:underline whitespace-nowrap">Cadastrar Categoria</Link>

                        <Link to="" aria-label="Perfil do usuário">
                            <UserIcon size={32} weight="bold" />
                        </Link>

                        <Link to="" aria-label="Carrinho de compras">
                            <ShoppingCartIcon size={32} weight="bold" />
                        </Link>
                    </nav>

                    {/* ── Botão hambúrguer ── apenas em telas pequenas ────── */}
                    {!isMenuOpen && (
                        <button
                            className="p-2 cursor-pointer md:hidden shrink-0"
                            onClick={openMenu}
                            aria-label="Abrir menu"
                        >
                            <ListIcon size={32} weight="bold" />
                        </button>
                    )}

                </div>
            </div>

            {/* ── Menu mobile ───────────────────────────────────────────────── */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-50 bg-slate-800 md:hidden overflow-y-auto">
                    <div className="flex flex-col gap-2 p-6 text-lg text-white">

                        {/* Cabeçalho: logo + botão X */}
                        <div className="flex items-center justify-between w-full mb-2">
                            <img
                                src="https://ik.imagekit.io/vzr6ryejm/games/logolg.png"
                                alt="Logo"
                                className="w-48"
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
                        <div className="w-full mb-4 text-black">
                            <SearchForm />
                        </div>

                        {/* Links de navegação */}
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

                        {/* Ícones */}
                        <div className="flex gap-4 mt-4">
                            <Link to="" onClick={closeMenu} aria-label="Perfil do usuário">
                                <UserIcon size={32} weight="bold" />
                            </Link>
                            <Link to="" onClick={closeMenu} aria-label="Carrinho de compras">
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
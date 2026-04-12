import { useEffect, useState } from 'react'
import { PacmanLoader } from 'react-spinners'
import type Produto from '../../../models/Produto'
import { listar } from '../../../services/Service'
import CardProdutos from '../cardprodutos/CardProduto'

function ListaProdutos() {
	const [produtos, setProdutos] = useState<Produto[]>([])
	const [isLoading, setIsLoading] = useState<boolean>(false)

	async function buscarProdutos() {
		setIsLoading(true)

		try {
			await listar('/produtos', setProdutos)
		} catch {
			console.log('Erro ao listar todos os Produtos!')
		} finally {
			setIsLoading(false)
		}
	}

	useEffect(() => {
		buscarProdutos()
	}, [produtos.length])

	return (
		<div className="w-full overflow-x-hidden">
			{isLoading ? (
				<div className="flex justify-center items-center min-h-[60vh]">
					<PacmanLoader
						color="#0D9488"
						margin={0}
						size={80}
						speedMultiplier={2}
						aria-label="Pacman-loading"
					/>
				</div>
			) : (
				<div className="w-full px-4 py-6 md:px-8">
					{produtos.length === 0 && (
						<span className="block my-8 text-3xl text-center">
							Nenhum produto foi encontrado
						</span>
					)}

					<div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-5 mb-4">
						{produtos.map((produto) => (
							<CardProdutos
								key={produto.id}
								produto={produto}
							/>
						))}
					</div>
				</div>
			)}
		</div>
	)
}

export default ListaProdutos
import Carrossel from "../../components/carrossel/Carrosssel"
import ListaProdutos from "../../components/produtos/listaprodutos/ListaProdutos"


function Home() {
	return (
		<>
			<div className='mt-6 md:mt-0'>
				<Carrossel />
			</div>
			<div className='mt-4'>
				<ListaProdutos />
			</div>
		</>
	)
}

export default Home
import './App.css';
import { Collection } from './collection';
import { useState, useEffect } from "react";
import { photoStore } from './store/photoStore';
import { observer } from "mobx-react-lite";

const App = observer(() => {
	const [value, setValue] = useState<string>('')
	const [page, setPage] = useState<number>(1)
	const store = photoStore;

	useEffect(() => {
		store.setPage(page);
		store.fetchPhotos();
	}, [page, store.filteres]);

	const filter = ['Все', 'Природа', 'Горы', 'Города', 'Путешествия по миру']

	return (
		<div className="App">
			<h1>Моя коллекция фотографий</h1>
			<div className='top'>

				<ul className='tags'>
					{filter.map((e, indx) => <li key={indx} onClick={() => store.onChengeFilteres(indx)} className={store.filteres === indx ? 'active' : ''}>{e}</li>)}
				</ul>

				<input
					value={value}
					onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
					className='searrch-input'
					placeholder='ввиедите текст'>
				</input>
			</div>

			<div className='content'>
				{store.isLoading ? <h2>Идет загрузка ....</h2> :
					store.collection.filter((e) => e.name.toLowerCase().includes(value.toLowerCase()))
						.map((obj) => (
							<Collection
								name={obj.name}
								images={obj.photos}
								key={obj.name}
							/>
						))
				}

			</div>
			<ul className='pagination'>
				{
					[...Array(5)].map((_, i) => <li onClick={() => setPage(i + 1)} className={page === i + 1 ? 'active' : ''} key={i}>{i + 1}</li>)
				}
			</ul>
		</div>
	);
})

export default App;

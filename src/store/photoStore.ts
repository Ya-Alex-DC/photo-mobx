import { makeAutoObservable, runInAction } from 'mobx';
import { PhotosF } from '../type';

export class PhotoStore {
	collection: PhotosF[] = [];
	isLoading = true;
	filteres = 0;
	page = 1;

	constructor() {
		makeAutoObservable(
			this,
			{
				fetchPhotos: true,
				onChengeFilteres: true,
				setPage: true
			},
			{ autoBind: true }
		);
	}

	async fetchPhotos() {
		runInAction(() => {
			this.isLoading = true;
		});

		const category = this.filteres ? `category=${this.filteres}` : '';
		const url =
			`https://6880dfedf1dcae717b63ce3a.mockapi.io/collections?page=${this.page}&limit=3&${category}`;

		try {
			const res = await fetch(url);
			const json = await res.json();

			runInAction(() => {
				this.collection = json;
			});

		} catch (err) {
			console.warn(err);
			alert("Ошибка");

		} finally {
			runInAction(() => {
				this.isLoading = false;
			});
		}
	}


	onChengeFilteres(indx: number) {
		this.filteres = indx;
		this.page = 1;
	}

	setPage(num: number) {
		this.page = num;
	}
}

export const photoStore = new PhotoStore();

import { MovieHero } from '@/components/blocks/movie/hero'
import { MOVIES_SERVICE } from '@/services/movie'
import { USER_SERVICE } from '@/services/user'
import type { MovieResponse } from '@/types/movie'
import type { UserResponse } from '@/types/user'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export function MoviePage() {
	const [movie, setMovie] = useState<MovieResponse | null>(null)
	const { id } = useParams()
	const [users, setUsers] = useState<UserResponse[]>([])
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		async function getMovie() {
			if (!id) return
			const data = await MOVIES_SERVICE.getById(Number(id))
			setMovie(data)
		}

		async function getUsers() {
			try {
				const data = await USER_SERVICE.getAll()
				setUsers(data)
			} catch {
				setError('Ошибка загрузки')
			}
		}

		getMovie()
		getUsers()
	}, [id])

	return (
		<div>
			{error && <p>{error}</p>}

			<ul>
				{users.map((user) => (
					<li key={user.id}>
						{user.id} - {user.name} - {user.email}
					</li>
				))}
			</ul>

			<MovieHero movie={movie} />
		</div>
	)
}

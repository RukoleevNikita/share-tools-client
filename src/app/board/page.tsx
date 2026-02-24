import styles from '@styles/page.module.css'
import Link from 'next/dist/client/link'

export default function BoardPage() {
	return (
		<div className={styles.page}>
			<div>
				<h1>Board Page</h1>
			</div>
			<div>
				<Link href='/auth/login'>Назад</Link>
			</div>
		</div>
	)
}

import styles from '@styles/page.module.css'
import Link from 'next/dist/client/link'

export default function Home() {
	return (
		<div className={styles.page}>
			<div>
				<h1>Share Tools Home Page</h1>
			</div>
			<div>
				<Link href='/board'>Перейти в редактор</Link>
			</div>
		</div>
	)
}

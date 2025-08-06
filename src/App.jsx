import styles from './styles/main.module.scss';
import { useState } from 'react';
import data from './API/data.json';

function App() {
	const [steps, setSteps] = useState(data);
	const [activeIndex, setActiveIndex] = useState(2);

  return (
	  <div className={styles.container}>
		  <div className={styles.card}>
			  <h1>Инструкция по готовке пельменей</h1>
			  <div className={styles.steps}>
				  <div className={styles['steps-content']}>
					  {steps[activeIndex].content}
				  </div>
				  <ul className={styles['steps-list']}>
					  {steps.map((step, index) => {
							const activeCheck = activeIndex === index ? styles.done + ' ' + styles.active :
																						 activeIndex > index ? styles.done : '';
							return (
								<li key={step.id} className={
									styles['steps-item'] + ' ' +
									activeCheck
								}>
									<button className={styles['steps-item-button']}
									        onClick={() => setActiveIndex(index)}
									>{index + 1}</button>
									{step.title}
								</li>
							)
					  })}
				  </ul>
				  <div className={styles['buttons-container']}>
					  <button className={styles.button}
					          disabled={!activeIndex}
					          onClick={() => setActiveIndex(prev => prev - 1)}
					  >
						  Назад
						</button>
					  {
							activeIndex === steps.length - 1 ?
								<button className={styles.button}
								        onClick={() => setActiveIndex(0)}
								>
									Начать сначала
								</button>
								:
								<button className={styles.button}
								        onClick={() => setActiveIndex(prev => prev + 1)}
								>
									Далее
								</button>
					  }
				  </div>
			  </div>
		  </div>
	  </div>
  )
}

export default App

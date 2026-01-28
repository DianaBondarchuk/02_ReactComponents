import './App.css'

// Завдання 1
const NewsCard = ({ image, title, text, link }) => {
  return (
    <div className="news-card">
      <img src={image} alt={title} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
      <h3>{title}</h3>
      <p>{text}</p>
      <a href={link} target="_blank" rel="noreferrer">
        Джерело
      </a>
    </div>
  )
}

// Завдання 2
const Shape = ({ type, width, height, color }) => {
  const style = {
    width: `${width}px`,
    height: `${height}px`,
    backgroundColor: color,
    borderRadius: type === 'circle' ? '50%' : '0px',
    display: 'inline-block',
    margin: '10px'
  }
  return <div style={style}></div>
}

function App() {

  const newsData = [
    {
      id: 1,
      title: 'В Україні відкрили новий ІТ-хаб',
      text: 'У Києві відкрився сучасний простір для навчання програмуванню.',
      image: 'https://picsum.photos/300/150?random=11',
      link: 'https://suspilne.media'
    },
    {
      id: 2,
      title: 'Школярі виграли олімпіаду з інформатики',
      text: 'Команда учнів виборола перше місце на всеукраїнському рівні.',
      image: 'https://picsum.photos/300/150?random=12',
      link: 'https://osvita.ua'
    },
    {
      id: 3,
      title: 'У Рівному оновили міський парк',
      text: 'Парк імені Шевченка став ще зручнішим для відпочинку.',
      image: 'https://picsum.photos/300/150?random=13',
      link: 'https://rivne1.tv'
    },
    {
      id: 4,
      title: 'В Україні запустили новий супутник',
      text: 'Супутник допоможе у дослідженнях та звʼязку.',
      image: 'https://picsum.photos/300/150?random=14',
      link: 'https://pravda.com.ua'
    },
    {
      id: 5,
      title: 'Популярність React серед студентів зростає',
      text: 'Все більше молоді обирає веброзробку.',
      image: 'https://picsum.photos/300/150?random=15',
      link: 'https://dou.ua'
    },
    {
    id: 6,
    title: 'В Україні зʼявився безкоштовний курс з React',
    text: 'Онлайн-курс допоможе початківцям опанувати сучасну веброзробку.',
    image: 'https://picsum.photos/300/150?random=16',
    link: 'https://prometheus.org.ua'
  }
  ]
  return (
    <div className="container">
      <h1>Завдання 1: Новини</h1>
      <div className="news-list">
        {newsData.map(news => (
          <NewsCard key={news.id} {...news} />
        ))}
      </div>

      <hr style={{ margin: '40px 0' }} />

      <h1>Завдання 2: Фігури</h1>
      <Shape type="circle" width={100} height={100} color="yellow" />
      <Shape type="rect" width={250} height={200} color="blue" />
      <Shape type="rect" width={250} height={250} color="purple" />
      <Shape type="circle" width={150} height={150} color="green" />
    </div>
  )
}



export default App
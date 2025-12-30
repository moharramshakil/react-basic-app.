import reactImg from '../../assets/react-core-concepts.png';
import './Header.css';

const data= ['beginner', 'pro','expert'];
 function getRandomInt(max){
  return Math.floor(Math.random()*(max+1));
}


export default function Header(){
  const currentData = data[getRandomInt(2)];
  return(

     <header>
        <img src={reactImg} alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
          {currentData} React concepts you will need for almost any app you are
          going to build!
        </p>
      </header>

  );
}
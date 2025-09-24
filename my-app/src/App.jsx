import MovieCard from "./MovieCard";
function App() {
  return (
    <>
      <MovieCard
        title="My Card"
        description=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis iusto at quis in alias molestias rem esse accusantium blanditiis sequi, velit beatae optio quos atque omnis magni illo quasi accusamus?"
        rating={8.0}
        image="https://img.freepik.com/free-vector/cinema-realistic-poster-with-illuminated-bucket-popcorn-drink-3d-glasses-reel-tickets-blue-background-with-tapes-vector-illustration_1284-77070.jpg"

      />
    </>
  );
}

export default App;


//<button>Show</button>
//<button>Hide</button>
//function Toggle() {
//const [isShow, setIsShow] = useState(false);
//}



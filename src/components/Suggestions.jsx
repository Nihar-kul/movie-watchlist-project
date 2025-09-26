import React, { useState } from 'react';
import './Suggestions.css';

const movies = [
  { id: 1, title: 'The Shawshank Redemption', year: 1994, genre: 'drama', rating: 9.3, poster: '🎬', description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.' },
  { id: 2, title: 'The Godfather', year: 1972, genre: 'drama', rating: 9.2, poster: '🎬', description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.' },
  { id: 3, title: 'The Dark Knight', year: 2008, genre: 'action', rating: 9.0, poster: '🎬', description: 'Batman faces the Joker, a criminal mastermind who plunges Gotham into chaos.' },
  { id: 4, title: 'Pulp Fiction', year: 1994, genre: 'thriller', rating: 8.9, poster: '🎬', description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.' },
  { id: 5, title: 'Forrest Gump', year: 1994, genre: 'drama', rating: 8.8, poster: '🎬', description: 'The presidencies of Kennedy and Johnson, the Vietnam War, and other events unfold from the perspective of an Alabama man with a low IQ.' },
  { id: 6, title: 'Inception', year: 2010, genre: 'sci-fi', rating: 8.8, poster: '🎬', description: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.' },
  { id: 7, title: 'Fight Club', year: 1999, genre: 'drama', rating: 8.8, poster: '🎬', description: 'An insomniac office worker and a soap maker form an underground fight club.' },
  { id: 8, title: 'The Matrix', year: 1999, genre: 'sci-fi', rating: 8.7, poster: '🎬', description: 'A computer hacker learns about the true nature of his reality and his role in the war against its controllers.' },
  { id: 9, title: 'Goodfellas', year: 1990, genre: 'drama', rating: 8.7, poster: '🎬', description: 'The story of Henry Hill and his life in the mob.' },
  { id: 10, title: 'The Lord of the Rings: The Return of the King', year: 2003, genre: 'sci-fi', rating: 8.9, poster: '🎬', description: 'Gandalf and Aragorn lead the World of Men against Sauron.' },
  { id: 11, title: 'Star Wars: Episode V - The Empire Strikes Back', year: 1980, genre: 'sci-fi', rating: 8.7, poster: '🎬', description: 'After the Rebels are brutally overpowered by the Empire, Luke Skywalker begins Jedi training.' },
  { id: 12, title: 'The Silence of the Lambs', year: 1991, genre: 'thriller', rating: 8.6, poster: '🎬', description: 'A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer.' },
  { id: 13, title: 'Saving Private Ryan', year: 1998, genre: 'action', rating: 8.6, poster: '🎬', description: 'Following the Normandy Landings, a group of U.S. soldiers go behind enemy lines to retrieve a paratrooper.' },
  { id: 14, title: 'Interstellar', year: 2014, genre: 'sci-fi', rating: 8.6, poster: '🎬', description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.' },
  { id: 15, title: 'Parasite', year: 2019, genre: 'thriller', rating: 8.6, poster: '🎬', description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.' },
  { id: 16, title: 'The Green Mile', year: 1999, genre: 'drama', rating: 8.6, poster: '🎬', description: 'The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder and rape, yet who has a mysterious gift.' },
  { id: 17, title: 'Gladiator', year: 2000, genre: 'action', rating: 8.5, poster: '🎬', description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.' },
  { id: 18, title: 'The Lion King', year: 1994, genre: 'drama', rating: 8.5, poster: '🎬', description: 'Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.' },
  { id: 19, title: 'The Departed', year: 2006, genre: 'thriller', rating: 8.5, poster: '🎬', description: 'An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in South Boston.' },
  { id: 20, title: 'Whiplash', year: 2014, genre: 'drama', rating: 8.5, poster: '🎬', description: 'A promising young drummer enrolls at a cut-throat music conservatory.' },
  { id: 21, title: 'The Prestige', year: 2006, genre: 'thriller', rating: 8.5, poster: '🎬', description: 'Two stage magicians engage in a battle to create the ultimate illusion.' },
  { id: 22, title: 'The Green Book', year: 2018, genre: 'drama', rating: 8.2, poster: '🎬', description: 'A working-class Italian-American bouncer becomes the driver of an African-American classical pianist.' },
  { id: 23, title: 'Joker', year: 2019, genre: 'drama', rating: 8.4, poster: '🎬', description: 'A mentally troubled stand-up comedian embarks on a downward spiral.' },
  { id: 24, title: 'Avengers: Endgame', year: 2019, genre: 'action', rating: 8.4, poster: '🎬', description: 'After the devastating events of Infinity War, the universe is in ruins.' },
  { id: 25, title: 'Coco', year: 2017, genre: 'drama', rating: 8.4, poster: '🎬', description: 'Aspiring musician Miguel enters the Land of the Dead.' },
  { id: 26, title: 'The Intouchables', year: 2011, genre: 'comedy', rating: 8.5, poster: '🎬', description: 'After he becomes a quadriplegic from a paragliding accident, an aristocrat hires a young man from the projects to be his caregiver.' },
  { id: 27, title: 'The Pianist', year: 2002, genre: 'drama', rating: 8.5, poster: '🎬', description: 'A Polish Jewish musician struggles to survive the destruction of the Warsaw ghetto of World War II.' },
  { id: 28, title: 'Back to the Future', year: 1985, genre: 'sci-fi', rating: 8.5, poster: '🎬', description: 'Marty McFly, a 17-year-old high school student, is accidentally sent 30 years into the past.' },
  { id: 29, title: 'Alien', year: 1979, genre: 'horror', rating: 8.4, poster: '🎬', description: 'After a space merchant vessel receives an unknown transmission as a distress call, one of the crew is attacked by a mysterious lifeform.' },
  { id: 30, title: 'The Shining', year: 1980, genre: 'horror', rating: 8.4, poster: '🎬', description: 'A family heads to an isolated hotel for the winter where a sinister presence influences the father into violence.' },
  { id: 31, title: 'The Social Network', year: 2010, genre: 'drama', rating: 7.7, poster: '🎬', description: 'The story of the founding of Facebook.' },
  { id: 32, title: 'The Wolf of Wall Street', year: 2013, genre: 'drama', rating: 8.2, poster: '🎬', description: 'Based on the true story of Jordan Belfort, from his rise to a wealthy stock-broker to his fall involving crime.' },
  { id: 33, title: 'The Grand Budapest Hotel', year: 2014, genre: 'comedy', rating: 8.1, poster: '🎬', description: 'A writer encounters the owner of an aging high-class hotel.' },
  { id: 34, title: 'The Truman Show', year: 1998, genre: 'comedy', rating: 8.1, poster: '🎬', description: 'An insurance salesman discovers his whole life is actually a reality TV show.' },
  { id: 35, title: 'The Big Lebowski', year: 1998, genre: 'comedy', rating: 8.1, poster: '🎬', description: 'Jeff "The Dude" Lebowski, mistaken for a millionaire of the same name, seeks restitution for his ruined rug.' },
  { id: 36, title: 'No Country for Old Men', year: 2007, genre: 'thriller', rating: 8.1, poster: '🎬', description: 'Violence and mayhem ensue after a hunter stumbles upon a drug deal gone wrong.' },
  { id: 37, title: 'The Sixth Sense', year: 1999, genre: 'thriller', rating: 8.1, poster: '🎬', description: 'A boy who communicates with spirits seeks the help of a disheartened child psychologist.' },
  { id: 38, title: 'The Usual Suspects', year: 1995, genre: 'thriller', rating: 8.5, poster: '🎬', description: 'A sole survivor tells of the twisty events leading up to a horrific gun battle on a boat.' },
  { id: 39, title: 'Braveheart', year: 1995, genre: 'action', rating: 8.3, poster: '🎬', description: 'Scottish warrior William Wallace leads his countrymen in a rebellion to free his homeland from the tyranny of King Edward I of England.' },
  { id: 40, title: 'The Lion King', year: 1994, genre: 'drama', rating: 8.5, poster: '🎬', description: 'Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.' },
  { id: 41, title: 'The Terminator', year: 1984, genre: 'sci-fi', rating: 8.0, poster: '🎬', description: 'A human soldier is sent from 2029 to 1984 to stop an almost indestructible cyborg killing machine.' },
  { id: 42, title: 'Jurassic Park', year: 1993, genre: 'sci-fi', rating: 8.5, poster: '🎬', description: 'A pragmatic paleontologist visiting an almost complete theme park is tasked with protecting a couple of kids.' },
  { id: 43, title: 'The Exorcist', year: 1973, genre: 'horror', rating: 8.0, poster: '🎬', description: 'When a 12-year-old girl is possessed by a mysterious entity, her mother seeks the help of two priests.' },
  { id: 44, title: 'The Good, the Bad and the Ugly', year: 1966, genre: 'action', rating: 8.8, poster: '🎬', description: 'A bounty hunting scam joins two men in an uneasy alliance against a third in a race to find a fortune.' },
  { id: 45, title: 'Casablanca', year: 1942, genre: 'drama', rating: 8.5, poster: '🎬', description: 'A cynical expatriate American cafe owner struggles to decide whether or not to help his former lover.' },
  { id: 46, title: 'The Wizard of Oz', year: 1939, genre: 'drama', rating: 8.0, poster: '🎬', description: 'Young Dorothy Gale and her dog are swept away by a tornado from their Kansas farm to the magical Land of Oz.' },
  { id: 47, title: 'Gone with the Wind', year: 1939, genre: 'drama', rating: 8.1, poster: '🎬', description: 'A manipulative woman and a roguish man conduct a turbulent romance during the American Civil War.' },
  { id: 48, title: 'The Sound of Music', year: 1965, genre: 'drama', rating: 8.0, poster: '🎬', description: 'A woman leaves an Austrian convent to become a governess to the children of a Naval officer widower.' },
  { id: 49, title: 'West Side Story', year: 1961, genre: 'drama', rating: 7.5, poster: '🎬', description: 'Two youngsters from rival New York City gangs fall in love, but tensions between their respective friends build.' },
  { id: 50, title: 'Psycho', year: 1960, genre: 'horror', rating: 8.5, poster: '🎬', description: 'A Phoenix secretary embezzles forty thousand dollars from her employer\'s client, goes on the run.' },
  { id: 51, title: 'The Graduate', year: 1967, genre: 'comedy', rating: 8.0, poster: '🎬', description: 'A disillusioned college graduate finds himself torn between his older lover and her daughter.' },
  { id: 52, title: 'Lawrence of Arabia', year: 1962, genre: 'drama', rating: 8.3, poster: '🎬', description: 'The story of T.E. Lawrence, the English officer who successfully united and led the diverse, often warring.' },
  { id: 53, title: '12 Angry Men', year: 1957, genre: 'drama', rating: 8.9, poster: '🎬', description: 'A jury holdout attempts to prevent a miscarriage of justice by forcing his colleagues to reconsider the evidence.' },
  { id: 54, title: 'On the Waterfront', year: 1954, genre: 'drama', rating: 8.1, poster: '🎬', description: 'An ex-prize fighter turned longshoreman struggles to stand up to his corrupt union bosses.' },
  { id: 55, title: 'Singin\' in the Rain', year: 1952, genre: 'comedy', rating: 8.3, poster: '🎬', description: 'A silent film star falls for a chorus girl just as he and his delusionally jealous screen partner are trying to make the difficult transition to talking pictures.' },
  { id: 56, title: 'It\'s a Wonderful Life', year: 1946, genre: 'drama', rating: 8.6, poster: '🎬', description: 'An angel is sent from Heaven to help a desperately frustrated businessman by showing him what life would have been like if he had never existed.' },
  { id: 57, title: 'Sunset Blvd.', year: 1950, genre: 'drama', rating: 8.4, poster: '🎬', description: 'A screenwriter develops a dangerous relationship with a faded film star determined to make a triumphant return.' },
  { id: 58, title: 'The Bridge on the River Kwai', year: 1957, genre: 'drama', rating: 8.1, poster: '🎬', description: 'British POWs are forced to build a railway bridge across the river Kwai for their Japanese captors.' },
  { id: 59, title: 'Some Like It Hot', year: 1959, genre: 'comedy', rating: 8.2, poster: '🎬', description: 'After two male musicians witness a mob hit, they flee the state in an all-female band disguised as women.' },
  { id: 60, title: 'The Apartment', year: 1960, genre: 'comedy', rating: 8.3, poster: '🎬', description: 'A man tries to rise in his company by letting its executives use his apartment for trysts, but complications and a romance of his own ensue.' },
  { id: 61, title: 'The Godfather Part II', year: 1974, genre: 'drama', rating: 9.0, poster: '🎬', description: 'The early life and career of Vito Corleone in 1920s New York City is portrayed, while his son, Michael, expands and tightens his grip on the family crime syndicate.' },
  { id: 62, title: 'One Flew Over the Cuckoo\'s Nest', year: 1975, genre: 'drama', rating: 8.7, poster: '🎬', description: 'A criminal pleads insanity and is admitted to a mental institution, where he rebels against the oppressive nurse and rallies up the scared patients.' },
  { id: 63, title: 'Taxi Driver', year: 1976, genre: 'drama', rating: 8.2, poster: '🎬', description: 'A mentally unstable Vietnam War veteran works as a night-time taxi driver in New York City where the perceived decadence and sleaze feeds his urge for violent action.' },
  { id: 64, title: 'Annie Hall', year: 1977, genre: 'comedy', rating: 8.0, poster: '🎬', description: 'A disillusioned college graduate finds himself torn between his older lover and her daughter.' },
  { id: 65, title: 'The Deer Hunter', year: 1978, genre: 'drama', rating: 8.1, poster: '🎬', description: 'An in-depth examination of the ways in which the U.S. Vietnam War impacts and disrupts the lives of people in a small industrial town in Pennsylvania.' },
  { id: 66, title: 'Apocalypse Now', year: 1979, genre: 'drama', rating: 8.4, poster: '🎬', description: 'A U.S. Army officer serving in Vietnam is tasked with assassinating a renegade Special Forces Colonel who sees himself as a god.' },
  { id: 67, title: 'Raging Bull', year: 1980, genre: 'drama', rating: 8.2, poster: '🎬', description: 'The life of boxer Jake LaMotta, whose violence and temper that led him to the top in the ring destroyed his life outside of it.' },
  { id: 68, title: 'Raiders of the Lost Ark', year: 1981, genre: 'action', rating: 8.4, poster: '🎬', description: 'In 1936, archaeologist and adventurer Indiana Jones is hired by the U.S. government to find the Ark of the Covenant before Adolf Hitler\'s Nazis can obtain its awesome powers.' },
  { id: 69, title: 'E.T. the Extra-Terrestrial', year: 1982, genre: 'sci-fi', rating: 7.8, poster: '🎬', description: 'A troubled child summons the courage to help a friendly alien escape Earth and return to his home world.' },
  { id: 70, title: 'The Princess Bride', year: 1987, genre: 'comedy', rating: 8.0, poster: '🎬', description: 'While home sick in bed, a young boy\'s grandfather reads him the story of a farmboy-turned-pirate who encounters numerous obstacles.' },
  { id: 71, title: 'Die Hard', year: 1988, genre: 'action', rating: 8.2, poster: '🎬', description: 'An action classic where an action hero tries to save his wife and several others taken hostage by German terrorists during a Christmas party.' },
  { id: 72, title: 'The Little Mermaid', year: 1989, genre: 'drama', rating: 7.6, poster: '🎬', description: 'A mermaid princess makes a Faustian bargain with an unscrupulous sea-witch in order to meet a human prince on land.' },
  { id: 73, title: 'Beauty and the Beast', year: 1991, genre: 'drama', rating: 8.0, poster: '🎬', description: 'A prince cursed to spend his days as a hideous monster sets out to regain his humanity by earning a young woman\'s love.' },
  { id: 74, title: 'Aladdin', year: 1992, genre: 'drama', rating: 8.0, poster: '🎬', description: 'A kindhearted street urchin and a power-hungry Grand Vizier vie for a magic lamp that has the power to make their deepest wishes come true.' },
  { id: 75, title: 'Schindler\'s List', year: 1993, genre: 'drama', rating: 8.9, poster: '🎬', description: 'In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.' },
  { id: 76, title: 'The Nightmare Before Christmas', year: 1993, genre: 'drama', rating: 7.9, poster: '🎬', description: 'Jack Skellington, king of Halloween Town, discovers Christmas Town, but his attempts to bring Christmas to his home causes confusion.' },
  { id: 77, title: 'Speed', year: 1994, genre: 'action', rating: 7.2, poster: '🎬', description: 'A young police officer must prevent a bomb exploding aboard a city bus by keeping its speed above 50 mph.' },
  { id: 78, title: 'Toy Story', year: 1995, genre: 'drama', rating: 8.3, poster: '🎬', description: 'A cowboy doll is profoundly threatened and jealous when a new spaceman figure supplants him as top toy in a boy\'s room.' },
  { id: 79, title: 'Se7en', year: 1995, genre: 'thriller', rating: 8.6, poster: '🎬', description: 'Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.' },
  { id: 80, title: 'Heat', year: 1995, genre: 'action', rating: 8.2, poster: '🎬', description: 'A group of professional bank robbers start to feel the heat from police when they unknowingly leave a clue at their latest heist.' },
  { id: 81, title: 'Braveheart', year: 1995, genre: 'action', rating: 8.3, poster: '🎬', description: 'Scottish warrior William Wallace leads his countrymen in a rebellion to free his homeland from the tyranny of King Edward I of England.' },
  { id: 82, title: 'Casino', year: 1995, genre: 'drama', rating: 8.2, poster: '🎬', description: 'A tale of greed, deception, money, power, and murder occur between two best friends: a mafia enforcer and a casino executive.' },
  { id: 83, title: 'The Usual Suspects', year: 1995, genre: 'thriller', rating: 8.5, poster: '🎬', description: 'A sole survivor tells of the twisty events leading up to a horrific gun battle on a boat.' },
  { id: 84, title: 'Fargo', year: 1996, genre: 'thriller', rating: 8.1, poster: '🎬', description: 'Jerry, a small-town Minnesota car salesman is bursting at the seams with debt... but he\'s got a plan.' },
  { id: 85, title: 'Trainspotting', year: 1996, genre: 'drama', rating: 8.1, poster: '🎬', description: 'Renton, deeply immersed in the Edinburgh drug scene, tries to clean up and get out, despite the allure of the drugs and influence of friends.' },
  { id: 86, title: 'The Rock', year: 1996, genre: 'action', rating: 7.4, poster: '🎬', description: 'A mild-mannered chemist and an ex-con must lead the counterstrike when a rogue group of military men, led by a renegade general, threaten a nerve gas attack.' },
  { id: 87, title: 'Independence Day', year: 1996, genre: 'sci-fi', rating: 7.0, poster: '🎬', description: 'The aliens are coming and their goal is to invade and destroy Earth. Fighting superior technology, mankind\'s best weapon is the will to survive.' },
  { id: 88, title: 'Jerry Maguire', year: 1996, genre: 'comedy', rating: 7.3, poster: '🎬', description: 'When a sports agent has a moral epiphany and is fired for expressing it, he decides to put his new philosophy to the test as an independent agent.' },
  { id: 89, title: 'Scream', year: 1996, genre: 'horror', rating: 7.4, poster: '🎬', description: 'A year after the murder of her mother, a teenage girl is terrorized by a new killer, who targets the girl and her friends by using horror films as part of a deadly game.' },
  { id: 90, title: 'Titanic', year: 1997, genre: 'drama', rating: 7.9, poster: '🎬', description: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.' },
  { id: 91, title: 'Good Will Hunting', year: 1997, genre: 'drama', rating: 8.3, poster: '🎬', description: 'Will Hunting, a janitor at M.I.T., has a gift for mathematics, but needs help from a psychologist to find direction in his life.' },
  { id: 92, title: 'L.A. Confidential', year: 1997, genre: 'thriller', rating: 8.2, poster: '🎬', description: 'As corruption grows in 1950s LA, three policemen - one strait-laced, one brutal, and one sleazy - investigate a series of murders with their own brand of justice.' },
  { id: 93, title: 'As Good as It Gets', year: 1997, genre: 'comedy', rating: 7.7, poster: '🎬', description: 'A single mother and waitress, a misanthropic author, and a gay artist form an unlikely friendship after the artist is assaulted in a robbery.' },
  { id: 94, title: 'Men in Black', year: 1997, genre: 'sci-fi', rating: 7.3, poster: '🎬', description: 'A police officer joins a secret organization that polices and monitors extraterrestrial interactions on Earth.' },
  { id: 95, title: 'The Fifth Element', year: 1997, genre: 'sci-fi', rating: 7.7, poster: '🎬', description: 'In the colorful future, a cab driver unwittingly becomes the central figure in the search for a legendary cosmic weapon to keep Evil and Mr. Zorg at bay.' },
  { id: 96, title: 'The Full Monty', year: 1997, genre: 'comedy', rating: 7.2, poster: '🎬', description: 'Six unemployed steel workers form a male striptease act. The women cheer them on to go for "the full monty" - total nudity.' },
  { id: 97, title: 'Boogie Nights', year: 1997, genre: 'drama', rating: 7.9, poster: '🎬', description: 'The story of a young man\'s adventures in the Californian pornography industry of the late 1970s and early 1980s.' },
  { id: 98, title: 'The Big Lebowski', year: 1998, genre: 'comedy', rating: 8.1, poster: '🎬', description: 'Jeff "The Dude" Lebowski, mistaken for a millionaire of the same name, seeks restitution for his ruined rug.' },
  { id: 99, title: 'Lock, Stock and Two Smoking Barrels', year: 1998, genre: 'thriller', rating: 8.2, poster: '🎬', description: 'A botched card game in London triggers four friends, thugs, weed-growers, hard gangsters, loan sharks and debt collectors to collide with each other.' },
  { id: 100, title: 'American History X', year: 1998, genre: 'drama', rating: 8.5, poster: '🎬', description: 'A former neo-nazi skinhead tries to prevent his younger brother from going down the same wrong path that he did.' },
  // { id: 101, ... },
  // { id: 102, ... },
  // ... (all remaining movies commented out) ...
];

const Suggestions = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Movies', icon: '🎬' },
    { id: 'action', name: 'Action', icon: '💥' },
    { id: 'comedy', name: 'Comedy', icon: '😂' },
    { id: 'drama', name: 'Drama', icon: '🎭' },
    { id: 'horror', name: 'Horror', icon: '👻' },
    { id: 'sci-fi', name: 'Sci-Fi', icon: '🚀' },
    { id: 'romance', name: 'Romance', icon: '💕' },
    { id: 'thriller', name: 'Thriller', icon: '😱' }
  ];

  const filteredMovies = movies.filter(movie => {
    const matchesCategory = selectedCategory === 'all' || movie.genre === selectedCategory;
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         movie.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Debug logging
  console.log('Search Query:', searchQuery);
  console.log('Selected Category:', selectedCategory);
  console.log('Filtered Movies Count:', filteredMovies.length);
  console.log('Total Movies Count:', movies.length);

  const handleAddToWatchlist = (movieId) => {
    // Simulate adding to watchlist
    console.log(`Added movie ${movieId} to watchlist`);
    // In a real app, this would make an API call
  };

  return (
    <div className="container">
      <div className="page-header fade-in">
        <h1 className="page-title pixel-text glow">Movie Suggestions</h1>
        <p className="page-subtitle">Discover amazing movies across all genres</p>
      </div>

      <div className="suggestions-content">
        {/* Search and Filter */}
        <div className="filter-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input input"
              autoComplete="off"
            />
            <span className="search-icon">🔍</span>
            {/* Suggestion Box */}
            {searchQuery && (
              <div className="suggestion-box">
                {movies
                  .filter(movie => movie.title.toLowerCase().includes(searchQuery.toLowerCase()))
                  .slice(0, 5)
                  .map(movie => (
                    <div
                      key={movie.id}
                      className="suggestion-item"
                      onClick={() => setSearchQuery(movie.title)}
                    >
                      {movie.title}
                    </div>
                  ))}
                {/* If no suggestions */}
                {movies.filter(movie => movie.title.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                  <div className="suggestion-item no-suggestion">No suggestions found</div>
                )}
              </div>
            )}
          </div>
          {searchQuery && (
            <div className="search-status">
              <p>Searching for: "{searchQuery}" - Found {filteredMovies.length} movies</p>
            </div>
          )}
        </div>

        {/* Categories */}
        <div className="categories-section">
          <h2 className="section-title pixel-text glow">Categories</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Movies Grid */}
        <div className="movies-section">
          <div className="section-header">
            <h2 className="section-title pixel-text glow">
              {selectedCategory === 'all' ? 'All Movies' : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <span className="movies-count">{filteredMovies.length} movies found</span>
          </div>

          {filteredMovies.length > 0 ? (
            <div className="movies-grid">
              {filteredMovies.map((movie) => (
                <div key={movie.id} className="movie-suggestion-card card">
                  <div className="movie-poster-large">
                    {movie.poster}
                  </div>
                  <div className="movie-details">
                    <div className="movie-header">
                      <h3 className="movie-title">{movie.title}</h3>
                      <div className="movie-rating-large">
                        <span className="rating-star">⭐</span>
                        <span className="rating-value">{movie.rating}</span>
                      </div>
                    </div>
                    <div className="movie-meta-large">
                      <span className="movie-year">{movie.year}</span>
                      <span className="movie-genre-badge">
                        {categories.find(c => c.id === movie.genre)?.name}
                      </span>
                    </div>
                    <p className="movie-description">{movie.description}</p>
                    <div className="movie-actions-large">
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleAddToWatchlist(movie.id)}
                      >
                        Add to Watchlist
                      </button>
                      <button className="btn btn-secondary">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No movies found</h3>
              <p>Try adjusting your search or category filter</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Suggestions; 
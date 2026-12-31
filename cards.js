// Original prompts, grouped to make the deck easy to expand.
const cards = [
  ...[
    "A penguin trying to fly", "A dog chasing its tail", "A cat startled by a cucumber",
    "A giraffe drinking from a puddle", "A crab at a disco", "A sleepy sloth waking up",
    "A kangaroo carrying shopping", "A squirrel hiding its nuts", "A flamingo losing its balance",
    "An octopus putting on shoes", "A chicken crossing a busy road", "A duck learning to swim",
    "A sneaky fox in a henhouse", "An elephant trying to be quiet", "A bee looking for a flower",
    "A frog catching a fly", "A monkey peeling a banana", "A dinosaur brushing its teeth",
    "A fish seeing a shark", "A horse trying to use a phone"
  ].map(prompt => ({ category: "Animals", prompt })),
  ...[
    "Trying to open a stubborn jar", "Walking a very enthusiastic dog", "Putting up a tent in the wind",
    "Eating spaghetti on a first date", "Finding a spider in the bath", "Getting gum stuck on your shoe",
    "Taking a selfie with a tall friend", "Trying to catch a runaway hat", "Carrying too many shopping bags",
    "Falling asleep on the bus", "Trying to fold a fitted sheet", "Chasing a ping-pong ball",
    "Squeezing into tight jeans", "Opening an umbrella indoors", "Trying to remove a sticky label",
    "Building a wonky sandcastle", "Treading on a toy brick", "Trying to catch a mosquito",
    "Blowing up a stubborn balloon", "Getting tangled in headphones"
  ].map(prompt => ({ category: "Everyday chaos", prompt })),
  ...[
    "A chef tasting a very spicy soup", "A detective finding a surprising clue", "A magician whose trick goes wrong",
    "A hairdresser with a difficult customer", "A pirate searching for buried treasure", "An astronaut walking on the moon",
    "A lifeguard spotting trouble", "A conductor leading an orchestra", "A waiter carrying too many plates",
    "A gardener pulling up a giant carrot", "A photographer trying to pose a group", "A firefighter rescuing a cat",
    "A barber giving a nervous customer a haircut", "A painter decorating a ceiling", "A dentist inspecting a crocodile's teeth",
    "A teacher trying to quiet a noisy class", "A zookeeper feeding a giraffe", "A baker kneading enormous dough",
    "A football referee making a controversial call", "A pilot in a bumpy plane"
  ].map(prompt => ({ category: "Characters", prompt })),
  ...[
    "Surfing a gigantic wave", "Dancing on a very hot floor", "Skiing down a steep slope",
    "Trying to hula-hoop", "Bowling a ball into the gutter", "Playing air guitar at a concert",
    "Running a race in slow motion", "Juggling invisible oranges", "Trying to ice-skate for the first time",
    "Doing a victory dance", "Riding a roller coaster", "Playing tennis against an invisible opponent",
    "Lifting an impossibly heavy weight", "Scoring the winning goal", "Jumping over puddles",
    "Trying to limbo under a low bar", "Rowing a boat through rough water", "Learning a complicated dance",
    "Playing an invisible drum kit", "Throwing a paper aeroplane"
  ].map(prompt => ({ category: "Actions", prompt })),
  ...[
    "Discovering the floor is lava", "Being chased by a giant snowball", "A robot running out of batteries",
    "Walking through an invisible wall", "Finding a genie in a lamp", "Being blown away by a hurricane",
    "Turning into a werewolf", "Escaping from quicksand", "Waking up as a giant",
    "Flying with a broken superhero cape", "Fighting an invisible dragon", "Being pulled up by a UFO",
    "Tiptoeing past a sleeping giant", "Shrinking smaller and smaller", "Testing a magic wand",
    "Travelling through a time machine", "Riding a very stubborn unicorn", "A ghost trying to scare someone",
    "An alien trying human food", "Running from a swarm of imaginary bees"
  ].map(prompt => ({ category: "Make-believe", prompt })),
  ...[
    "Mr. Brightside – The Killers", "Wonderwall – Oasis", "Don't Look Back in Anger – Oasis",
    "Sweet Caroline – Neil Diamond", "Angels – Robbie Williams", "Let Me Entertain You – Robbie Williams",
    "Wannabe – Spice Girls", "Spice Up Your Life – Spice Girls", "Reach – S Club 7",
    "Don't Stop Movin' – S Club 7", "5, 6, 7, 8 – Steps", "Tragedy – Steps",
    "Never Forget – Take That", "Shine – Take That", "Bohemian Rhapsody – Queen",
    "Don't Stop Me Now – Queen", "We Will Rock You – Queen", "Hey Jude – The Beatles",
    "Yellow Submarine – The Beatles", "I'm Still Standing – Elton John", "Valerie – Amy Winehouse",
    "Someone Like You – Adele", "Shape of You – Ed Sheeran", "Shake It Off – Taylor Swift",
    "Uptown Funk – Mark Ronson", "Dancing On My Own – Calum Scott", "Freed from Desire – Gala",
    "Three Lions (Football's Coming Home)", "Vindaloo – Fat Les", "Is This the Way to Amarillo – Tony Christie",
    "Come On Eileen – Dexys Midnight Runners", "Chelsea Dagger – The Fratellis", "I Predict a Riot – Kaiser Chiefs",
    "Parklife – Blur", "Common People – Pulp", "Our House – Madness",
    "500 Miles – The Proclaimers", "Agadoo – Black Lace", "Never Gonna Give You Up – Rick Astley",
    "Teenage Dirtbag – Wheatus", "Murder on the Dancefloor – Sophie Ellis-Bextor", "Dakota – Stereophonics",
    "Fairytale of New York – The Pogues", "Merry Christmas Everybody – Slade", "Last Christmas – Wham!",
    "The EastEnders theme", "The Coronation Street theme", "The Match of the Day theme",
    "The Doctor Who theme", "The Countdown clock music"
  ].map(prompt => ({ category: "Hum it", prompt })),
  ...[
    "David Attenborough", "Gordon Ramsay", "Mary Berry", "Paul Hollywood", "Claudia Winkleman",
    "Ant and Dec", "Simon Cowell", "Craig Revel Horwood", "Bruce Forsyth", "Alan Carr",
    "Graham Norton", "Stacey Solomon", "Gemma Collins", "Danny Dyer", "Alison Hammond",
    "Rylan Clark", "Jeremy Clarkson", "James May", "Bear Grylls", "Steve Irwin",
    "David Beckham", "Harry Kane", "Gary Lineker", "Tom Daley", "Usain Bolt",
    "Liam Gallagher", "Freddie Mercury", "Mick Jagger", "Adele", "Ed Sheeran",
    "Cheryl", "Robbie Williams", "Michael McIntyre", "Peter Kay", "Miranda Hart",
    "Rowan Atkinson as Mr. Bean", "Del Boy", "David Brent", "Alan Partridge", "Basil Fawlty",
    "Nessa from Gavin & Stacey", "Dot Cotton", "Jim Royle", "Vicky Pollard", "Hyacinth Bucket",
    "Captain Mainwaring", "James Bond", "Hagrid", "Dumbledore", "The King giving his Christmas speech"
  ].map(prompt => ({ category: "Who am I?", prompt })),
  ...[
    "The Great British Bake Off", "Strictly Come Dancing", "I'm a Celebrity... Get Me Out of Here!",
    "Love Island", "The Traitors", "Taskmaster", "Gogglebox", "Bargain Hunt",
    "Antiques Roadshow", "Countdown", "The Chase", "Pointless",
    "Who Wants to Be a Millionaire?", "Deal or No Deal", "MasterChef", "Dragons' Den",
    "The Apprentice", "Supermarket Sweep", "The Cube", "Robot Wars",
    "Gladiators", "Catchphrase", "Blind Date", "The Generation Game",
    "Come Dine with Me", "DIY SOS", "Grand Designs", "Homes Under the Hammer",
    "Blue Peter", "Teletubbies", "Postman Pat", "Bob the Builder",
    "Wallace & Gromit", "Peppa Pig", "Only Fools and Horses", "Fawlty Towers",
    "Blackadder", "The Vicar of Dibley", "The Royle Family", "The Office",
    "Gavin & Stacey", "The Inbetweeners", "Peep Show", "Fleabag",
    "Doctor Who", "Sherlock", "Downton Abbey", "Paddington",
    "Harry Potter", "Love Actually"
  ].map(prompt => ({ category: "TV & film", prompt }))
];

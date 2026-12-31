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
  ].map(prompt => ({ category: "Make-believe", prompt }))
];

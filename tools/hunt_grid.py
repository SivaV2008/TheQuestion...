import random, json

WORDS = """
ace ache aches acre act acts add ado ads age aged ages ago aid aids ail aim aims air airs ale all
ally alms alone also alto amen amid amp amps ant ants any ape apes apt arc arch arcs are area arena
arid arm arms army art arts ash ask asks asp ate atom atoms aunt auto autos awe axe aye bad bag bags
bail bait bake bald bale ball balm ban band bane bang bank bans bar bare barge bark barn bars base
bash basin bask bass bat bath bats bay bays bead beam bean bear beard beast beat bed beds bee been
beer bees beg begs bell belt bend bent berm best bet bets bias bid bids big bike bile bill bin bind
bins bird bit bite bits blame bland blank blast bled blend bless blew blind blink blot blow blue
blues blunt blur boar board boast boat bob bode body bog boil bold bolt bomb bond bone bones bony
book boom boon boost boot bore born both bout bow bowl box boy boys brag braid brain bran brand
brash brass brave bread break bred brew brick bride brief brim brine bring brink brisk broad broil
broke brook broom broth brown brush bud buds bug bugs build built bulb bulk bull bump bun bunk buns
burn burnt burst bus bush bust busy but buy buzz cab cabin cable cafe cage cake calm came camp can
cane canoe cap cape caps car card care cargo carol carp cars cart case cash cask cast cat cats
cause cave cease cedar cell cent chain chair chalk champ chant chaos chap charm chart chase chasm
cheap cheat check cheek cheer chef chess chest chew chick chief child chill chime chin chip chirp
choir chop chord chore chose chunk churn cider cigar cinch circa cite city civic claim clam clamp
clan clap clash clasp class claw clay clean clear cleat clerk click cliff climb cling clink clip
cloak clock clone close cloth cloud clove clown club clue coal coast coat coax cob cod code coil
coin cold colt comb come comet comic cone cook cool cope copy coral cord core cork corn cost cosy
cot couch cough could count court cove cover cow crab crack craft cramp crane crank crash crate
crave crawl craze crazy creak cream creed creek creep crept crest crew crib crime crisp croak crock
crook crop cross crowd crown crude cruel crumb crush crust cry cub cube cuff cult cup curb curd cure
curl curse curve cut cute cyan dab dad daily dairy daisy dam dame damp dance dandy dare dark dart
dash data date dawn day days dead deal dealt dean dear death debt debut decal decay decoy deed deem
deep deer delay dell delta demo den dense dent deny depot depth derby desk deter dial diary dice
diet dig digit dim dime din dine dingy dirt dirty disc dish disk ditch dive dock dodge doe dog dogs
doll dome done donor doom door dope dorm dose dot doubt dough dove down dozen drab draft drag drain
drake drama drank drape draw drawn dread dream dress dried drift drill drink drip drive droll drone
drool droop drop drove drown drug drum drunk dry dual duck duct dude due duel duet dug duke dull
dumb dump dune dunk duo dusk dust duty dwarf dwell dye each eager eagle ear earl early earn earth
ease east easy eat eaten eats ebb echo edge edgy edit eel egg ego eight elbow elder elect elf elite
elk elm else email ember empty end ends enemy enjoy enter entry equal equip era erase error erupt
essay euro even event ever every evict evil exact exam exert exile exist exit expel extra eye eyes
fable face fact fade fail faint fair faith fake fall false fame fan fancy fang far fare farm fast
fat fate fault fear feast feat fed fee feed feel feet fell felt fence fern ferry fetch fever few
fiber field fiend fiery fifth fifty fig fight file fill film filth final finch find fine finer fir
fire firm first fish fist fit five fix flag flail flake flame flank flap flare flash flask flat flaw
flea fled flee fleet flesh flew flex flick flier fling flint flip float flock flood floor flop flour
flow flown fluid fluke flung flush flute foam focus fog foil fold folk fond font food fool foot for
force ford fork form fort forty forum found four fox foyer frail frame fraud fray free fresh fried
frill fringe frog from front frost froth frown froze fruit fry fudge fuel full fume fund fungi funny
fur fury fuse fuss fuzzy gain gait gala game gang gap gape garb gas gash gasp gate gauge gave gaze
gear gem gene genre gents germ get ghost giant gift gig gill gilt girl give given glad glade gland
glare glass glaze gleam glean glee glide glint gloat globe gloom glory gloss glove glow glue gnome
goal goat gold golf gone gong good goose gorge gown grab grace grade graft grain gram grand grant
grape graph grasp grass grate grave gravy gray graze great greed green greet grew grid grief grill
grim grin grind grip grit groan groin groom grope gross group grove growl grown gruff grunt guard
guess guest guide guild guilt guise gulf gull gulp gum gun gust gut guy gym habit hail hair half
hall halt ham hand handy hang happy harbor hard hare harm harp harsh hash haste hasty hat hatch hate
haul have haven havoc hawk hay hazel hazy head heal heap hear heard heart heat heave heavy hedge
heed heel hefty heir held helm help hem hen herb herd here hero hers hid hide high hike hill hilt
hind hinge hint hip hire hiss hit hive hoax hobby hoist hold hole holly home honey honor hood hoof
hook hoop hop hope horn horse hose host hot hotel hound hour house hover howl hub hue huge hull hum
humid hump hunch hung hunt hurl hurry hurt hush hut hymn ice icon icy idea ideal idle idol ill image
imply inch index inert infer ink inlet inner input intro iron irony issue item ivory jade jail jam
jar jaw jazz jeans jelly jest jet jewel job jog join joint joke jolly jolt joy judge juice july jump
june junk juror just keel keen keep kept kettle key kick kid kiln kin kind king kiosk kiss kit kite
knack knee kneel knelt knew knife knit knob knock knot know known koala lab label labor lace lack
lad ladle lady laid lair lake lamb lame lamp lance land lane lap lapse large lark laser lash last
latch late later laugh lava lawn layer lazy lead leaf leak lean leap learn lease leash least leave
led ledge leech leek left leg legal lemon lend length lens lent less lesson let level lever liar
libel lick lid lie life lift light like lilac lily limb lime limit limp line linen link lint lion
lip liquid list lit live liver load loaf loan lobby local lock lodge loft log logic loin lone long
look loom loop loose loot lord lore lose loss lost lot loud lounge love low lower loyal luck lucky
lull lump lunar lunch lung lure lurk lush lute lying lyric mace mad made magic maid mail main maize
major make male mall malt mamma man mane mango mania manor many map maple march mare marsh mart mash
mask mason mast match mate math matte maul maybe mayor maze mead meal mean meant meat medal media
meet melon melt memo men mend menu mercy mere merge merit merry mesh mess metal meter mice midst
might mild mile milk mill mimic mind mine mingle mink minor mint minus mirth miser miss mist mix
moan moat mob mock mode model moist mold mole molt mom money monk month mood moon moor moose mop
moral more morn moss most motel moth motif motor mound mount mourn mouse mouth move movie mow much
mud mug mule mull mumps mural muse mush music musk must mute mutt myth nail name nap nasal nasty
nave navy near neat neck need needy neon nerve nest net never new newly news next nice niche nick
night nine ninth nip noble node noise noisy none noon norm north nose notch note noun novel now
nudge null numb nurse nut oak oar oasis oat oath obese obey oboe occur ocean odd ode odor off offer
often oil oily okay old olive omen omit once one onion only onset onto open opera opt option oral
orbit orchid order organ other otter ought ounce our oust out outer oval oven over owe owl own oxen
pace pack pact pad page paid pail pain paint pair pale palm pan panel panic pant paper parade parch
pardon pare park parka parrot parse part party pass past paste pat patch path patio patio pause pave
paw pawn pay peace peach peak pear pearl pedal peel peer peg pelt pen penny pepper perch peril perk
pest pet petal phase phone photo piano pick picnic piece pier pig pike pile pill pilot pin pinch
pine pink pint pious pipe pit pitch pity pivot pixel place plaid plain plan plane plank plant plate
play plaza plea plead pleat pledge plot plow pluck plug plum plume plump plunge plus poach pocket
pod poem poet point poise poke polar pole polish poll polo pond pony pool poor pop porch pore pork
port pose posh post pot pouch pound pour pout power prank pray press price prick pride prime print
prior prism prize probe prod prom prone prong proof prop prose proud prove prowl prune pry pub
puddle puff pull pulp pulse pump punch punt pup pure purge purse push put putt quack quail quaint
quake quart queen query quest queue quick quiet quill quilt quirk quit quite quiz quota quote rabbit
race rack radar radio raft rag rage raid rail rain raise rake rally ramp ran ranch range rank rant
rapid rare rash rat rate ratio rave raw ray razor reach react read ready real realm reap rear reason
rebel recap recess reck red reed reef reel refer regal reign rein relax relay relic remit renew rent
repay reply rerun reset resin rest retro revel rhyme rib rice rich rid ride ridge rifle rift rig
right rigid rim rind ring rinse riot rip ripe rise risk rite rival river road roam roar roast rob
robe robin robot rock rod rodeo rogue role roll roof room roost root rope rose rosy rot rotor rouge
rough round rouse rout route rove row royal rub ruby rude rug ruin rule rum rung runt rural ruse
rush rust rut rye sack sad safe saga sage said sail saint sake salad sale salon salt same sand sane
sang sank sap sash sat sauce save savor saw say scale scalp scan scant scar scare scarf scene scent
scoff scold scoop scoot scope score scorn scour scout scowl scrap scrub sea seal seam search seat
sect sedan see seed seek seem seen seep seize sell send sense sent serve set seven sew shack shade
shaft shake shale shall shame shape share shark sharp shave shawl shear sheath shed sheep sheer
sheet shelf shell shift shin shine shiny ship shirt shock shoe shone shook shoot shop shore short
shot shout shove show shown shred shrew shrub shrug shun shut shy sick side siege sigh sight sign
silk sill silly silo silt sing sip sir siren sit site six size skate sketch ski skid skiff skill
skim skin skip skirt skull sky slab slack slain slam slant slap slash slate slave sled sleek sleep
sleet slept slice slick slid slide slim slime sling slip slit slogan slope slot sloth slow slug slum
slump slur slush small smart smash smell smelt smile smirk smite smock smoke snack snag snail snake
snap snare snarl sneak sneer snip snob snoop snore snort snout snow snub snug soak soap soar sob
sock soda sofa soft soil sold sole solid solo solve some son song soon soot sore sorry sort soul
sound soup sour south sow space spade span spare spark spawn speak spear speck sped speed spell
spend spent spice spike spill spin spine spiral spire spit spite splash split spoil spoke sponge
spoof spook spool spoon sport spot spout spray spread spree sprig spring sprint spruce spun spur spy
squad squat squid stab stack staff stage stain stair stake stale stalk stall stamp stand star stare
start stash state stay stead steak steal steam steel steep steer stem step stern stew stick stiff
still stilt sting stir stock stoke stole stomp stone stood stool stoop stop store stork storm story
stout stove stow strap straw stray strew strip strive strode stroke stroll strong struck strum stub
stuck stud study stuff stump stun stunt style suave such suds suede sugar suit sulk sum summer sun
sunny super surf surge sushi swam swamp swan swap swarm swat sway swear sweat sweep sweet swell
swept swift swim swine swing swipe swirl swish switch swoop sword swore sworn syrup table tack tact
tag tail take tale talk tall tame tan tank tap tape taper tapir tar tardy tarp tart task taste tax
taxi tea teach teak teal team tear tease tech teem teen tell tempo tempt ten tend tenor tense tent
tenth term tern test text than thank that thaw theft their them theme then there these thick thief
thigh thin thing think third thorn those three threw thrift thrill throb throne throng throw thumb
thump thus tick tidal tide tidy tie tier tiger tight tile till tilt time timid tin tiny tip tire
title toad toast today toe tofu toga toil token told toll tomb tome ton tone tongs tonic took tool
tooth top topic torch torn toss total tote touch tough tour tow towel tower town toxic toy trace
track tract trade trail train trait tramp trap trash tray tread treat tree trek trend trial tribe
trick tried trim trio trip trite troll troop trot trout truce truck true truly trump trunk trust
truth try tub tube tuck tuft tug tulip tumble tuna tune tunic turf turn tusk tutor twang tweak tweed
tweet twice twig twin twirl twist two tying type ugly ulcer umpire uncle under undo unfit union unit
unite unity until upon upper upset urban urge urn usage use used user usher usual utter vague vain
vale valet valid valor value valve van vane vase vast vault veal veer veil vein vend vent venue verb
verge verse very vest vet veto vial vibe vice video view vigil vile vine vinyl viola viper viral
virus visa visit visor vital vivid vocal vogue voice void volt vote vouch vowel voyage wade wafer
wage wagon waist wait wake walk wall waltz wand want ward ware warm warn warp wart wary wash wasp
waste watch water watt wave wax way weak wealth wean wear weary weave web wedge weed week weep weigh
weird welch weld well welt went wept were west wet whack whale wharf what wheat wheel when where
which whiff while whim whine whip whirl whisk white whole whom whoop why wick wide widow width wield
wife wig wild will wilt wince winch wind windy wine wing wink winner wipe wire wiry wise wish wisp
witch with withe witty wives woke wolf woman wonder wood wool word wore work world worm worn worry
worse worst worth would wound wove wrap wrath wreck wren wrest wring wrist write wrong wrote wrung
yacht yard yarn yawn year yeast yell yelp yes yet yield yoga yoke yolk you young your youth zeal
zebra zero zest zinc zone zoom
""".split()

WORDS = sorted(set(w.upper() for w in WORDS if len(w) >= 3))

TARGETS = ["SAMMY", "DUO", "BEST", "PHONK"]
W = H = 4

def nbrs(r, c):
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            if dr or dc:
                nr, nc = r + dr, c + dc
                if 0 <= nr < H and 0 <= nc < W:
                    yield (nr, nc)

def try_place(grid, word):
    """place word as a self-avoiding path; cells may be reused across words
    if letters agree. returns path or None."""
    cells = [(r, c) for r in range(H) for c in range(W)]
    random.shuffle(cells)

    def go(idx, path):
        r, c = path[-1]
        cur = grid[r][c]
        if cur is not None and cur != word[idx]:
            return None
        prev = cur
        grid[r][c] = word[idx]
        if idx == len(word) - 1:
            return list(path)
        options = [n for n in nbrs(r, c) if n not in path]
        random.shuffle(options)
        for n in options:
            got = go(idx + 1, path + [n])
            if got:
                return got
        grid[r][c] = prev
        return None

    for s in cells:
        got = go(0, [s])
        if got:
            return got
    return None

def find_all(grid):
    pref = set()
    for w in WORDS:
        for i in range(1, len(w) + 1):
            pref.add(w[:i])
    found = {}

    def walk(path, s):
        if s not in pref:
            return
        if len(s) >= 3 and s in WORDSET:
            found[s] = list(path)
        r, c = path[-1]
        for n in nbrs(r, c):
            if n not in path:
                walk(path + [n], s + grid[n[0]][n[1]])

    for r in range(H):
        for c in range(W):
            walk([(r, c)], grid[r][c])
    return found

WORDSET = set(WORDS)
VOWELS = "AEIOUAEIOUE"
CONS = "RSTLNDCMPGHBFKWVY"

best = None
for _ in range(6000):
    grid = [[None] * W for _ in range(H)]
    paths = {}
    ok = True
    for t in sorted(TARGETS, key=len, reverse=True):
        p = try_place(grid, t)
        if not p:
            ok = False
            break
        paths[t] = p
    if not ok:
        continue
    blanks = [(r, c) for r in range(H) for c in range(W) if grid[r][c] is None]
    for (r, c) in blanks:
        grid[r][c] = random.choice(VOWELS if random.random() < 0.42 else CONS)
    found = find_all(grid)
    score = len(found)
    if all(t in found or t not in WORDSET for t in TARGETS):
        if best is None or score > best[0]:
            best = (score, [row[:] for row in grid], paths, found)

score, grid, paths, found = best
print("grid:")
for row in grid:
    print("  " + " ".join(row))
print("bonus words found:", score)
print(sorted(found, key=lambda w: (-len(w), w))[:40])

data = {
    "cols": W, "rows": H,
    "grid": ["".join(r) for r in grid],
    "targets": TARGETS,
    "targetPaths": {k: [[r, c] for r, c in v] for k, v in paths.items()},
    "bonus": sorted(set(found) - set(TARGETS)),
}
with open("C:/Users/uvadr/AppData/Local/Temp/claude/s/076996209065/scratchpad/gen/hunt.json", "w") as f:
    json.dump(data, f, indent=1)
print("written")

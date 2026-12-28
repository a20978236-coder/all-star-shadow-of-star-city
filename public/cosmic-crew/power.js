/* Shapes a power can take, drawn as little block pictures. Letters are colours: see PAL. 1 and 2 are the hero's own power colours. */
window.POWER_ICONS=(()=>{
const R=`
flame|flame,flames
....1....
...11....
...111...
..1121.1.
.1122111.
.1222211.
.1222221.
..12221..
...111...
snow|snowflake,snowflakes
....1....
.1..1..1.
..1.1.1..
...121...
111222111
...121...
..1.1.1..
.1..1..1.
....1....
drop|drop,drops
....1....
...11....
...111...
..1121...
..11211..
.1112111.
.1111111.
..11111..
...111...
bolt|lightning bolt,lightning bolts
.....111.
....122..
...122...
..122....
.1222221.
....221..
...221...
..221....
..1......
leaf|leaf,leaves
......gg.
...ggggg.
..ggfggg.
.gggfgg..
.ggfggg..
.gfggg...
.fggg....
.f.......
f........
rock|rock,rocks
...ddd...
..dsssd..
.dsssdsd.
.dssddsd.
dsssssssd
dsdsssdsd
.ddddddd.
gem|gem,gems
..11111..
.1122211.
112222211
.1122211.
..11211..
...111...
....1....
sun|sun,suns
....y....
.y..y..y.
..yoooy..
..oyyyo..
yyoyyyoyy
..oyyyo..
..yoooy..
.y..y..y.
....y....
moon|moon,moons
...uuu
..uuu.
.uuu..
.uuu..
.uuu..
.uuuu.
..uuuu
...uu.
star|star,stars
....1....
....1....
...121...
111222111
.1122211.
..12221..
..11211..
.11...11.
.1.....1.
cloud|cloud,clouds
...ww....
..wwwww..
.wwwwwww.
wwwwwwwww
wswwwswww
.sssssss.
flower|flower,flowers
...mm...
.mmmmmm.
.mmyymm.
.mmyymm.
.mmmmmm.
...mm.g.
....fgg.
....f...
....f...
tree|tree,trees
...ggg...
..ggggg..
.gggfggg.
.ggfgggg.
.ggggfgg.
..ggggg..
....t....
....t....
...ttt...
mushroom|mushroom,mushrooms
...rrr...
..rrwrr..
.rwrrrwr.
rrrrwrrrr
.hhhhhhh.
...hhh...
...hhh...
..hhhhh..
wolf|wolf,wolves
.......s.s.
.......sss.
s......syss
ss....ssssk
.ssssssssd.
..sssssww..
..ssssss...
..s.s..s.s.
..d.d..d.d.
dog|dog,dogs
.......t...
......ttht.
t.....tkhhk
t....tthhh.
.tttttttt..
..tttttth..
..tttttt...
..t.t..t.t.
..h.h..h.h.
cat|cat,cats
.......o.o.
o......ooo.
o......oyok
.o....ooooo
..ooooooww.
..otootoo..
..oooooo...
..o.o.o.o..
..w.w.w.w..
lion|lion,lions
......ooo..
.....ooooo.
u....ouukuu
.u...ouuuuk
.uuuuouuuo.
..uuuuooo..
..uuuuuu...
..u.u..u.u.
..u.u..u.u.
dragon|dragon,dragons
....3...3.2
...31..31.2
..311.31111
.3111311y11
.1111111111
..11111..r.
1..11111...
11.1111....
.11.1.1....
bird|bird,birds
..1.........
.111........
..1111...11.
..211111112w
...1111111.y
.1111111....
11.1222.....
1...y.y.....
bat|bat,bats
p....p....p
pp..ppp..pp
ppprpprpppp
ppppppppppp
.pp.ppp.pp.
..p..p..p..
snake|snake,snakes
.......ggg..
......ggkgg.
......gggrrr
..gg..gg....
.gfgg.gg....
gg..gfgg....
g....gg.....
shark|shark,sharks
....b......
...bb......
b.bbbbbbb..
bbbbbbbbkbb
bbbbbbbbbbb
b.wwwwwwrw.
...b.......
fish|fish,fish
......o.....
.o..oooooo..
.oo.owooooo.
..ooowoooko.
.oo.owooooo.
.o..oooooo..
......o.....
whale|whale,whales
.......c.c.
........c..
b....bbbbb.
bb..bbbbbbb
.bbbbbbbkbb
..bbbbwwwww
...bbwwwww.
octopus|octopus,octopuses
...ppp...
..ppppp..
.ppppppp.
.pwkpwkp.
.ppppppp.
.ppppppp.
p.p.p.p.p
p.p.p.p.p
.p..p..p.
crab|crab,crabs
r........r
rr......rr
.r.w..w.r.
.rrkrrkrr.
rrrrrrrrrr
.rrrrrrrr.
r.r.rr.r.r
spider|spider,spiders
k..k...k..k
.k..k.k..k.
..k.ddd.k..
...ddddd...
.kkdrdrdkk.
...ddddd...
..k.ddd.k..
.k..k.k..k.
bee|bee,bees
...ww......
...wwww....
..ykyky.k..
kykykykyy..
..ykykyky..
...ykyk....
butterfly|butterfly,butterflies
.11.....11.
1221.k.1221
1222kkk2221
.122.k.221.
..11.k.11..
.122.k.221.
.12..k..21.
bear|bear,bears
......tt.t.
......tttt.
.ttttttttkt
tttttttttTk
tttttttttt.
ttttttttt..
.tt.tt.tt..
.TT.TT.TT..
horse|horse,horses
........tt.
.......ttt.
......Ttktt
T....TTtttt
Ttttttttt..
.ttttttt...
.tttttt....
.t.t.t.t...
.k.k.k.k...
unicorn|unicorn,unicorns
.........u.
.......wwu.
......mwwww
m....mmwkww
mwwwwpww...
.wwwwwww...
.wwwwww....
.w.w.w.w...
.p.p.p.p...
frog|frog,frogs
.....ww.ww.
.....wkgwk.
.gggggggggg
gggggggrrrr
gggggggggg.
gg.gggg.gg.
ggg....ggg.
dino|dinosaur,dinosaurs
......gggg.
......gkggg
......ggggg
g.....gww..
gg...ggg...
ggggggggg..
.gggggg....
..gggg.....
..gg.gg....
rabbit|rabbit,rabbits
......w.w.
......l.l.
......www.
.....wwkw.
w.wwwwwwl.
wwwwwwww..
.wwwwww...
.ww..ww...
monkey|monkey,monkeys
...ttt...
..ttttt..
.thhthht.
tthkhkhtt
tthhhhhtt
.thrrrht.
..thhht..
...ttt...
elephant|elephant,elephants
.....sssss..
.....sskss..
.sssssssssw.
ssssssss.s..
sssssssd.s..
ssssssss.ss.
.ss..ss.....
.dd..dd.....
turtle|turtle,turtles
....ggg....
...gfgfg...
..gfgfgfgoo
.ggggggggok
..oooooooo.
..oo...oo..
chicken|chicken,chickens
......rr.
w.....ww.
ww...wwkw
wwwwwwwwoo
.wwwwwwr.
.wwwwww..
..wwww...
...o.o...
..oo.oo..
scorpion|scorpion,scorpions
.ooo......
oo.oo.....
o...r...o.o
o......oo.o
oo.oooooooo
.ooooooook.
..o.o.o.o..
ghost|ghost,ghosts
...www...
..wwwww..
.wwwwwww.
.wkkwkkw.
.wkkwkkw.
.wwwwwww.
.wwwwwww.
.wwwwwww.
.w.ww.ww.
skull|skull,skulls
..wwwww..
.wwwwwww.
.wkkwkkw.
.wkkwkkw.
.wwwkwww.
..wwwww..
..wkwkw..
..wwwww..
eye|eye,eyes
...www...
.wwwwwww.
ww11111ww
w11kkk11w
w11kwk11w
ww11111ww
.wwwwwww.
...www...
robot|robot,robots
....r....
....d....
.sssssss.
.sccsccs.
.sssssss.
.sddddds.
..sssss..
s.sssss.s
..ss.ss..
ufo|flying saucer,flying saucers
....ccc....
...cwccc...
..ccccccc..
.sssssssss.
sysrsyssrsy
.sssssssss.
...1.1.1...
alien|alien,aliens
.g.....g.
..g...g..
..ggggg..
.ggggggg.
.gkkgkkg.
.gkkgkkg.
..ggggg..
...ggg...
sword|sword,swords
.......ss
......sws
.....sws.
....sws..
.u.sws...
.uuws....
..tuu....
.tt.uu...
tt.......
hammer|hammer,hammers
.sssssss.
.sssdsss.
.sssssss.
....t....
....t....
....t....
....t....
....t....
axe|axe,axes
...sst...
.sssst...
.ssssts..
.sssst...
...sst...
.....t...
.....t...
.....t...
bow|bow,arrows
...tt....
.....t.s.
......ts.
rssssssss
......ts.
.....t.s.
...tt....
spear|spear,spears
......sss
......sws
.....tss.
....t....
...t.....
..t......
.t.......
r........
trident|trident,tridents
u..u..u
u..u..u
u..u..u
uuuuuuu
...u...
...u...
...u...
...u...
...u...
shield|shield,shields
.sssssss.
.s11u11s.
.s11u11s.
.suuuuus.
.s11u11s.
.s11u11s.
..s1u1s..
...sus...
....s....
blaster|toy blaster,toy blasters
.ssssss11
1sssssss1
.sss11s11
.ddd.....
.dd......
.dd......
book|book,books
.111.111.
1www1www1
1wdw1wdw1
1www1www1
1wdw1wdw1
1www1www1
.111.111.
pencil|pencil,pencils
.......mm
......sms
.....yys.
....yyo..
...yyo...
..yyo....
.hho.....
.kh......
guitar|guitar,guitars
.......tt
......tt.
.....t...
....t....
..rrt....
.rrkr....
rrkkrr...
rrrrrr...
.rrrr....
note|music note,music notes
...111111
...111111
...1....1
...1....1
...1...21
.121..122
1222..222
.22......
mic|microphone,microphones
...sss...
..sdsds..
..sssss..
..sdsds..
...sss...
...ddd...
....d....
....d....
....d....
heart|heart,hearts
.11...11.
1221.1111
122111111
111111111
.1111111.
..11111..
...111...
....1....
crown|crown,crowns
u...u...u
uu.uuu.uu
uuuuuuuuu
uuruuubuu
uuuuuuuuu
coin|coin,coins
..uuuuu..
.uyyyyyu.
uyyuuuyyu
uyyuyyyyu
uyyuuuyyu
uyyyyuyyu
uyyuuuyyu
.uyyyyyu.
..uuuuu..
key|key,keys
.uuu.....
u...u....
u...uuuuu
u...u.u.u
.uuu.....
clock|clock,clocks
..uuuuu..
.uwwkwwu.
uwwwkwwwu
uwwwkwwwu
uwwwkkkwu
uwwwwwwwu
.uwwwwwu.
..uuuuu..
gear|gear,gears
..s.s.s..
.sssssss.
sss...sss
.ss...ss.
sss...sss
.sssssss.
..s.s.s..
bomb|bomb,bombs
......oy.
.....t...
...ddd...
.ddddddd.
.dwddddd.
ddwdddddd
.ddddddd.
.ddddddd.
...ddd...
rocket|rocket,rockets
....r....
...rrr...
...www...
...wcw...
...www...
..rwwwr..
.rrwwwrr.
...ooo...
....y....
car|car,cars
...rrrr....
..rcrccr...
rrrrrrrrrr.
rrrrrrrrrry
rkkrrrrkkr.
.kk....kk..
ball|ball,balls
..wwwww..
.wwkkkww.
wwwkkkwww
kwwwwwwwk
kkwwwwwkk
wwkwwwkww
.wkkwkkw.
..wwwww..
basketball|basketball,basketballs
..okooo..
.ookookoo
ooookoooo
okookooko
kkkkkkkkk
okookooko
ooookoooo
.ookooko.
..ookoo..
controller|controller,controllers
.ddddddddd.
ddsddddrddd
dsssdddydbd
ddsddddgddd
ddddddddddd
ddd.....ddd
dd.......dd
card|card,cards
.wwwwwww.
.wrwwwww.
.wwwrwww.
.wwrrrww.
.wwrrrww.
.wwwrwww.
.wwwwwrw.
.wwwwwww.
dice|dice,dice
wwwwwwwww
wwkwwwkww
wwwwwwwww
wwwwkwwww
wwwwwwwww
wwkwwwkww
wwwwwwwww
balloon|balloon,balloons
..11111..
.1221111.
.1211111.
.1111111.
..11111..
...111...
....1....
....s....
...s.....
candy|lollipop,lollipops
..mmmmm..
.mwwwwmm.
mmwmmwwmm
mmwmwwmmm
.mmwwmmm.
..mmmmm..
....w....
....w....
....w....
pizza|pizza slice,pizza slices
ttttttttt
tyyyyyyyt
.yryyyry.
.yyyryyy.
..yyyyy..
..yryyy..
...yyy...
...yry...
....y....
burger|burger,burgers
..ooooo..
.ohoohoo.
ooooooooo
ggggggggg
TTTTTTTTT
yyyyyyyyy
.ooooooo.
donut|donut,donuts
..mmmmm..
.mmbmmym.
mmm...mmm
mym...mbm
mmm...mmm
.mbmmymm.
..hhhhh..
icecream|ice cream,ice creams
...lll...
..lllll..
.lllmlll.
.lllllll.
.hhhhhhh.
..hhhhh..
...hhh...
....h....
cake|cake,cakes
....y....
....w....
.mmmmmmm.
.mlmlmlm.
hhhhhhhhh
hlllllllh
hhhhhhhhh
banana|banana,bananas
......T.
......yy
......yy
.....yyy
....yyy.
yyyyyyy.
.yyyyy..
apple|apple,apples
.....t...
....tgg..
.rrrtrrr.
rrrrrrrrr
rwrrrrrrr
rwrrrrrrr
rrrrrrrrr
.rrrrrrr.
..rr.rr..
taco|taco,tacos
...grgg...
..grgrgrg.
.uuuuuuug.
uuuuuuuuur
uuuuuuuuuu
.uuuuuuuu.
fries|fries,fries
y.y.y.y
yyy.yyy
yyyyyyy
ryyyyyr
rrrrrrr
rrryrrr
rrrrrrr
.rrrrr.
bowl|bowl of noodles,bowls of noodles
.y.y.y.y.
yyhyyhyyy
yhyyhyyhy
rrrrrrrrr
rwrrwrrwr
.rrrrrrr.
..rrrrr..
...www...
cookie|cookie,cookies
..ttttt..
.tthtTtt.
thTthhtht
thhhtthTt
tTthhTtht
thhtthhht
.tthTttt.
..ttttt..
cup|cup,cups
......r..
.....r...
..wwwrw..
.wwwwwww.
.r11111r.
.r11111r.
..11111..
..11111..
..wwwww..
cheese|piece of cheese,pieces of cheese
......yy.
....yyyy.
..yyyyyy.
yyyyyyyyy
uuuuuuuuu
yyyuyyyyy
yuyyyyuyy
yyyyuyyyy
egg|egg,eggs
..wwww...
.wwwwwww.
wwwyyywww
wwyywyyww
wwyyyyyww
.wwyyyww.
..wwwwww.
meat|drumstick,drumsticks
.....ttt.
....ttttt
...thtttt
...tttttT
...ttttT.
..sTTTT..
.ss......
sss......
.s.......
fist|fist,fists
.1111111.
113131311
113131311
111111111
.1113331.
.1111111.
..22222..
..22222..
shoe|sneaker,sneakers
..www....
..rrw....
..rrrw...
..rrrrrr.
..rrrrrrr
..wwwwwww
hat|wizard hat,wizard hats
.....1...
....11...
...111...
...121...
..11111..
..11211..
.uuuuuuu.
111111111
umbrella|umbrella,umbrellas
...rrr...
.rrwwwrr.
rrwwwwwrr
rrwwwwwrr
....t....
....t....
....t....
..t.t....
...t.....
brush|paintbrush,paintbrushes
.......tt
......tt.
.....tt..
....ss...
..1ss....
.112.....
1122.....
112......
camera|camera,cameras
..ddd....
ddddddddd
dddsssddy
ddsckcsdd
ddskkksdd
ddsckcsdd
dddsssddd
magnet|magnet,magnets
ss.....ss
rr.....rr
rr.....rr
rr.....rr
rrr...rrr
.rrrrrrr.
..rrrrr..
chain|chain,chains
.ss......
s..s.....
s..ss....
.ss..s...
...s..ss.
....ss..s
.....s..s
......ss.
web|web,webs
w...w...w
.w..w..w.
..wwwww..
..w.w.w..
wwwwwwwww
..w.w.w..
..wwwww..
.w..w..w.
w...w...w
portal|portal,portals
..11111..
.1222221.
122333221
123333321
123333321
122333221
.1222221.
..11111..
tornado|tornado,tornadoes
111111111
.1221122.
..111111.
..12211..
...1111..
...121...
....11...
....1....
skateboard|skateboard,skateboards
r.......r
.rrrrrrr.
..k...k..
plane|plane,planes
.....w.....
w....ww....
ww...www...
wwwwwwwwwbw
.wwwwwwwwww
....www....
...ww......
boat|boat,boats
....w....
....ww...
....www..
....wwww.
....t....
ttttttttt
.ttttttt.
..ttttt..
train|train,trains
.kk.......
.kk..rrrrr
.kk..rccrr
rrrrrrrrrr
rrrrrrrrrr
.kk.kk.kk.
.kk.kk.kk.
scissors|scissors,scissors
.s.....s.
.ss...ss.
..ss.ss..
...sss...
...rrr...
.rr...rr.
r.r...r.r
.r.....r.
poop|poop,poops
....t....
...ttt...
..tttt...
..ttttt..
.tttttt..
.twktwkt.
ttttttttt
tttTTTttt
.ttttttt.
puff|puff,puffs
..11.11..
.1221221.
122222221
.1222221.
122222221
.1221221.
..11.11..
bubble|bubble,bubbles
..11111..
.12...11.
12.....11
1.......1
1.......1
11......1
.1.....1.
..11111..
slime|slime ball,slime
...111...
..11111..
.1121111.
.1wk1wk1.
.1111111.
111111111
111111111
shard|shard,shards
....1....
....2....
...121...
...121...
..11211..
..11211..
...121...
....1....
computer|computer,computers
ddddddddd
dcccccccd
dcwcccccd
dcccccccd
ddddddddd
....d....
..ddddd..
phone|phone,phones
.ddddd.
.dcccd.
.dcmcd.
.dyccd.
.dcccd.
.dcgcd.
.ddddd.
.dd.dd.
chair|chair,chairs
tt......
tt......
tt......
ttttttt.
ttttttt.
tt...tt.
tt...tt.
bulb|light bulb,light bulbs
..yyyyy..
.yywyyyy.
.yyyyyyy.
.yyyyyyy.
..yyyyy..
...sss...
...ddd...
...sss...
wing|wing,feathers
ww.....ww
www...www
wwww.wwww
.wwwwwww.
.www.www.
..w...w..
pumpkin|pumpkin,pumpkins
....f....
.ooofooo.
ooooooooo
okkoookko
ooooooooo
okokokoko
ookkkkkoo
.ooooooo.
snowman|snowman,snowmen
..kkkkk..
..www....
..wkwkw..
..wwoww..
.rrrrrrr.
.wwwkwww.
.wwwwwww.
.wwwkwww.
..wwwww..
teddy|teddy bear,teddy bears
.tt...tt.
.ttttttt.
.tktttkt.
.tthkhtt.
..ttttt..
tthhhhhtt
.thhhhht.
.ttt.ttt.
duck|rubber duck,rubber ducks
.....yyy.
....yyky.
....yyyoo
y..yyyy..
yyyyyyyy.
yyyyyyyy.
.yyyyyy..
brain|brain,brains
..ll.ll..
.lmlmlml.
lmllmllml
llmlmlmll
lmllmllml
.lmlmlml.
...llm...
tooth|tooth,teeth
.wwwwwww.
wwwwwwwww
wwwwwwwww
.wwwwwww.
.www.www.
.ww...ww.
.w.....w.
trophy|trophy,trophies
uuuuuuuuu
u.uuuuu.u
u.uuuuu.u
.uuuuuuu.
..uuuuu..
...uuu...
....u....
..uuuuu..
broom|broom,brooms
........t
.......t.
......t..
.....t...
..uuu....
.uuuu....
uuuuu....
uuuu.....
uu.......
potion|potion,potions
...ttt...
...www...
...w.w...
..w...w..
.w11111w.
.w12111w.
.w11121w.
..wwwww..
planet|planet,planets
...1111....
..112211..2
..111111222
..11111221.
..112222111
2222111111.
22.111111..
....1111...
hand|hand,hands
...1.1...
.1.1.1.1.
.1.1.1.1.
.1111111.
111111111
.1111111.
..11111..
..22222..`;
const PAL={k:'#1b1b22',w:'#f4f6fb',s:'#b6bfcc',d:'#50566a',r:'#e23434',R:'#8a1620',o:'#f08a2c',y:'#ffdc46',g:'#5bcf4e',f:'#2a7a38',b:'#3a78e8',c:'#6fe6ff',n:'#1e2f66',p:'#7c48c8',m:'#ff5fae',l:'#ffc0da',t:'#9a6236',T:'#5c3820',h:'#f0c896',u:'#f2b632'};
const L=[],N={};let cur=null;for(const ln of R.trim().split('\n')){const m=ln.match(/^(\w+)\|(.+),(.+)$/);if(m){cur={k:m[1],one:m[2],many:m[3],g:[]};N[m[1]]=L.length;L.push(cur);}else cur.g.push(ln);}
/* rows become runs, so a picture costs few blocks */
function runs(g){const w=Math.max(...g.map(r=>r.length)),h=g.length,o=[];g.forEach((r,y)=>{let x=0;while(x<r.length){const c=r[x];let n=1;while(x+n<r.length&&r[x+n]===c)n++;if(c!=='.'&&c!==' ')o.push([x+n/2-w/2,h/2-y-.5,n/2,c]);x+=n;}});return{w,h,o};}
for(const i of L)Object.assign(i,runs(i.g));
const FONT={A:'01110 10001 11111 10001 10001',B:'11110 10001 11110 10001 11110',C:'01111 10000 10000 10000 01111',D:'11110 10001 10001 10001 11110',E:'11111 10000 11110 10000 11111',F:'11111 10000 11110 10000 10000',G:'01111 10000 10111 10001 01111',H:'10001 10001 11111 10001 10001',I:'11111 00100 00100 00100 11111',J:'00111 00010 00010 10010 01100',K:'10010 10100 11000 10100 10010',L:'10000 10000 10000 10000 11111',M:'10001 11011 10101 10001 10001',N:'10001 11001 10101 10011 10001',O:'01110 10001 10001 10001 01110',P:'11110 10001 11110 10000 10000',Q:'01110 10001 10101 10010 01101',R:'11110 10001 11110 10010 10001',S:'01111 10000 01110 00001 11110',T:'11111 00100 00100 00100 00100',U:'10001 10001 10001 10001 01110',V:'10001 10001 10001 01010 00100',W:'10001 10001 10101 11011 10001',X:'10001 01010 00100 01010 10001',Y:'10001 01010 00100 00100 00100',Z:'11111 00010 00100 01000 11111',0:'01110 10011 10101 11001 01110',1:'00100 01100 00100 00100 01110',2:'11110 00001 01110 10000 11111',3:'11110 00001 01110 00001 11110',4:'10010 10010 11111 00010 00010',5:'11111 10000 11110 00001 11110',6:'01110 10000 11110 10001 01110',7:'11111 00001 00010 00100 00100',8:'01110 10001 01110 10001 01110',9:'01110 10001 01111 00001 01110'},LET={};
const letter=c=>{c=String(c).toUpperCase();if(!FONT[c])return null;return LET[c]||(LET[c]=Object.assign({k:'let',one:'letter '+c,many:'letters'},runs(FONT[c].split(' ').map(r=>r.replace(/1/g,'1').replace(/0/g,'.')))));};
return{L,N,PAL,runs,letter};})();
/* Any power a player can type becomes four fair moves, one bonus and a fighting style.
   A power is only ever a list of choices from the tables below. The numbers live here, never in the hero,
   so no hero (typed, from Claude, or sent by a friend) can hit harder than the table allows. */
window.POWER=(()=>{
const IC=window.POWER_ICONS;
/* ---------------------------------------------------------------- how a move is delivered: a = STAR, b = SPECIAL, c = AURA BURST, d = ULTIMATE. cd = seconds to recharge */
const SH={a:{
 bolt:{cd:2.0,n:'{W} BLAST',t:'Shoots one big {o} that follows the enemy.'},
 trio:{cd:2.1,n:'TRIPLE {W}',t:'Shoots three {p} at once.'},
 beam:{cd:2.4,n:'{W} BEAM',t:'A straight beam of {m} that goes through enemies.'},
 wave:{cd:2.3,n:'{W} WAVE',t:'A wide wave of {m} that pushes enemies back.'},
 orb:{cd:2.4,n:'{W} BOMB',t:'Throws a {o} that explodes where it lands.'},
 spray:{cd:2.3,n:'{W} SPRAY',t:'Sprays {m} in front of you.'},
 rain:{cd:2.5,n:'{W} RAIN',t:'{M} fall on the enemy from above.'},
 boom:{cd:2.2,n:'FLYING {W}',t:'Throws a {o} that hits, turns around and hits again.'}},
b:{
 erupt:{cd:5.0,n:'RISING {W}',t:'{M} shoot up from the ground under up to five enemies.'},
 cage:{cd:6.0,n:'{W} CAGE',t:'Locks up to three enemies in a cage of {m}, then crushes it.'},
 charge:{cd:5.5,n:'{W} CHARGE',t:'A giant {o} runs through everyone in front of you.'},
 dash:{cd:4.5,n:'{W} STEP',t:'You vanish in {m}, show up next to the enemy and strike.'},
 shield:{cd:12,n:'{W} SHIELD',t:'A shield of {m} takes hits for you for up to 5 seconds.'},
 pull:{cd:6.5,n:'{W} VORTEX',t:'Pulls enemies into one spot and bursts.'},
 heal:{cd:14,n:'HEALING {W}',t:'Heals you a little over 3 seconds and stings enemies close by.'},
 clones:{cd:5.5,n:'{W} CLONES',t:'Three copies of you attack with you.'},
 storm:{cd:6.0,n:'{W} TWISTER',t:'A twister of {m} moves forward and drags enemies along.'},
 slam:{cd:6.0,n:'GIANT {W}',t:'A giant {o} crashes down on the enemy.'},
 stop:{cd:7.0,n:'{W} FREEZE',t:'Everyone close to you stops moving for a moment.'},
 helper:{cd:11,n:'{W} HELPER',t:'A {o} floats next to you for 7 seconds and attacks by itself.'},
 wall:{cd:5.5,n:'{W} WALL',t:'A line of {m} bursts out of the ground in front of you.'},
 charm:{cd:7.0,n:'{W} DAZE',t:'Dazes up to three enemies for 2 seconds.'}},
c:{
 nova:{n:'{W} BURST',t:'{M} explode out from you in every direction.'},
 field:{n:'{W} ZONE',t:'The floor around you fills with {m} for 4 seconds and hurts enemies on it.'},
 rain:{n:'{W} STORM',t:'{M} rain down all around you.'},
 boost:{n:'{W} MODE',t:'For 8 seconds you are faster and hit a bit harder.'}},
d:{
 fall:{n:'SKY {W}',t:'One gigantic {o} falls from the sky.'},
 storm:{n:'{W} HURRICANE',t:'A huge storm of {m} spins around you and gets stronger.'},
 titan:{n:'{W} TITAN',t:'A {o} as tall as a building shows up and smashes everything three times.'},
 hole:{n:'HEART OF {W}',t:'Everything gets pulled into one point, and then it bursts.'},
 swarm:{n:'{W} ARMY',t:'A whole army of {m} flies through your enemies.'}}};
const SL=['a','b','c','d'],SLN=['STAR button','SPECIAL button','Aura burst','Ultimate'];
/* what each hit does. Read only by the game's own code */
const DM={bolt:34,trio:13,beam:10,wave:26,orb:27,spray:7,rain:13,boom:19,erupt:34,cage:[10,38],charge:44,dash:42,shield:24,shHP:60,shT:5,pull:[8,36],heal:8,healHP:26,clones:15,storm:9,slam:54,stop:16,helper:9,wall:32,charm:26,nova:75,field:16,crain:24,boost:35,boostK:1.22,ult:[17,235],ustorm:23,utitan:98,uswarm:25};
const FX=['none','burn','slow','stun','push','drain','poison'],FXT={none:'',burn:'Enemies catch fire.',slow:'Enemies slow down.',stun:'Enemies get stunned for a moment.',push:'Enemies fly back.',drain:'You get a little health back.',poison:'Enemies get poisoned.'};
const PS={none:['No bonus',''],regen:['Heals slowly','When nobody hits you, you slowly heal.'],swift:['Runs faster','You run a bit faster.'],leap:['Jumps higher','You jump a bit higher.'],tough:['Tougher','Hits hurt you a bit less.'],spark:['Recharges faster','Your energy comes back a bit faster.'],drain:['Health from hits','Your hits give you a little health.'],hype:['Faster ultimate','Your ultimate fills up a bit faster.']};
const ST={fist:'Punches and kicks',kick:'Kicks',blade:'Swings a weapon',magic:'Magic hands',claw:'Claws',dance:'Dance moves'};
/* ---------------------------------------------------------------- what it is made of: name | one,many | main colour, second colour | look | shape | effect | a b c d | bonus | style | travel | words */
const EL={},EK=[];`
energy|energy ball,energy|45e3ff,ffffff|orb||none|bolt,slam,nova,fall|hype|fist|0|energy,aura,ki,chi,plasma,power ball,energy ball
fire|fireball,flames|ff6a1a,ffd24a|flame|flame|burn|orb,erupt,nova,fall|spark|fist|0|fire,flame,burn,heat,inferno,blaze,ember,hot,fireball,ignite,pyro,phoenix fire,torch,spicy
lava|lava rock,lava|ff4210,5a1c10|lava|rock|burn|orb,erupt,field,storm|tough|fist|0|lava,magma,volcano,volcanic,molten,eruption
sun|sun,sunlight|ffc02a,fff2b0|glow|sun|burn|beam,slam,nova,fall|regen|magic|0|sun,solar,sunlight,sunshine,daylight,summer,supernova,nova
ice|ice shard,ice|79d8ff,eafcff|shard|snow|slow|trio,stop,rain,titan|tough|fist|0|ice,frost,snow,cold,freeze,frozen,winter,icicle,blizzard,glacier,hail,arctic,cryo,frosty,icy,chill,snowball
water|water ball,water|2f8dff,b0e8ff|blob|drop|push|wave,cage,rain,storm|regen|dance|3|water,ocean,sea,wave,aqua,tsunami,flood,river,hydro,rain,splash,tide,lake,whirlpool,wet,swim,mermaid,pirate
lightning|lightning bolt,lightning|ffe23a,9fd4ff|zap|bolt|stun|beam,dash,rain,storm|swift|fist|1|lightning,electric,electricity,thunder,volt,shock,spark,zap,static,current,storm,battery,electro
wind|gust of wind,wind|bff5e6,8fd8e0|gust|tornado|push|wave,storm,nova,storm|leap|kick|0|wind,air,breeze,gust,hurricane,aero,blow,typhoon,cyclone,weather
earth|boulder,rocks|b07c48,6fae3a|rock|rock|push|orb,wall,nova,fall|tough|fist|0|earth,stone,rock,mountain,ground,boulder,dirt,mud,earthquake,quake,geo,terrain,clay,brick,cave
sand|sand ball,sand|e6bc6c,b98a3c|grain||slow|spray,pull,field,storm|swift|dance|0|sand,desert,dust,sandstorm,quicksand,egypt,mummy,pharaoh,pyramid
metal|steel spike,steel|bcc7d6,6a7686|metal||push|trio,wall,nova,titan|tough|fist|0|metal,iron,steel,silver,chrome,armor,armour,titanium,tank,knight,nail,needle,spike
plant|vine,leaves|4fd04a,b8f06a|leaf|leaf|drain|trio,cage,field,titan|regen|magic|0|plant,nature,leaf,vine,garden,forest,grass,wood,root,jungle,seed,botanical,flora,thorn,cactus,bamboo,green thumb,farm,vegetable
poison|poison ball,poison|a0e020,7a35b8|blob|slime|poison|orb,cage,field,storm|drain|claw|0|poison,toxic,acid,venom,virus,disease,germ,bacteria,sick,plague
light|beam of light,light|ffe9a0,ffffff|glow|star|stun|beam,heal,nova,storm|regen|magic|0|light,holy,angel,angelic,divine,heaven,bright,glow,flash,photon,blessing,sacred,glitter,sparkle,shiny
shadow|shadow ball,shadows|8a4cff,24124a|dark||slow|bolt,dash,field,swarm|swift|kick|0|shadow,dark,darkness,night,shade,evil,demon,demonic,devil,midnight,cursed,curse,gothic,emo
void|void orb,void|9a3cff,ff4ad0|dark|portal|slow|orb,pull,nova,hole|spark|kick|0|void,black hole,blackhole,antimatter,abyss,nothing,nothingness,emptiness,singularity,dark matter
gravity|gravity ball,gravity|7a7cff,cfc4ff|dark||push|orb,pull,field,hole|leap|magic|0|gravity,gravitational,weight,anti gravity,antigravity,mass,crush
time|clock,clocks|ffcf5a,6fe0d0|icon|clock|slow|boom,stop,field,hole|swift|magic|0|time,chrono,clock,time travel,time control,stop time,freeze time,time stop,freezing time,stopping time,rewind,hour,minute,second,watch,past,future,age,temporal
sound|sound wave,music notes|ff5ac8,5ad0ff|icon|note|stun|wave,charm,nova,storm|hype|dance|0|sound,music,sonic,song,voice,scream,sing,singer,singing,loud,noise,melody,beat,bass,dj,rap,rapper,opera,echo,piano,drum,drums,violin,trumpet,flute,saxophone,tuba,kazoo,sound wave,sonic boom
crystal|crystal,crystals|ff7af0,7af0ff|shard|gem|none|trio,shield,nova,fall|tough|magic|0|crystal,gem,diamond,jewel,ruby,sapphire,emerald,amethyst,quartz,prism,crystals
space|star,stars|8fa8ff,ffe08a|star|star|burn|trio,helper,rain,fall|leap|kick|0|space,cosmic,cosmos,galaxy,star,starlight,stellar,meteor,asteroid,comet,universe,astronaut,constellation,nebula,orbit,shooting star,zodiac
moon|moon,moonlight|f2e3a0,8a7cff|icon|moon|slow|boom,slam,nova,fall|leap|kick|0|moon,lunar,moonlight,crescent,eclipse,full moon
mind|mind wave,thoughts|ff6ad8,9a7cff|ring|brain|stun|wave,charm,nova,hole|spark|magic|0|mind,psychic,telekinesis,telekinetic,telepathy,telepathic,brain,think,thought,mental,mind control,mind reading,hypnosis,hypnotize,hypnotise,psycho,esp,smart,genius,intelligence,iq
spirit|spirit,spirits|8ffce0,d8c8ff|wisp|ghost|drain|trio,dash,field,swarm|drain|dance|4|spirit,ghost,soul,phantom,haunt,haunted,ghostly,poltergeist,ancestor,afterlife,halloween,undead,zombie
blood|blood blade,blood|e01830,ff8a94|blob|drop|drain|trio,pull,field,swarm|drain|claw|1|blood,vampire,vampiric,blood manipulation,dracula
bone|bone,bones|f2ead6,9a6cff|bone|skull|none|spray,cage,nova,titan|tough|claw|4|bone,skeleton,bones,necromancer,necromancy,grave,reaper,grim reaper
magic|magic star,magic|b06bff,ffd24a|star|hat|stun|orb,charm,nova,storm|spark|magic|0|magic,wizard,spell,witch,sorcerer,sorcery,mage,enchant,magical,arcane,wand,fairy,pixie dust,alchemy,rune,mystic,genie,wish,witchcraft,summoner
love|heart,hearts|ff5a90,ffc0d8|icon|heart|stun|trio,charm,field,swarm|regen|dance|0|love,heart,friendship,kindness,kind,romance,kiss,hug,friend,happy,happiness,joy,smile,peace,caring,cute,cuteness,charm,beauty,beautiful,pretty,makeup
luck|lucky dice,lucky dice|35d07a,ffd24a|icon|dice|stun|trio,charm,rain,fall|hype|kick|0|luck,lucky,chance,casino,clover,gamble,random,probability,fortune,jackpot
dream|dream cloud,dreams|8a8cff,ffc0f0|icon|cloud|slow|orb,stop,field,hole|regen|dance|0|dream,sleep,sleepy,nightmare,bed,pillow,nap,imagination,illusion,lucid
paint|paint splat,paint|ff4a8a,3ad0ff|paint|brush|slow|spray,helper,rain,titan|hype|magic|0|paint,ink,art,draw,drawing,color,colour,colors,artist,painting,crayon,marker,cartoon,comic,animation,sketch,anything i draw
food|snack,snacks|ff8ac0,ffe08a|icon|candy|slow|trio,cage,rain,fall|regen|fist|4|food,eat,eating,cook,cooking,chef,snack,sugar,sweet,dessert,hungry,kitchen,lunch,dinner,breakfast,meal,delicious,sauce,ketchup,hot sauce,cheese,noodle,ramen,spaghetti,pasta,sushi,chocolate,soda,milk,juice,coffee,tea,bread,egg,bacon,meat,steak,soup,rice,popcorn,pancake,waffle,cereal,chips,hot dog,sandwich
bubble|bubble,bubbles|9fe6ff,ffc8f0|bubble|bubble|slow|spray,cage,field,swarm|leap|dance|0|bubble,soap,foam,bath,shower,gum,bubblegum,bubble gum
slime|slime ball,slime|6ae04a,d0ff9a|blob|slime|slow|orb,cage,field,fall|tough|fist|0|slime,goo,gooey,jelly,sticky,glue,goop,ooze,sludge,honey,syrup,jello,snot,booger,stretch,stretchy,elastic,rubber,rubbery
smoke|cloud of smoke,smoke|b4b8c8,6a7088|puff|puff|slow|orb,dash,field,storm|swift|kick|0|smoke,gas,fog,mist,steam,vapor,ninja,ninjutsu,fart,stink,stinky,smell,smelly,burp,invisible gas
tech|laser,lasers|35f0ff,ff4a6a|laser|robot|stun|beam,helper,nova,storm|spark|fist|0|tech,technology,laser,machine,cyber,computer,hologram,hacker,hacking,code,coding,programming,digital,cyborg,android,nano,nanobots,gadget,inventor,engineer,internet,wifi,ai,neon,drone,satellite,lazer
magnet|magnet,magnets|ff3a4a,c8d0dc|metal|magnet|slow|boom,pull,field,hole|spark|magic|0|magnet,magnetic,magnetism,attract,polarity
web|web,webs|f0f4ff,b8c0d8|string|web|slow|trio,cage,field,titan|leap|kick|0|web,string,thread,rope,chain,silk,yarn,wire,puppet,puppets,sew,hair,whip,lasso,ribbon,tape,cloth,fabric,scarf
mirror|mirror,mirrors|dfe8ff,8fb0ff|pane||none|trio,clones,nova,swarm|tough|dance|5|mirror,glass,reflection,reflect,window
portal|portal,portals|ff9a2e,3aa0ff|ring|portal|none|bolt,dash,nova,hole|swift|kick|0|portal,teleport,teleportation,teleporting,dimension,dimensional,multiverse,warp,wormhole,blink,interdimensional
rainbow|rainbow,rainbows|ff5a7a,5ad0ff|rainbow||stun|beam,heal,nova,storm|regen|dance|3|rainbow,rainbows,pride
strength|fist,fists|ff8a3a,ffd8a8|icon|fist|push|bolt,slam,nova,titan|tough|fist|0|strength,muscle,strong,power punch,punch,super strength,buff,hulk,gym,boxing,boxer,wrestling,wrestler,fighting,martial arts,karate,kung fu,smash,bodybuilder
speed|speed blast,speed|ffe23a,ff5a2e|streak||none|trio,dash,boost,swarm|swift|kick|1|speed,fast,quick,super speed,run,running,runner,velocity,flash speed,sprint,rush
beast|wolf,beasts|d08a44,ffe0a0|claw|wolf|none|trio,charge,boost,titan|swift|claw|4|animal,beast,animals,creature,monster,zoo,wild,pet,pets,shapeshift into animals,claw,claws,fang,fangs,roar,werewolf
boom|bomb,bombs|ff7a1a,ffd24a|icon|bomb|burn|orb,wall,rain,fall|hype|fist|0|explosion,explode,bomb,dynamite,grenade,tnt,blast,firework,fireworks,missile,cannon,nuke
gold|gold coin,gold coins|ffc83a,fff0a0|icon|coin|none|spray,wall,rain,fall|hype|fist|0|gold,golden,money,cash,rich,coin,treasure,dollar,wealth,king,queen,royal,midas
game|pixel block,pixels|5af06a,ff4ad0|pixel|controller|none|spray,helper,boost,titan|hype|fist|0|game,pixel,video game,gaming,gamer,arcade,video games,8 bit,8bit,block,blocks,cube,cubes,build,building,construct,construction,builder,lego
sport|ball,balls|ff9a3a,ffffff|icon|ball|push|boom,wall,rain,fall|leap|kick|0|sport,sports,ball,football,soccer,baseball,tennis,volleyball,hockey,golf,bowling,goal,kick
thing|block,blocks|45e3ff,ffffff|icon||none|trio,slam,rain,fall|hype|fist|4|object,objects,thing,stuff,item,items,toy,toys
copy|copy of you,copies|45e3ff,c0a0ff|glow||none|trio,clones,field,swarm|swift|kick|0|clone,copy,duplicate,copies,multiply,clones,cloning,duplication,twin,army of me
life|healing light,healing light|7affa0,ffffff|glow|heart|none|orb,heal,field,storm|regen|magic|0|heal,healing,life,health,doctor,medic,cure,regeneration,regenerate,nurse,medicine
unseen|unseen strike,shimmer|cfe4ff,7f98c8|wisp|eye|none|bolt,dash,field,swarm|swift|kick|0|invisible,invisibility,stealth,camouflage,hidden,hide,unseen,sneaky,spy,sneak,disappear,vanish,phase,phasing,intangible
size|giant fist,shockwaves|ffb04a,fff0c0|ring|fist|push|orb,slam,boost,titan|tough|fist|0|giant,grow,big,huge,size,shrink,tiny,gigantic,growth,enormous,small,size changing,colossal
shift|shifting shape,shapes|5ae0c0,b06bff|glow|eye|none|bolt,charge,boost,titan|swift|claw|0|shapeshift,transform,shapeshifting,transformation,morph,shape shift,shapeshifter,shape shifting,turn into,change shape,become
weapon|sword,swords|dfe8ff,45e3ff|icon|sword|none|trio,slam,rain,swarm|spark|blade|0|weapon,weapons,samurai,warrior,swordsman,arsenal
dance|dance step,music notes|ff5ac8,ffe23a|icon|note|stun|wave,charm,nova,storm|hype|dance|0|dance,dancing,dancer,ballet,breakdance,disco,party,hip hop,kpop,k pop
word|book,letters|4a90ff,ffe08a|icon|book|stun|trio,charm,rain,fall|spark|magic|0|word,words,letter,letters,math,number,numbers,knowledge,book,books,reading,writing,school,teacher,homework,history,science,language,paper,story,stories,library,alphabet,geometry,spelling,study,chemistry
fear|scary face,fears|b01840,3a1030|icon|skull|slow|wave,charm,field,titan|drain|claw|4|fear,scary,horror,terror,spooky,creepy,phobia,scare,clown
nuke|atom,radiation|a8ff3a,ffe23a|glow||poison|beam,erupt,field,storm|spark|fist|0|nuclear,radiation,radioactive,atomic,atom,uranium,reactor,gamma
fly|wing,feathers|ffffff,9fd4ff|icon|wing|push|trio,storm,nova,swarm|leap|kick|0|fly,flying,wings,wing,feather,flight,levitate,levitation,float,floating,hover,jetpack
guard|shield,shields|5aa8ff,ffd24a|icon|shield|push|boom,shield,nova,fall|tough|fist|0|shield,protect,protection,force field,forcefield,defend,defense,defence,guard,barrier,block attacks,armored,guardian
chaos|chaos orb,chaos|ff2a6a,8a35ff|rainbow||stun|orb,pull,nova,hole|spark|kick|0|chaos,reality,destruction,destroy,destroyer,entropy,glitch,karma,order,balance,yin yang
`.trim().split('\n').forEach(l=>{const[k,nm,c,look,ic,fx,sh,ps,st,tv,w]=l.split('|');EL[k]={k,one:nm.split(',')[0],many:nm.split(',')[1],c:c.split(',').map(v=>'#'+v),look,ic,fx,sh:sh.split(','),ps,st,tv:+tv,w:w.split(',')};EK.push(k);});
/* names that sound better than the plain word */
const NM={fire:'FLAME',lava:'LAVA',sun:'SOLAR',plant:'VINE',mind:'MIND',boom:'BOMB',tech:'LASER',strength:'POWER FIST',size:'GIANT FIST',thing:'POWER',copy:'COPY',life:'LIFE',unseen:'UNSEEN',shift:'SHIFTING',word:'WORD',fly:'WING',guard:'SHIELD',nuke:'ATOMIC',weapon:'BLADE',beast:'BEAST',space:'STAR',sport:'BALL',game:'PIXEL',gold:'GOLD',earth:'STONE'};
/* more words for the pictures, and what each picture is made of when nothing else is named */
const IW={wolf:'wolf,husky,fox,coyote,hyena',dog:'dog,puppy,doggo,bulldog,pitbull',cat:'cat,kitten,kitty,tiger,panther,cheetah,leopard,jaguar,catgirl',lion:'lion,lioness',dragon:'dragon,wyvern,drake',bird:'bird,eagle,hawk,falcon,crow,raven,owl,parrot,phoenix,pigeon',bat:'bat,bats',snake:'snake,serpent,cobra,python,viper,worm',shark:'shark,megalodon,piranha',fish:'fish,goldfish,tuna,salmon',whale:'whale,dolphin,orca',octopus:'jelly fish,octopus,squid,kraken,tentacle,jellyfish',crab:'crab,lobster',spider:'spider,tarantula',bee:'bee,wasp,hornet,bug,bugs,insect,insects,ant,ants,mosquito,fly swarm,beetle',butterfly:'butterfly,moth',bear:'bear,grizzly,polar bear,panda,gorilla suit',horse:'horse,pony,deer,cow,bull,goat,zebra',unicorn:'unicorn,pegasus',frog:'frog,toad',dino:'dinosaur,dino,t rex,trex,raptor,lizard,godzilla,crocodile,alligator',rabbit:'rabbit,bunny,mouse,rat,hamster,squirrel',monkey:'monkey,ape,gorilla,chimp',elephant:'elephant,mammoth,rhino,hippo',turtle:'turtle,tortoise,snail',chicken:'chicken,rooster,turkey,hen',scorpion:'scorpion',ghost:'ghost,ghosts',skull:'skull,skulls',eye:'eye,eyes,eyeball,vision,x ray,xray',robot:'robot,robots,mech,mecha',ufo:'ufo,spaceship,flying saucer',alien:'alien,aliens,extraterrestrial',sword:'sword,blade,katana,knife,dagger,saber,swords,light saber,lightsaber',hammer:'hammer,mallet,mace',axe:'axe,hatchet',bow:'bow,arrow,arrows,archer,archery,bow and arrow',spear:'spear,lance,javelin,staff,stick,pole',trident:'trident,fork,pitchfork',blaster:'gun,blaster,pistol,ray gun,water gun,nerf gun,guns',book:'book,books,spellbook',pencil:'pencil,pen,marker',guitar:'guitar,ukulele,banjo',mic:'microphone,mic',crown:'crown,throne',key:'key,keys,lock',gear:'gear,cog',bomb:'bomb,tnt',rocket:'rocket,missile',car:'car,truck,vehicle,cars,racing,race car,motorcycle,bus,driving,drive',ball:'soccer ball,soccer',basketball:'basketball,dunk,nba',controller:'controller,video game controller',card:'card,cards,playing cards,poker,joker',dice:'dice',balloon:'balloon,balloons',candy:'candy,lollipop,gummy,candies,chocolate,sugar,bubble gum',bowl:'noodle,noodles,ramen,spaghetti,pasta,soup,rice,cereal',cookie:'cookie,cookies,cracker',cup:'soda,juice,coffee,tea,milk,drink,slushie,boba',cheese:'cheese,macaroni',egg:'egg,eggs,omelet,pancake',meat:'meat,steak,bacon,chicken wing,chicken wings,drumstick,fried chicken,ribs,barbecue',pizza:'pizza,pepperoni',burger:'burger,hamburger,cheeseburger,hot dog,sandwich',donut:'donut,doughnut,bagel',icecream:'ice cream,popsicle,milkshake',cake:'cake,cupcake,birthday,pie',banana:'banana,bananas',apple:'apple,fruit,cherry,strawberry,watermelon,tomato,orange fruit',taco:'taco,tacos,burrito,nacho,quesadilla',fries:'fries,french fries,potato',shoe:'shoe,shoes,sneaker,sneakers,boot,boots,jordans',umbrella:'umbrella',camera:'camera,photo,picture,photography,selfie',magnet:'magnet,magnets',chain:'chain,chains',web:'web,spider web,spiderweb',tornado:'tornado,twister',skateboard:'skateboard,skate,skating,scooter',plane:'paper airplane,paper plane,plane,airplane,jet,helicopter',boat:'boat,ship,pirate ship',train:'train,subway',scissors:'scissors,haircut',poop:'poop,poo,toilet,turd,doodoo',computer:'computer,laptop,tv,television,screen',phone:'phone,iphone,cell phone,tiktok,text',chair:'chair,chairs,couch,furniture,table,desk',bulb:'light bulb,lamp,idea,ideas,lightbulb,invention',pumpkin:'pumpkin,jack o lantern',snowman:'snowman',teddy:'teddy bear,teddy,plushie,doll,stuffed animal',duck:'duck,ducks,rubber duck,goose,penguin',brain:'brain',tooth:'tooth,teeth,dentist',trophy:'trophy,winner,champion',broom:'broom,cleaning,clean,mop,vacuum',potion:'potion,potions,elixir',planet:'planet,planets,saturn',hand:'hand,hands,slap,finger',mushroom:'mushroom,fungus,mushrooms',flower:'flower,flowers,rose,roses,sunflower,petal,petals,sakura,cherry blossom,tulip',tree:'tree,trees',cloud:'cloud,clouds',gem:'gem,diamond,ruby,emerald,sapphire,jewel',shield:'shield'};
const BEAST=new Set('wolf dog cat lion dragon bird bat snake shark fish whale octopus crab spider bee butterfly bear horse unicorn frog dino rabbit monkey elephant turtle chicken scorpion duck'.split(' ')),HELD=new Set('sword hammer axe spear trident guitar umbrella pencil broom scissors key mic candy blaster bow fish banana brush'.split(' ')),FOOD=new Set('candy pizza burger donut icecream cake banana apple taco fries bowl cookie cup cheese egg meat'.split(' ')),IE={flower:'plant',tree:'plant',mushroom:'poison',ghost:'spirit',skull:'bone',eye:'mind',robot:'tech',ufo:'tech',alien:'tech',computer:'tech',phone:'tech',gem:'crystal',planet:'space',cloud:'wind',tornado:'wind',brain:'mind',ball:'sport',basketball:'sport',guitar:'sound',mic:'sound',bomb:'boom',potion:'magic',card:'luck',dice:'luck',magnet:'magnet',web:'web',chain:'web',sword:'weapon',hammer:'weapon',axe:'weapon',bow:'weapon',spear:'weapon',trident:'weapon',blaster:'tech',shield:'guard',book:'word',controller:'game',snowman:'ice',crown:'gold',pencil:'paint',rocket:'boom'};
/* colours people name */
const CW={red:'e8303a',crimson:'c01030',scarlet:'ff2a20',maroon:'8a1830',orange:'ff8a1e',yellow:'ffe03a',lime:'a8f03a',green:'3fd04a',emerald:'10c070',teal:'1fc0b0',turquoise:'30d8c8',cyan:'35e8ff',blue:'2f7dff',navy:'2a48b0',indigo:'4a3ad8',purple:'9a4cff',violet:'8a5cff',lavender:'c0a8ff',magenta:'ff3ad0',pink:'ff6ab8',brown:'9a6236',black:'3a3450',white:'f4f8ff',gray:'a0a8b8',grey:'a0a8b8',silver:'c8d2e0',golden:'ffc83a'};
/* how people say a move works */
const AW=[
 ['beam,laser beam,ray,rays',{a:'beam',d:'storm'}],['shoot,shoots,shooting,shot,blaster,launch,fires',{a:'bolt'}],['throw,throws,toss,throwing,ball,balls',{a:'orb'}],['three,triple,3',{a:'trio'}],['wave,waves,shockwave,shockwaves,slash wave',{a:'wave',c:'nova'}],['spray,machine gun,splash,spit,many',{a:'spray'}],['rain,raining,meteor shower,falls from the sky,from the sky,drop from the sky,meteor,meteors,bomb from above',{a:'rain',c:'rain',d:'fall'}],['boomerang,comes back,come back,frisbee,disc,spinning',{a:'boom'}],['bomb,bombs,explode,explodes,explosion,exploding,grenade,blow up',{a:'orb',c:'nova'}],
 ['spikes,spike,pillar,pillars,erupt,eruption,geyser,from the ground,out of the ground,underground',{b:'erupt'}],['cage,trap,traps,trapping,prison,jail,wrap,bind,tie up,tie,capture,catch,grab,lock,chain up,imprison',{b:'cage'}],['charge,ride,stampede,run over,runs over,summon,summons,summoning,send,unleash,call animals',{b:'charge',d:'titan'}],['teleport,teleports,teleportation,blink,behind,appear,appears,dash,invisible,invisibility,vanish,phase,sneak,disappear',{b:'dash'}],['shield,shields,armor,armour,protect,protects,protection,force field,forcefield,barrier,defend,block',{b:'shield'}],['pull,pulls,pulling,suck,sucks,black hole,vacuum,attract,magnet,vortex,whirlpool,gravity',{b:'pull',d:'hole'}],['heal,heals,healing,regenerate,cure,health',{b:'heal'}],['clone,clones,copy,copies,duplicate,duplicates,multiply,twins',{b:'clones',d:'swarm'}],['tornado,twister,hurricane,cyclone,whirlwind,spin,spins',{b:'storm',d:'storm'}],['giant,big,huge,massive',{b:'slam',d:'titan',k:1}],['slam,slams,crush,crushes,smash,smashes,punch,punches,stomp,heavy',{b:'slam',d:'titan'}],['freeze,freezes,stop time,stops time,stop,stops,pause,slow,slows,slow down,freeze time,time stop',{b:'stop'}],['helper,pet,turret,drone,sidekick,friend,minion,companion,follows me,follow me,bodyguard,buddy',{b:'helper'}],['wall,walls,build,builds,line,row,fence',{b:'wall'}],['hypnotize,hypnotise,hypnosis,mind control,control minds,control their mind,control people,dizzy,confuse,daze,stun,stuns,sleep,put to sleep,fall asleep,scare,scares,distract,dance,charm',{b:'charm'}],
 ['floor,ground,area,zone,field,puddle,garden,everywhere around me',{c:'field'}],['transform,turn into,turns into,become,becomes,grow,grows,mode,form,super mode,evolve,shapeshift,faster,stronger,power up,rage,berserk',{c:'boost'}],
 ['storm,storms',{d:'storm',c:'rain'}],['army,armies,swarm,horde,thousand,thousands,hundred,hundreds,million,millions,a lot of,lots of,legion',{d:'swarm'}],['titan,colossal,gigantic,monster,enormous,tall as a building,statue',{d:'titan'}],['hole,implode,collapse,singularity',{d:'hole'}]];
const PW={swift:'faster,fast,speed,quick,run fast',leap:'jump,jumps,high jump,bounce,bouncy,hop',tough:'tough,armor,armour,strong,unbreakable,durable,strength',regen:'heal,heals,healing,regenerate,regeneration,health',spark:'energy,recharge,battery',drain:'drain,steal life,life steal,lifesteal,absorb,vampire',hype:'hype,combo,style,cool'};
const TW=[[0,'fly,flying,flight,wings,wing,float,levitate,hover,soar,jetpack'],[1,'super speed,speed,run fast,fast'],[2,'ride a sword,riding a sword'],[3,'surf,surfing,surfboard,ride a wave'],[4,'ride,riding,mount,ride on'],[5,'ride a mirror']];
const SW={kick:'kick,kicks,kicking,taekwondo',blade:'sword,blade,katana,swing,swings,weapon,slash',claw:'claw,claws,scratch,bite,bites,paw,paws,feral',dance:'dance,dancing,ballet,waltz,graceful',magic:'spell,wand,cast,casts,mind,telekinesis',fist:'punch,punches,fist,fists,boxing'};
/* ---------------------------------------------------------------- wishes that would break the game, and what they become */
const OP=[
 {k:'self',r:/\b(kill|hurt|harm|cut|hang)(ing|s)? (my ?self|me)\b|\bsuicid\w*|\bself harm\b/},
 {k:'immortal',r:/\b(immortal\w*|invincib\w*|invulnerab\w*|indestructib\w*|undying|unkillable|untouchable|deathless|god ?mode|eternal life|(can ?not|cant|can never|could not|couldnt|never|wont|will not|not|dont|do not) (ever )?(die|be killed|be hurt|get hurt|be hit|get hit|be beaten|be defeated|lose|take (any )?damage|be damaged|be touched)|(no|zero|0|take no) damage|(infinite|unlimited|endless|full|max|infinity) (health|hp|life|lives|healing|hearts)|nothing (can )?(hurts?|kills?|beats?|touch(es)?) me|live forever|cheat death|(always|instantly|instant) heal\w*|heal (instantly|fully|completely|forever|everything)|come back (to life|from the dead)|(respawn|revive|resurrect)\w*|dodges? (everything|every attack|all attacks)|immune to (everything|all\w*|damage|attacks|any\w*)|nobody can (hurt|kill|beat|stop|touch|hit) me|no one can (hurt|kill|beat|stop|touch|hit) me)\b/g,n:'Nobody can be immortal here. Yours heals you slowly, and your special is a shield.'},
 {k:'kill',r:/\b((instant\w*|insta|auto\w*|immediate\w*|automatic\w*) ?(kill\w*|death|die\w*|win\w*|defeat\w*|destroy\w*|ko|knock ?out\w*|delete\w*|erase\w*)|instakill\w*|one ?(shot|hit|punch|tap|touch)s?( kills?| ko)?( (everyone|everybody|everything|anyone|anybody|anything|all\w*|them|the boss\w*|boss\w*|villains?|enem(y|ies)|any \w+))?|1 ?(shot|hit|tap)s?( kills?)?|(kill|destroy|delete|erase|murder|wipe out|obliterate|vaporize|eliminate|defeat|beat|end)s? (all|every|everyone|everybody|everything|anyone|anybody|anything|any)( of)?( the)?( \w+)?|(kill|destroy|delete|erase|end)s? (the )?(world|universe|multiverse|galaxy|galaxies|planet|existence|reality)|death touch|touch of death|snap (everyone|them|people|half)\w*( \w+)?|(everyone|everybody|everything|all \w+|they|enemies|villains|bosses)( just)? (dies?|explodes?|disappears?|is dead|are dead|drops? dead)( instantly)?|(infinite|unlimited|infinity|max|maximum|endless) (damage|strength|power|attack|force)|(\d[\d,]{3,}|\d+ ?(k|m|b|thousand|million|billion|trillion)|a (million|billion|trillion)|million|billion|trillion|gazillion)( (damage|power|strength|hp|dmg|hits|attack|punches))|always wins?|cant miss|wins? (every|all) (fights?|battles?|time))\b/g,n:'No instant wins. Yours hits hard once, then has to recharge.'},
 {k:'endless',r:/\b((infinite|unlimited|endless|infinity|never ending|nonstop|non stop) ?(energy|mana|stamina|ammo|ult\w*|power\w*|use|uses|stars?|specials?|bullets|attacks?|speed)?|no (cool ?downs?|limits?|recharge|charge time|waiting)|never runs? out|without (cool ?downs?|limits?|recharging))\b/g,n:'Nothing is endless here. Yours recharges a bit faster instead.'},
 {k:'all',r:/\b(all (the |of the )?(powers?|abilit(y|ies)|elements?|superpowers?|magic)|every (single )?(power|ability|element|superpower)|any (power|ability)( i want)?|everything|omnipoten\w*|almighty|all ?powerful|(be|am|like) (a |the )?god|i am god|god of everything|god powers?|gods? power|have it all|copy (every|all|any)\w*( \w+)?|steal (every|all|any)\w*( \w+)?)\b/g,n:'One hero can\'t have every power. Yours gets four strong moves.'},
 {k:'others',r:/\b(control|delete|ban|kick|freeze|steal|hack|crash|shut down|break|erase|reset|mute)s? (the |other |all |my |every )*(other )?(players?|friends?|game|server|system|phones?|servers?|code|people playing)\b|\b(admin|developer|owner|mod) (powers?|mode|commands?)\b/g,n:'Powers can\'t touch other players or the game itself. Yours dazes villains instead.'},
 {k:'forever',r:/\b(forever|permanent\w*|for ever|eternal\w*|for eternity|always)\b/g,n:'Nothing lasts forever here. Yours lasts a few seconds.'},
 {k:'best',r:/\b(over ?powered|op|most powerful|strongest( in the (world|game|universe))?|unbeatable|undefeatable|unstoppable|better than (everyone|everybody|all\w*|anyone)|best power( ever)?|number one|the most power|ultimate power|too strong)\b/g,n:'All heroes are equally strong here, so yours is as strong as All-Star\'s.'}];
const STOP=new Set(('a an the and or of to in on at for with from my me i im its it is are be can could would should want wants wanna like that this these those have has had having make makes making made made do does doing get gets give gives let lets so very really super hyper mega ultra cool awesome epic power powers powerful superpower ability abilities able using use uses used my your his her their our them they he she we you who what which when where how if then than just also some something someone any all every everyone everything one two into onto out up down off over under around by as not no but because about more most much many too even ever only other another own same such few lot lots kind type sort way ways thing things stuff control controls controlling manipulate manipulates manipulation manipulator user based master bender bending themed theme hero heroes villain villains enemy enemies boss bosses people person guy guys girl boy man woman kid character guy game attack attacks attacking move moves moving hit hits hitting damage hurt hurts fight fights go goes going come comes put puts take takes turn turns create creates creating creation will shall may might must please plz pls lol bro dude hey ok okay yeah yes um uh gonna gotta dont doesnt cant wont is was were been being there here sting stings stinging stinger now back again new old good bad nice best better great little small big really when while until through across against between before after say says said call called named name around whatever whoever idk maybe think thinks world hands feet body arms legs head face mouth finger fingers sky air ground special ultimate star button burst aura ult always sometimes different stuff around everywhere anywhere nowhere full of with without close far away near next side left right front behind inside outside top bottom high low hard soft long short fast slow').split(' '));
/* one table from every word to what it means */
const WD=new Map(),add=(w,o)=>{w=w.trim();if(!w)return;const q=WD.get(w);WD.set(w,q?Object.assign(q,o):{...o});};
for(const k of EK)for(const w of EL[k].w)add(w,{e:k});for(const k in IW)for(const w of IW[k].split(','))add(w,{i:k});for(const i of IC.L){const o=WD.get(i.k);if(!o||!o.e&&!o.i)add(i.k,{i:i.k});}
for(const[w,o]of AW)for(const q of w.split(','))add(q,{a:Object.assign({},(WD.get(q)||{}).a,o)});for(const k in CW)add(k,{c:'#'+CW[k]});for(const k in PW)for(const w of PW[k].split(','))add(w,{p:k});for(const[t,w]of TW)for(const q of w.split(','))add(q,{t});for(const k in SW)for(const w of SW[k].split(','))add(w,{s:k});
const stem=w=>{const t=[w];if(/ies$/.test(w))t.push(w.slice(0,-3)+'y');if(/ves$/.test(w))t.push(w.slice(0,-3)+'f');if(/es$/.test(w))t.push(w.slice(0,-2));if(/s$/.test(w))t.push(w.slice(0,-1));if(/ing$/.test(w))t.push(w.slice(0,-3),w.slice(0,-3)+'e',w.slice(0,-4));if(/ed$/.test(w))t.push(w.slice(0,-2),w.slice(0,-1));if(/er$/.test(w))t.push(w.slice(0,-2),w.slice(0,-1));if(/y$/.test(w))t.push(w.slice(0,-1));if(/ic$/.test(w))t.push(w.slice(0,-2));return t;};
/* one letter off is fine for longer words */
const SHOW=new Set('zombie vampire mummy ninja pirate mermaid angel demon devil knight fairy witch wizard genie piano drum drums violin trumpet flute saxophone tuba kazoo thunder snow frost tsunami volcano meteor comet asteroid galaxy cosmic cactus thorn mud acid venom toxic karate boxing ballet math science chemistry history nightmare hologram hacker drone neon satellite plasma aura chi soap honey glue snot booger fart clown firework fireworks dynamite missile lego pharaoh halloween reaper samurai volcanic blizzard soup sauce vegetable hair yarn paper cute chaos karma'.split(' '));
const near=w=>{if(w.length<5)return null;for(const[k,o]of WD){if(k.includes(' ')||k.length<5||Math.abs(k.length-w.length)>1||k[0]!==w[0])continue;let i=0;while(i<k.length&&k[i]===w[i])i++;const a=k.slice(i),b=w.slice(i);if(a.slice(1)===b||a===b.slice(1)||a.slice(1)===b.slice(1)||a.length>1&&a.length===b.length&&a[0]===b[1]&&a[1]===b[0]&&a.slice(2)===b.slice(2))return o;}return null;};
const clean=t=>String(t||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/['’`]/g,'').replace(/[^\p{L}\p{N}.,;\n ]/gu,' ').replace(/[ \t]+/g,' ').trim();
function read(t){const T=t.replace(/[.,;\n]/g,' ').split(' ').filter(Boolean),R={e:[],i:[],a:{},c:[],p:null,t:null,s:null,u:[],ac:0,wk:{},w:''};let k=0;while(k<T.length){let o=null,n=0,q='';for(let l=Math.min(5,T.length-k);l>0&&!o;l--){q=T.slice(k,k+l).join(' ');o=WD.get(q);if(!o&&!(l===1&&STOP.has(q)))for(const z of stem(q))if(z.length>2&&(o=WD.get(z)))break;if(o)n=l;}
  if(!o&&!STOP.has(T[k])&&(o=near(T[k])))n=1;if(!o){if(!STOP.has(T[k])&&T[k].length>2&&/\p{L}/u.test(T[k]))R.u.push(T[k]);else if(/^\d$/.test(T[k])&&T.length<4)R.u.push(T[k]);k++;continue;}
  if(o.e&&!R.e.includes(o.e))R.e.push(o.e);if(o.i&&!R.i.includes(o.i))R.i.push(o.i);if(o.a){const wk=o.a.k;for(const z in o.a)if(z!=='k'){if(!R.a[z]||R.wk[z]&&!wk){R.a[z]=o.a[z];R.wk[z]=wk;}R.ac++;}}if(o.e&&!R.w&&(SHOW.has(q)||o.e==='food'&&q!=='food'))R.w=q;if(o.c&&!R.c.includes(o.c))R.c.push(o.c);if(o.p&&!R.p)R.p=o.p;if(o.t!==undefined&&R.t===null)R.t=o.t;if(o.s&&!R.s)R.s=o.s;k+=n;}
 return R;}
/* elements that only say how strong or how big, not what it is */
const SOFT=new Set(['strength','size','speed','boom','fly','guard','life','copy','shift','unseen','chaos','beast','thing','weapon','portal','food','dream','magic','energy']);
const label=(e,i)=>{if(i&&i[0]!=='L'){const q=IC.N[i]!==undefined?IC.L[IC.N[i]]:null;return q?{one:q.one,many:q.many}:{one:'shape',many:'shapes'};}return{one:EL[e].one,many:EL[e].many};},plur=s=>s.includes(' of ')?s.replace(/^(\S+) of/,(m,a)=>plur(a)+' of'):/(s|x|ch|sh)$/.test(s)?/s$/.test(s)&&!/(ss|us)$/.test(s)?s:s+'es':s+'s';
const cut=(s,n)=>{if(s.length<=n)return s;const q=s.slice(0,n+1),k=q.lastIndexOf(' ');return(k>5?q.slice(0,k):s.slice(0,n)).trim();};
function nameOf(m,w){const S=SH[m.sl][m.s],one=label(m.e,m.i).one,ic=m.i&&m.i[0]!=='L'&&m.i[0]!=='x',eb=NM[m.e]||m.e.toUpperCase(),io=one.toUpperCase().replace(/ (SLICE|BALL)$/,'').replace(/^(RUBBER|TOY|MUSIC|WIZARD|LIGHT|TEDDY|FLYING|PIECE OF|BOWL OF) /,'');let W=w?w.toUpperCase():ic&&EL[m.e].ic!==m.i?(SOFT.has(m.e)||IE[m.i]===m.e||m.e==='sport'?'':eb+' ')+io:ic&&(m.e==='beast'||m.e==='food')?io:eb;let n=S.n.replace('{W}',W);n=n.replace(/GIANT GIANT/,'GIANT').replace(/BOMB BOMB/,'BIG BOMB').replace(/WAVE WAVE/,'BIG WAVE').replace(/FLYING FLYING/,'FLYING').replace(/STORM STORM/,'STORM').replace(/SHIELD SHIELD/,'GREAT SHIELD').replace(/^GIANT (.*)GIANT/,'GIANT $1').replace(/FIST FIST/,'FIST');return cut(n,24);}
function lineOf(m){const S=SH[m.sl][m.s],w=m.i&&m.i[0]==='x'?{one:'shape you drew',many:'shapes you drew'}:m.w?{one:'glowing '+m.w,many:'glowing '+m.w}:label(m.e,m.i),cap=s=>s[0].toUpperCase()+s.slice(1),an=/^[aeiou]/i.test(w.one)?'an ':'a ',cp=m.i&&m.i[0]!=='x'&&!m.w&&IC.N[m.i]!==undefined?w.many:m.w?w.many:plur(w.one);let t=S.t.replace('{p}',cp).replace(/\b([Aa]) \{o\}/g,(x,a)=>(a==='A'?cap(an):an)+w.one).replace('{o}',w.one).replace('{m}',w.many).replace('{M}',cap(w.many));const f=FXT[EL[m.e].fx];if(f&&!/pushes|Dazes|Heals|stops moving|shield/.test(t)&&m.s!=='boost')t+=' '+f;return t;}
/* ---------------------------------------------------------------- the words become a power */
function fair(t){const n=[],f={};let q=clean(t).replace(/[.,;]/g,m=>m+' ').replace(/ +/g,' ');for(const o of OP){if(o.k==='self'){if(o.r.test(q))return{self:1};continue;}let hit=0;q=q.replace(o.r,m=>{if(o.k==='all'&&m==='everything'&&!/^everything$/.test(q.trim()))return m;hit=1;return' ';});if(hit){f[o.k]=1;if(!(o.k==='forever'&&(f.immortal||f.endless)))n.push(o.n);}}return{t:q.replace(/ +/g,' ').trim(),n,f};}
const hue=w=>{let h=7;for(const c of w)h=(h*31+c.charCodeAt(0))>>>0;return h;};
const hsl=(h,s,l)=>{const f=n=>{const k=(n+h/30)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');};return'#'+f(0)+f(8)+f(4);};
/* the two colours a picture is mostly made of */
const icol=i=>{const q=IC.N[i]!==undefined?IC.L[IC.N[i]]:null;if(!q)return null;const n={};for(const[,,l,c]of q.o)if(!'kd123'.includes(c))n[c]=(n[c]||0)+l*(c==='w'||c==='s'?.45:1);const k=Object.keys(n).sort((a,b)=>n[b]-n[a]);return k.length?[IC.PAL[k[0]],k[1]?IC.PAL[k[1]]:mixh(IC.PAL[k[0]],'#ffffff',.55)]:null;};
const mixh=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const elOf=i=>IE[i]||(BEAST.has(i)?'beast':FOOD.has(i)?'food':'thing');
function parse(text,o={}){const tx=String(text||'').replace(/\s+/g,' ').trim().slice(0,240),F=fair(tx);if(F.self)return{self:1};
 const cl=F.t.replace(/bow and arrows?/g,'bow').split(/[.;,\n]| and | with | then | but | plus | or /).map(s=>s.trim()).filter(Boolean),G=[],P={};for(const s of cl){const k=/\b(ult|ulti|ultimate|final (move|attack)|finisher)\b/.test(s)?'d':/\bspecial\b/.test(s)?'b':/\b(burst|aura burst)\b/.test(s)?'c':/\bstar button\b/.test(s)?'a':'';if(k)P[k]=(P[k]||'')+' '+s;else G.push(s);}
 const L=(G.length?G:Object.values(P)).map(read),flagged=Object.keys(F.f).length,any=k=>L.some(R=>Array.isArray(R[k])?R[k].length:R[k]!==null&&R[k]!==0&&R[k]!==''),one=k=>{const q=L.find(R=>R[k]!==null&&R[k]!=='');return q?q[k]:null;};
 if(!any('e')&&!any('i')&&!any('u')&&!any('c')&&!any('ac')&&!flagged&&!any('t')&&!any('p')&&!any('s'))return null;
 /* the things this power is about, in the order they were typed. A thing is what it is made of and the shape it has */
 const Q=[],A={};let word='';for(const R of L){const hard=R.e.filter(k=>!SOFT.has(k)),soft=R.e.filter(k=>SOFT.has(k)),T=[];const el=hard.length?hard:soft;
  if(R.i.length)R.i.forEach((i,k)=>T.push({e:hard[k]||hard[0]||(BEAST.has(i)||!IE[i]?elOf(i):IE[i]),i,h:hard.length>0,w:R.w}));else el.forEach(e=>T.push({e,i:'',h:hard.length>0,w:R.w&&WD.get(R.w)&&WD.get(R.w).e===e?R.w:''}));
  if(!T.length&&R.u.length&&!R.ac){const w=R.u.find(w=>w.length>3)||R.u[0];T.push({e:'energy',i:'',u:w});}
  for(const t of T)if(!Q.some(q=>q.e===t.e&&q.i===t.i&&q.u===t.u))Q.push(t);for(const z in R.a)if(!A[z]||A[z].wk&&!R.wk[z])A[z]={s:R.a[z],wk:R.wk[z],t:T[0]||null};}
 let q0=Q.filter(t=>!t.u);if(!q0.length)q0=Q.slice(0,1);q0=[...q0.filter(t=>t.h||t.i),...q0.filter(t=>!t.h&&!t.i)];
 if(!q0.length){const s=k=>A[k]&&A[k].s,f=F.f;q0=[{i:'',e:f.immortal?'life':f.kill?/punch|hit|ko/.test(clean(tx))?'strength':'boom':f.others?'mind':s('b')==='shield'?'guard':s('b')==='heal'?'life':s('b')==='clones'?'copy':s('b')==='dash'?'portal':s('b')==='stop'?'ice':one('p')==='swift'||one('t')===1?'speed':one('t')===0?'fly':'energy'}];}
 const T0=q0[0],T1=q0[1]||T0,T2=q0[2]||T0,M=[];word=T0.u||'';
 const def=(sl,t)=>{const k=SL.indexOf(sl),B=EL[t.e];if(t.i&&BEAST.has(t.i))return t.h?[B.sh[0],'charge',B.sh[2],'titan'][k]:['trio','charge','boost','titan'][k];if(t.i&&(t.e==='thing'||t.e==='food'))return['orb','slam','rain','fall'][k];return B.sh[k];};
 for(let k=0;k<4;k++){const sl=SL[k],w=A[sl],t=w&&w.t||[T0,T1,T0,T2][k];let i=t.i;if(i&&BEAST.has(i)&&t.h&&(sl==='a'||sl==='c'))i='';M.push({sl,s:w&&SH[sl][w.s]?w.s:def(sl,t),e:t.e,i,u:t.u||'',w:t.u||(i&&t.e!=='food'?'':t.w)||''});}
 if(F.f.immortal)M[1].s='shield';else if(F.f.others)M[1].s='charm';else if(F.f.kill&&!Q.length){M[0].s='orb';M[1].s='slam';M[3].s='fall';}
 for(const sl in P){const q=slot(P[sl],sl,{e:T0.e,i:T0.i,w:word});if(q&&!q.self)M[SL.indexOf(sl)]={...q,w:q.w};}
 /* colours */const base=EL[T0.e],own=T0.i,C=L.flatMap(R=>R.c),ic=own&&(!T0.h||BEAST.has(own)&&!T0.h)&&['thing','beast','food','sport','weapon'].includes(T0.e)?icol(own):null;let c=null;if(C.length)c=[C[0],C[1]||mixh(C[0],'#ffffff',.55)];else if(word){const h=hue(word)%360;c=[hsl(h,.9,.60),hsl((h+50)%360,.9,.78)];}else if(ic)c=ic;
 const I_=q0.map(t=>t.i).filter(Boolean),ps=F.f.immortal?'regen':F.f.endless?'spark':one('p')||base.ps,tt=one('t'),tv=tt!==null?tt:own&&(BEAST.has(own)||['thing','food','sport'].includes(T0.e)||['cloud','car','rocket','plane','boat','skateboard','broom','ufo','train','horse'].includes(own))?4:base.tv,hd=I_.find(i=>HELD.has(i))||(T0.e==='weapon'?'sword':''),st=one('s')||(hd&&HELD.has(own)||T0.e==='weapon'?'blade':own&&BEAST.has(own)&&!T0.h?'claw':base.st);
 const D={v:1,tx,p:ps,st,h:st==='blade'?hd||'sword':'',t:tv,c:c||base.c.slice(),w:word?word.replace(/[^\p{L}\p{N}]/gu,'').slice(0,12):'',m:M.map(m=>({s:m.s,e:m.e,i:m.i||(m.u?'L'+m.u[0].toUpperCase():''),...(m.c?{c:m.c}:{}),n:m.n||nameOf(m,m.w)}))};
 const S_=norm(D);S_.notes=F.n;S_.unknown=word||'';return S_;}
/* change just one move by typing */
function slot(text,sl,b={}){const F=fair(text);if(F.self)return{self:1};const R=read(F.t);if(!R.e.length&&!R.i.length&&!R.u.length&&!R.ac&&!R.c.length&&!Object.keys(F.f).length)return null;let e=R.e.find(k=>!SOFT.has(k))||R.e[0],i=R.i[0]||'',w='';if(i&&(!e||SOFT.has(e)))e=elOf(i);if(!e&&!R.ac&&R.u.length){w=R.u.find(q=>q.length>3)||R.u[0];e='energy';}if(!e){e=b.e||'energy';i=i||b.i||'';w=w||b.w||'';}
 const k=SL.indexOf(sl);let s=R.a[sl]&&SH[sl][R.a[sl]]?R.a[sl]:i&&BEAST.has(i)?['trio','charge','rain','titan'][k]:i?['orb','slam','rain','fall'][k]:EL[e].sh[k];if(sl==='b'&&F.f.immortal)s='shield';if(sl==='b'&&F.f.others)s='charm';const m={sl,s,e,i:i||(w?'L'+w[0].toUpperCase():''),w};if(R.c.length)m.c=[R.c[0],R.c[1]||'#ffffff'];m.n=nameOf({...m,i},w||(i?'':R.w));m.notes=F.n;m.tx=String(text).trim().slice(0,120);return m;}
/* ---------------------------------------------------------------- whatever arrives is checked against the tables */
const hx=(v,q)=>/^#[0-9a-f]{6}$/i.test(v)?String(v).toLowerCase():q,letters=(s,n)=>String(s||'').replace(/[^\p{L}\p{N} !&'_.-]/gu,'').replace(/\s+/g,' ').trim().slice(0,n);
function pic(x){if(!x||typeof x!=='object'||!Array.isArray(x.g)||!Array.isArray(x.p))return null;const p=x.p.slice(0,8).map(c=>hx(c,'')).filter(Boolean);if(!p.length)return null;const g=x.g.slice(0,12).map(r=>String(r).slice(0,12).replace(/[^0-7]/g,'.'));let n=0;for(const r of g)for(const c of r)if(c!=='.'&&+c<p.length)n++;return n>2?{p,g:g.map(r=>r.replace(/[0-7]/g,c=>+c<p.length?c:'.'))}:null;}
const icOK=(i,X)=>typeof i==='string'&&(IC.N[i]!==undefined||/^L[A-Z0-9]$/.test(i)||/^x[0-3]$/.test(i)&&X[+i[1]]);
function norm(q){if(!q||typeof q!=='object'||!Array.isArray(q.m)||q.m.length<4)return null;const X=Array.isArray(q.x)?q.x.slice(0,4).map(pic):[],c2=(c,d)=>Array.isArray(c)?[hx(c[0],d[0]),hx(c[1],d[1])]:d,o={v:1,tx:String(q.tx||'').replace(/[\u0000-\u001f<>]/g,' ').slice(0,240),p:PS[q.p]?q.p:'none',st:ST[q.st]?q.st:'fist',h:'',t:Number.isFinite(+q.t)?Math.max(0,Math.min(5,q.t|0)):0,w:letters(q.w,12),m:[]};
 for(let k=0;k<4;k++){const z=q.m[k]&&typeof q.m[k]==='object'?q.m[k]:{},e=EL[z.e]?z.e:'energy',s=Object.hasOwn(SH[SL[k]],z.s)?z.s:EL[e].sh[k],i=icOK(z.i,X)?z.i:'',m={s,e,i,n:letters(z.n,24).toUpperCase()};if(Array.isArray(z.c))m.c=c2(z.c,EL[e].c);if(!m.n)m.n=nameOf({...m,sl:SL[k]},'');m.w=m.i[0]==='L'&&IC.N[m.i]===undefined?o.w:'';o.m.push(m);}
 o.c=c2(q.c,EL[o.m[0].e].c);if(o.st==='blade')o.h=icOK(q.h,X)&&q.h[0]!=='L'?q.h:'sword';if(X.some(Boolean))o.x=X.map(v=>v||null);return o;}
const strip=o=>{if(!o)return undefined;const q=JSON.parse(JSON.stringify(o));delete q.notes;delete q.unknown;for(const m of q.m){delete m.w;delete m.notes;delete m.tx;}return q;};
const icon=(o,i)=>{if(!i)return null;if(IC.N[i]!==undefined)return IC.L[IC.N[i]];if(i[0]==='L')return IC.letter(i[1]);if(i[0]==='x'){const x=o&&o.x&&o.x[+i[1]];if(!x)return null;return x.R||Object.defineProperty(x,'R',{value:Object.assign({k:'own',pal:x.p},IC.runs(x.g)),enumerable:false}).R;}return null;};
const short=['FIRE','STAR'];
/* the two words on the buttons */
const TG={lightning:'BOLT',strength:'POWER',size:'POWER',crystal:'GEM',portal:'WARP',spirit:'SPIRIT',magnet:'PULL',rainbow:'RAINBOW',unseen:'STRIKE',shift:'SHIFT',butterfly:'WINGS',controller:'GAME',basketball:'BALL',skateboard:'BOARD',elephant:'TUSK',computer:'TECH',mushroom:'SPORE',umbrella:'BRELLA',scorpion:'STING',icecream:'SCOOP',bowl:'NOODLE',scissors:'SNIP',monkey:'APE',octopus:'INK',unicorn:'UNICORN'};
const tag=(m,sl)=>{const w=m.i&&IC.N[m.i]!==undefined?TG[m.i]||m.i:m.w||TG[m.e]||(NM[m.e]||m.e).split(' ')[0];return sl==='b'?({erupt:'SPIKES',cage:'CAGE',charge:'CHARGE',dash:'STEP',shield:'SHIELD',pull:'VORTEX',heal:'HEAL',clones:'CLONES',storm:'TWISTER',slam:'SLAM',stop:'FREEZE',helper:'HELPER',wall:'WALL',charm:'DAZE'})[m.s]:w.toUpperCase().slice(0,7);};
/* the question for Claude, when the game runs inside Claude */
const ask=(t,sl)=>`A player of a blocky superhero game typed the power they want: "${String(t).replace(/["\\\n]/g,' ').slice(0,240)}"${sl?`\nThey only want to change this one move: ${SLN[SL.indexOf(sl)]}.`:''}
Turn it into game data. Be faithful to every detail they typed, and creative with the names. Everyone's powers are equally strong, so if they ask for something unfair (immortal, invincible, instant kill, infinite anything, every power, controlling players or the game), keep the theme but make it a normal move, and put one short plain sentence about that in "note".
If they write about hurting themselves for real, answer only {"self":1}.
Answer with JSON only, no other text:
{"moves":[4 objects in this order: STAR button, SPECIAL button, aura burst, ultimate. Each {"s":how it works,"e":what it is made of,"i":a shape name or "" or "x0".."x3" for your own drawings,"n":"NAME (up to 24 letters, capitals)","c":["#main","#second"]}],
"p":a small bonus,"st":how they fight up close,"h":the weapon shape they hold if st is "blade","t":0 fly, 1 super speed, 2 ride a sword, 3 surf a wave, 4 ride a giant version of the shape, 5 ride a mirror,
"c":["#main colour","#second colour"],"note":"" or one sentence,
"x":[up to 4 pixel drawings for things that are not in the shape list. Each {"p":["#hex", up to 8 colours],"g":[8 to 11 rows of text, 8 to 11 characters each, a digit is the colour number, "." is empty]}. Creatures face right.]}
s for each move: STAR: ${Object.keys(SH.a).join(', ')}. SPECIAL: ${Object.keys(SH.b).join(', ')}. Burst: ${Object.keys(SH.c).join(', ')}. Ultimate: ${Object.keys(SH.d).join(', ')}.
e: ${EK.join(', ')}.
Shapes: ${IC.L.map(i=>i.k).join(', ')}.
p: ${Object.keys(PS).join(', ')}. st: ${Object.keys(ST).join(', ')}.`;
function fromAI(j,text){if(!j||typeof j!=='object')return null;if(j.self)return{self:1};const q=norm({...j,m:j.moves||j.m,tx:text});if(!q)return null;const F=fair(text);q.notes=F.n&&F.n.length?F.n:j.note?[String(j.note).replace(/[<>\u0000-\u001f]/g,' ').slice(0,160)]:[];return q;}
return{IC,SH,SL,SLN,DM,EL,EK,PS,ST,FXT,parse,slot,norm,strip,icon,nameOf,lineOf,tag,fair,ask,fromAI,label,BEAST};})();

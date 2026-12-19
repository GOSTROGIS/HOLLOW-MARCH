# Quest map

How the quests of Hollow March depend on each other. This file is generated from the quest catalogue by `tools/narrative/quest-map-doc.mjs`; run it again after adding quests. The same graph is drawn in game on the Quest map tab of the quest book.

Story quests are grouped into routes, and routes into five acts. A route opens when the routes it hangs from are done (an arrow means "finish this first"). Rounded boxes are routes or quests from earlier in the map. Side quests hang from a story quest or from an earlier side quest, and every side quest can be finished in one run by any character.

## The story, route by route

### Act 1

```mermaid
flowchart LR
  n0["Eleven Signatures<br/><small>Hearthmere</small>"]
  n1["The Empty Seat<br/><small>Dunmire</small>"]
  n2["Binding Room<br/><small>Hollow Abbey</small>"]
  n3["A Harbour in Miniature<br/><small>Veil Coast</small>"]
  n4["Rent at the Waterline<br/><small>Sluice Chapel</small>"]
  n5["The Palm Reader<br/><small>Hollow Abbey</small>"]
  n6["The Empty Chair<br/><small>Smothered Kiln</small>"]
  n7["Admission by Proxy<br/><small>Cinderward</small>"]
  n8["Supper for Seven<br/><small>Cinderward</small>"]
  n9["The Basin Set Down<br/><small>Hollow Abbey</small>"]
  n0 --> n1
  n1 --> n2
  n1 --> n3
  n1 --> n4
  n2 --> n5
  n2 --> n6
  n6 --> n7
  n3 --> n8
  n7 --> n8
  n8 --> n9
  n5 --> n9
  n4 --> n9
```

### Act 2

```mermaid
flowchart LR
  n9(["The Basin Set Down"])
  n10["A Line Large Enough<br/><small>Hearthmere</small>"]
  n11["Empty Seats by Name<br/><small>The Graven Road</small>"]
  n12["Seven Years East<br/><small>Salt Waste</small>"]
  n13["The First Basket<br/><small>Ember Gate</small>"]
  n14["Two Fractions<br/><small>Hearthmere</small>"]
  n15["The Second Sound<br/><small>Hearthmere Underways</small>"]
  n16["The Cracked Axle<br/><small>Graven March</small>"]
  n17["The Sixth Stool<br/><small>Cairnmarket</small>"]
  n18["A Bushel of Salt<br/><small>Salt Watch</small>"]
  n19["The First Bucket<br/><small>Salt Waste Frontier</small>"]
  n20["The Leafing Cane<br/><small>Ember Gate</small>"]
  n21["The Ebb Counter<br/><small>Anchor Field</small>"]
  n22["Ribbons Low Enough<br/><small>Hearthmere Underways</small>"]
  n23["The Second Knock<br/><small>Hearthmere Underways</small>"]
  n24["The Orchard Sexton<br/><small>Graven March</small>"]
  n25["The Mud Channel<br/><small>Gloamharbor</small>"]
  n26["The Still That Took It<br/><small>Salt Watch</small>"]
  n27["Behind the Mirror<br/><small>Salt Waste Frontier</small>"]
  n28["Songs by Length<br/><small>Cinderward</small>"]
  n29["Six Places Laid<br/><small>Anchor Field</small>"]
  n30["The Lead Weights<br/><small>Hearthmere</small>"]
  n31["The Pear Put Back<br/><small>Hearthmere Underways</small>"]
  n32["Unreported Pits<br/><small>Graven March</small>"]
  n33["The Return Call<br/><small>Gloamharbor</small>"]
  n34["The East Pane<br/><small>Mirror-Salt Waste</small>"]
  n35["The Toll Stripe<br/><small>White Meridian</small>"]
  n36["Dead Commissions<br/><small>Cinderward</small>"]
  n37["Six Turned Away<br/><small>Veil Coast</small>"]
  n38["The Rook’s Hour<br/><small>Hearthmere</small>"]
  n39["The Seventh Tenant<br/><small>Hearthmere</small>"]
  n40["Measured Twice<br/><small>Graven March</small>"]
  n41["The Locker at Sea<br/><small>Gloamharbor</small>"]
  n42["Bare Glass at His Neck<br/><small>Mirror-Salt Waste</small>"]
  n43["Blade of the Sundial<br/><small>White Meridian</small>"]
  n44["Every Death in the Blade<br/><small>Cinderward</small>"]
  n45["Harlowe’s Boots<br/><small>Veil Coast Frontier</small>"]
  n46["The Unrecorded Wife<br/><small>Hearthmere</small>"]
  n47["Bindings Cut for a Fee<br/><small>The Graven Road</small>"]
  n48["The Still Hour<br/><small>White Meridian</small>"]
  n49["Breathing Backwards<br/><small>Anchor Field</small>"]
  n50["Markers Moved in Sleep<br/><small>Dunmire</small>"]
  n51["Rearranged Cairns<br/><small>Graven March</small>"]
  n52["The False Dawn<br/><small>Mirror-Salt Waste</small>"]
  n53["Only Penalties<br/><small>Veil Coast Frontier</small>"]
  n54["Every Word<br/><small>Warden Reed</small>"]
  n55["One Face Clean<br/><small>The Graven Road</small>"]
  n56["Burned Signs<br/><small>Salt Waste Frontier</small>"]
  n57["Three Hulls as One<br/><small>Veil Coast Frontier</small>"]
  n9 --> n10
  n9 --> n11
  n9 --> n12
  n9 --> n13
  n10 --> n14
  n10 --> n15
  n11 --> n16
  n11 --> n17
  n12 --> n18
  n12 --> n19
  n13 --> n20
  n13 --> n21
  n14 --> n22
  n15 --> n23
  n16 --> n24
  n17 --> n25
  n18 --> n26
  n19 --> n27
  n20 --> n28
  n21 --> n29
  n22 --> n30
  n23 --> n31
  n24 --> n32
  n25 --> n33
  n26 --> n34
  n27 --> n35
  n28 --> n36
  n29 --> n37
  n30 --> n38
  n31 --> n39
  n32 --> n40
  n33 --> n41
  n34 --> n42
  n35 --> n43
  n36 --> n44
  n37 --> n45
  n38 --> n46
  n39 --> n46
  n40 --> n47
  n41 --> n47
  n42 --> n48
  n43 --> n48
  n44 --> n49
  n45 --> n49
  n46 --> n50
  n47 --> n51
  n48 --> n52
  n49 --> n53
  n50 --> n54
  n51 --> n55
  n52 --> n56
  n53 --> n57
```

### Act 3

```mermaid
flowchart LR
  n46(["The Unrecorded Wife"])
  n47(["Bindings Cut for a Fee"])
  n48(["The Still Hour"])
  n49(["Breathing Backwards"])
  n58["One Shadow Pin<br/><small>Hearthmere</small>"]
  n59["The Unhoused Shadow<br/><small>Hollow Abbey</small>"]
  n60["Three Stopped Calendars<br/><small>Hearthmere</small>"]
  n61["Speaker for the Outer Age<br/><small>Dunmire</small>"]
  n62["The Thirteenth Rest<br/><small>Hearthmere</small>"]
  n63["Margin Four<br/><small>Hearthmere</small>"]
  n64["The Count of Teeth<br/><small>Cinderward</small>"]
  n65["The Little Sun Has Not Eaten<br/><small>Pale Measure</small>"]
  n66["Judge of Bread by Weight<br/><small>Pale Measure</small>"]
  n67["The Binding Sentence<br/><small>Hollow Abbey</small>"]
  n68["Defector of Dawn<br/><small>Pale Measure</small>"]
  n69["Child of Both Skies<br/><small>Pale Measure</small>"]
  n46 --> n58
  n47 --> n58
  n48 --> n58
  n49 --> n58
  n58 --> n59
  n59 --> n60
  n60 --> n61
  n61 --> n62
  n62 --> n63
  n63 --> n64
  n64 --> n65
  n65 --> n66
  n66 --> n67
  n67 --> n68
  n68 --> n69
```

### Act 4

```mermaid
flowchart LR
  n69(["Child of Both Skies"])
  n46(["The Unrecorded Wife"])
  n47(["Bindings Cut for a Fee"])
  n48(["The Still Hour"])
  n49(["Breathing Backwards"])
  n70["The Failed Blankets<br/><small>Smothered Kiln</small>"]
  n71["The Sleepless Groom<br/><small>Smothered Kiln</small>"]
  n72["The White Thumbprint<br/><small>Hearthmere</small>"]
  n73["The Red Stitch<br/><small>Hollow Abbey</small>"]
  n74["The Eighth Stone<br/><small>Hollow Abbey</small>"]
  n75["The Night Listener<br/><small>Cinderward</small>"]
  n76["The First Host<br/><small>Hearthmere</small>"]
  n77["The Lost Fleece<br/><small>Graven March</small>"]
  n78["The Polished Mirror<br/><small>Mirror-Salt Waste</small>"]
  n79["The Water Clock<br/><small>Sluice Chapel</small>"]
  n80["The Late Pardon<br/><small>Hearthmere</small>"]
  n81["The Court Silk<br/><small>Smothered Kiln</small>"]
  n69 --> n70
  n46 --> n70
  n47 --> n70
  n48 --> n70
  n49 --> n70
  n70 --> n71
  n71 --> n72
  n71 --> n73
  n72 --> n74
  n73 --> n75
  n74 --> n76
  n75 --> n77
  n76 --> n78
  n77 --> n79
  n78 --> n80
  n80 --> n81
  n79 --> n81
```

### Act 5

```mermaid
flowchart LR
  n81(["The Court Silk"])
  n82["The Blue Return<br/><small>Mirror-Salt Waste</small>"]
  n83["The Silent Test<br/><small>Hollow Abbey</small>"]
  n84["The Ruined-Bell Survey<br/><small>Graven March</small>"]
  n85["The Road Drummer<br/><small>Salt Waste</small>"]
  n86["The Fever House<br/><small>Dunmire</small>"]
  n87["The Cracked Scoop<br/><small>Dunmire</small>"]
  n88["The Lower Sluice<br/><small>Sluice Chapel</small>"]
  n89["The Ice Block<br/><small>Hearthmere Underways</small>"]
  n90["The Descendant in Dispute<br/><small>Cinderward</small>"]
  n91["The Loose Stone<br/><small>Graven March</small>"]
  n92["The Quay Tunes<br/><small>Gloamharbor</small>"]
  n93["The Mute Drummer<br/><small>Hearthmere</small>"]
  n94["The Word Sieve<br/><small>Warden Reed</small>"]
  n95["The Seal Tester<br/><small>Smothered Kiln</small>"]
  n96["The Sheet Orderly<br/><small>Hearthmere</small>"]
  n97["The Forgotten Wells<br/><small>Salt Waste Frontier</small>"]
  n98["The Night Orderly<br/><small>Hollow Abbey</small>"]
  n99["The Hollow Slab<br/><small>White Meridian</small>"]
  n81 --> n82
  n82 --> n83
  n82 --> n84
  n83 --> n85
  n84 --> n86
  n85 --> n87
  n86 --> n88
  n87 --> n89
  n88 --> n90
  n89 --> n91
  n90 --> n92
  n91 --> n93
  n92 --> n94
  n93 --> n95
  n94 --> n96
  n96 --> n97
  n95 --> n98
  n97 --> n98
  n98 --> n99
```

## Side quests, region by region

Each chain starts from the quest shown in a rounded box, and every later quest follows the one before it.

### Hearthmere

```mermaid
flowchart LR
  n100(["A Sun Small Enough"])
  n102(["The Unentered"])
  n105(["When Noon Came Bleeding"])
  n111(["The Saint Cast Two Shadows"])
  n114(["The Archive of Open Wounds"])
  n115(["The Cold Ward"])
  n119(["Two Hearths, One Flour"])
  n124(["The Blank Line"])
  n128(["The Dusk Bell Circuit"])
  n133(["The Starving Table"])
  n135(["The Registry Vault"])
  n140(["The Blank Page"])
  n152(["The Wax Chart"])
  n154(["The Homeward Door"])
  n156(["The Unstruck Noon"])
  n101["The Disease Called Grief"]
  n103["Seven Lamps for Six Streets"]
  n104["The Hospice Grows a Heart"]
  n106["The House That Outlived Its Tenants"]
  n107["A Census of Absences"]
  n108["Purity Blooms at Dusk"]
  n109["The Cart Accepts Office"]
  n110["The Orchard Casts a Legal Shadow"]
  n112["A Saint Cannot Inherit Her Own Body"]
  n113["The Living Appeal at Ward’s End"]
  n116["The Squeak in the Old Pump"]
  n117["A Cup at Every Pump"]
  n118["The Spring That Keeps Warm"]
  n120["A Loaf With an Open Centre"]
  n121["A Thumbprint on the Sack"]
  n122["The Rubbing of the First Hearth"]
  n123["Seed on a Promise"]
  n125["One Pane a Winter"]
  n126["Knock Even in an Open Field"]
  n127["The Warm Bricks of Closed Houses"]
  n129["The Copper Loop"]
  n130["An Extra Beat Underground"]
  n131["The Border Bell Left Behind"]
  n132["Warnings Through the Soles"]
  n134["A Tablet That Speaks Wet"]
  n136["Every Page Keeps Its Burn"]
  n137["Six Names Under the Gloves"]
  n138["A Courier Vanishing From Maps"]
  n139["The Heir Who Burned the Proof"]
  n141["A Bond on Cinderward"]
  n142["A Scrap at Full Price"]
  n143["Private News on a Walk"]
  n144["A Shorter Wick for Tomorrow"]
  n145["The Second Mouth Asks for Its Mother"]
  n146["Let the Bird Decide"]
  n147["A Stone for Every Missing Neighbour"]
  n148["Children First, Then Forgetting"]
  n149["Two Cups at Dusk"]
  n150["A Bubble in Every Lens"]
  n151["Broth with No Wings"]
  n153["Streets off a Palm"]
  n155["The Key to Every Room but One"]
  n157["Breakfast in the Dark"]
  n158["A Spring Everyone Knows About"]
  n159["The First Thing That Grew"]
  n160["A Fourth Warm Chimney"]
  n161["A Drum for the Wardens"]
  n162["An Apprentice for the Clay"]
  n163["Rations for the Uncounted"]
  n164["A Reply to Carry"]
  n165["A Ward Full of Birds"]
  n166["A Third Cup"]
  n167["A Flaw the Forger Cannot Copy"]
  n168["The Spring Runs Cold on Ledgerday"]
  n169["The Red-Eyed Bean Goes to Market"]
  n170["The Baker Falls Ill"]
  n171["The Wardens Learn to Listen"]
  n172["The Clay Remembers a Wrong Name"]
  n173["A Runner Is Caught"]
  n174["The Wife’s Answer"]
  n175["The Birds Go North"]
  n176["A Name on the Cup"]
  n177["The Lens That Saw Too Much"]
  n178["The Strongroom Floods"]
  n179["The Bean in a Far Country"]
  n180["The Baker Teaches"]
  n181["The Street Goes Quiet"]
  n182["The Apprentice’s Own Name"]
  n183["A Coat for Every Runner"]
  n184["The Key Turns"]
  n185["The Heron Comes Back"]
  n186["A Fourth Cup"]
  n187["The Flaw That Saved a City"]
  n188["A Spring for the Abbey"]
  n189["The Bean Feast"]
  n190["The Oven’s New Loaf"]
  n191["The Girl Feels the City"]
  n192["The Tablet for the Unnamed"]
  n193["The Birds Are Noticed"]
  n194["The Three Neighbours"]
  n195["The Heron Chicks Fledge"]
  n196["Jeth’s Own Cup"]
  n197["The First Light Seen"]
  n198["The Abbey Spring Flows"]
  n199["The Bean Seed Returns"]
  n200["The Old Baker’s Loaf"]
  n201["The River Under the City"]
  n202["The Unnamed Wall"]
  n203["The Birds Go Underground"]
  n204["The Letters from the Drains"]
  n205["The Herons Return"]
  n206["Jeth Pours for the Street"]
  n207["The First Light Shown"]
  n208["The Bath House Quarrel"]
  n209["The Village Sends a Bean Back"]
  n210["The Ash Rye Apprentice"]
  n211["Old Slow Floods"]
  n212["A Name on the Unnamed Wall"]
  n213["The Tithe Man Runs"]
  n214["The Drain Man Speaks"]
  n215["The Heronry Grows"]
  n216["Jeth’s Kettle Cools"]
  n217["The Synod Answers"]
  n100 --> n101
  n102 --> n103
  n103 --> n104
  n100 --> n104
  n105 --> n106
  n106 --> n107
  n102 --> n107
  n107 --> n108
  n100 --> n108
  n108 --> n109
  n108 --> n110
  n107 --> n110
  n111 --> n112
  n101 --> n113
  n104 --> n113
  n114 --> n113
  n115 --> n116
  n116 --> n117
  n117 --> n118
  n119 --> n120
  n120 --> n121
  n121 --> n122
  n122 --> n123
  n124 --> n125
  n125 --> n126
  n126 --> n127
  n128 --> n129
  n129 --> n130
  n130 --> n131
  n131 --> n132
  n133 --> n132
  n130 --> n134
  n135 --> n136
  n136 --> n137
  n137 --> n138
  n138 --> n139
  n140 --> n141
  n141 --> n142
  n142 --> n143
  n115 --> n144
  n144 --> n145
  n145 --> n146
  n133 --> n147
  n147 --> n148
  n148 --> n149
  n105 --> n150
  n133 --> n151
  n152 --> n153
  n154 --> n155
  n156 --> n157
  n118 --> n158
  n123 --> n159
  n127 --> n160
  n132 --> n161
  n134 --> n162
  n139 --> n163
  n143 --> n164
  n146 --> n165
  n149 --> n166
  n150 --> n167
  n158 --> n168
  n159 --> n169
  n160 --> n170
  n161 --> n171
  n162 --> n172
  n163 --> n173
  n164 --> n174
  n165 --> n175
  n166 --> n176
  n167 --> n177
  n168 --> n178
  n169 --> n179
  n170 --> n180
  n171 --> n181
  n172 --> n182
  n173 --> n183
  n174 --> n184
  n175 --> n185
  n176 --> n186
  n177 --> n187
  n178 --> n188
  n179 --> n189
  n180 --> n190
  n181 --> n191
  n182 --> n192
  n183 --> n193
  n184 --> n194
  n185 --> n195
  n186 --> n196
  n187 --> n197
  n188 --> n198
  n189 --> n199
  n190 --> n200
  n191 --> n201
  n192 --> n202
  n193 --> n203
  n194 --> n204
  n195 --> n205
  n196 --> n206
  n197 --> n207
  n198 --> n208
  n199 --> n209
  n200 --> n210
  n201 --> n211
  n202 --> n212
  n203 --> n213
  n204 --> n214
  n205 --> n215
  n206 --> n216
  n207 --> n217
```

### Hearthmere Underways

```mermaid
flowchart LR
  n103(["Seven Lamps for Six Streets"])
  n109(["The Cart Accepts Office"])
  n219(["Maintenance Window for a Miracle"])
  n220(["The Saint the Roll Wanted"])
  n225(["The Forty Names"])
  n229(["The True Names Roll"])
  n233(["Rootshade"])
  n218["The Lantern That Named Us Last"]
  n221["Wet Ceramic, Wet Brick"]
  n222["A Spare Pin for Every Grate"]
  n223["Three Lines on Her Own Door"]
  n224["Chalk on Every Beam"]
  n226["Ribbons Low Enough for a Child"]
  n227["A Clear Stripe on Every Pane"]
  n228["The Second Sound"]
  n230["Paw Prints on the Flour"]
  n231["A Block for the Apothecary"]
  n232["Pepper for Cooks Who Miss It"]
  n234["A Pear That Called Her Mother"]
  n235["Six Voices on One Thorn"]
  n236["Answers Through a Gap"]
  n237["Voices That Stayed to Quarrel"]
  n238["Fruit That Knows His Name"]
  n239["Both Sides of a Confession"]
  n240["A Long and Tender Quarrel"]
  n241["The Second Knock at the Washhouse"]
  n242["Knocking in His Sleep"]
  n243["The Little Shoe Ran Red"]
  n244["A Beam Older Than the Street"]
  n245["A Knock That Waits for Two"]
  n246["A Crop for Both Cooks"]
  n247["A Cellar No One Will Rent"]
  n248["A Bowl for One More Sentence"]
  n249["A Doll with a Red Lace"]
  n250["The Beam from Before the City"]
  n251["The Third Knock"]
  n252["A Third Kitchen"]
  n253["The Tenants She Never Met"]
  n254["The Bowl That Would Not Keep"]
  n255["The Last Shoe of the Flood Night"]
  n256["The Fish on the Beam"]
  n257["The Three Drainmen Surface"]
  n258["The Blind Cook Tastes"]
  n259["The Carved Fish House"]
  n260["A Sentence for Porla"]
  n261["The Gate Warden’s Family"]
  n262["The Fisherman’s Village"]
  n263["A Knock from the River"]
  n264["The Cook Opens a Table"]
  n265["The Girl Carves the Street"]
  n266["The Teacher’s Kiln"]
  n267["The Boot Goes to the Gate"]
  n268["The Fisherman’s Kitchen Fire"]
  n269["The River Learns the Code"]
  n270["The Dark Table Goes Blind"]
  n271["The Girl Carves the City"]
  n272["The Teacher’s Sentence Taught"]
  n273["The Washer’s New Pail"]
  n274["The Warm Hearth Lit"]
  n275["The Flood the River Named"]
  n276["The Blind Table Opens"]
  n277["The Carved City Sold"]
  n278["The Apprentice’s First Bowl"]
  n279["Tavia Washes the Last Shoe"]
  n103 --> n218
  n109 --> n218
  n219 --> n218
  n220 --> n221
  n221 --> n222
  n222 --> n223
  n223 --> n224
  n225 --> n226
  n226 --> n227
  n227 --> n228
  n229 --> n230
  n230 --> n231
  n231 --> n232
  n233 --> n234
  n234 --> n235
  n235 --> n236
  n236 --> n237
  n233 --> n238
  n238 --> n239
  n239 --> n240
  n225 --> n241
  n241 --> n242
  n242 --> n243
  n224 --> n244
  n228 --> n245
  n232 --> n246
  n237 --> n247
  n240 --> n248
  n243 --> n249
  n244 --> n250
  n245 --> n251
  n246 --> n252
  n247 --> n253
  n248 --> n254
  n249 --> n255
  n250 --> n256
  n251 --> n257
  n252 --> n258
  n253 --> n259
  n254 --> n260
  n255 --> n261
  n256 --> n262
  n257 --> n263
  n258 --> n264
  n259 --> n265
  n260 --> n266
  n261 --> n267
  n262 --> n268
  n263 --> n269
  n264 --> n270
  n265 --> n271
  n266 --> n272
  n267 --> n273
  n268 --> n274
  n269 --> n275
  n270 --> n276
  n271 --> n277
  n272 --> n278
  n273 --> n279
```

### Dunmire

```mermaid
flowchart LR
  n280(["The Door in Mother’s Rib"])
  n283(["The Child Older Than the Road"])
  n285(["The Bell That Forgot You"])
  n287(["The Empty Seventh Stone"])
  n302(["The Lower Crossing"])
  n306(["The Parish That Walks"])
  n281["The Village Arrives Before Its Dead"]
  n282["Every Door Has Mother’s Voice"]
  n284["Rain Owes the Door an Answer"]
  n286["The Flood That Learned a Last Name"]
  n288["The Unlit Lamp at the End"]
  n289["First Plank, Full Weight"]
  n290["Markers Moved in Her Sleep"]
  n291["One Lucid Crossing a Moon"]
  n292["A Miracle in the Mire"]
  n293["His Own Name From a Living Mouth"]
  n294["Salt That Remembers"]
  n295["The Charm That Caught a Voice"]
  n296["A Cradle That Floats Level"]
  n297["An Island That Vanishes at High Tide"]
  n298["North Woven Into a Mat"]
  n299["Left Boot, Right Boot"]
  n300["Stories Found Under Bridges"]
  n301["Bricks Two Fingers Wide"]
  n303["A Scoop That Leaks Down the Handle"]
  n304["The Smallest Leech"]
  n305["The Smell of a Dye After Rain"]
  n307["Fever in the Cistern"]
  n308["Only the Eyes They Were Born With"]
  n309["The Last Forecast She Remembers"]
  n310["The Hour She Leaves Out"]
  n311["She Counts Herself Twice"]
  n312["Shapes Behind the Sheet"]
  n313["The Coldest Room"]
  n314["The Same Torn Sleeve"]
  n315["The Way Back to the Orchard"]
  n316["A Deed Under a Sleeping Swan"]
  n317["Room for the Millrace to Change Its Mind"]
  n318["Through Daylight Inside Him"]
  n319["Hands the Refugees Outgrow"]
  n320["A Rule for the Watch"]
  n321["A Tooth Scratched by the Handle"]
  n322["A Stove for the Whole Row"]
  n323["A Dye for the Drowned"]
  n324["Tomorrow’s Wind"]
  n325["A Map That Agrees with the Water"]
  n326["A Voice of Its Own"]
  n327["Boots That Fit Somebody"]
  n328["A Hand for a New Petition"]
  n329["Five at the Line"]
  n330["The Cradle with No Tooth"]
  n331["The Foundry That Made the Doors"]
  n332["The Net of Every Colour"]
  n333["Whose Wind It Is"]
  n334["The Mill and the Map"]
  n335["The Silhouette That Wanted a Face"]
  n336["The Daughter Walks the Orchard"]
  n337["Every Hand in the Box"]
  n338["The Last of the Five"]
  n339["A First for Everyone"]
  n340["Peat for the Smiths"]
  n341["The Net Comes Back Full"]
  n342["The Girl Who Reads the Wind"]
  n343["The Sluice Everyone Paid For"]
  n344["The Veil Grows Thin"]
  n345["The Shoots Bear"]
  n346["The First Bridge Vote"]
  n347["The Wardens Take the Oath"]
  n348["The Cradle Sheds Fill"]
  n349["The Cut in the Bog"]
  n350["The Dyer’s Daughter Goes to Sea"]
  n351["The Storm the Girl Missed"]
  n352["The River Floods Anyway"]
  n353["Uma Walks to Market"]
  n354["The Sour Cider Sells"]
  n355["The New Causeway Opens"]
  n356["The First Sworn Crossing"]
  n357["The Bell Babies Grow"]
  n358["The Net Woman’s Name"]
  n359["The Daughter’s First Letter"]
  n360["The Weather House"]
  n361["The Flax Widow’s Cloth"]
  n362["Uma Speaks for Herself"]
  n363["The Cider Ring Grows"]
  n364["The Causeway Market"]
  n365["The Crowded Bridge"]
  n366["The Three Walk to the Pool"]
  n367["The First Fisher’s Net"]
  n368["The Colour You Cannot Smell"]
  n369["The Weather House Roof"]
  n370["The Cloth Goes Round"]
  n371["Uma at the Wedding"]
  n372["The Second Ring Bears"]
  n373["The Builders’ Stalls"]
  n280 --> n281
  n281 --> n282
  n283 --> n284
  n285 --> n286
  n287 --> n288
  n288 --> n289
  n289 --> n290
  n290 --> n291
  n287 --> n292
  n292 --> n293
  n293 --> n294
  n294 --> n295
  n295 --> n296
  n287 --> n297
  n297 --> n298
  n298 --> n299
  n299 --> n300
  n300 --> n301
  n302 --> n303
  n303 --> n304
  n304 --> n305
  n306 --> n307
  n307 --> n308
  n308 --> n309
  n306 --> n310
  n310 --> n311
  n311 --> n312
  n306 --> n313
  n313 --> n314
  n314 --> n315
  n280 --> n316
  n316 --> n317
  n280 --> n318
  n318 --> n319
  n291 --> n320
  n296 --> n321
  n301 --> n322
  n305 --> n323
  n309 --> n324
  n317 --> n325
  n312 --> n326
  n315 --> n327
  n319 --> n328
  n320 --> n329
  n321 --> n330
  n322 --> n331
  n323 --> n332
  n324 --> n333
  n325 --> n334
  n326 --> n335
  n327 --> n336
  n328 --> n337
  n329 --> n338
  n330 --> n339
  n331 --> n340
  n332 --> n341
  n333 --> n342
  n334 --> n343
  n335 --> n344
  n336 --> n345
  n337 --> n346
  n338 --> n347
  n339 --> n348
  n340 --> n349
  n341 --> n350
  n342 --> n351
  n343 --> n352
  n344 --> n353
  n345 --> n354
  n346 --> n355
  n347 --> n356
  n348 --> n357
  n349 --> n358
  n350 --> n359
  n351 --> n360
  n352 --> n361
  n353 --> n362
  n354 --> n363
  n355 --> n364
  n356 --> n365
  n357 --> n366
  n358 --> n367
  n359 --> n368
  n360 --> n369
  n361 --> n370
  n362 --> n371
  n363 --> n372
  n364 --> n373
```

### Warden Reed

```mermaid
flowchart LR
  n374(["Heron Night"])
  n375["The Fog Came to Collect Our Outlines"]
  n376["What the Oil Leaves"]
  n377["Only the Word Open"]
  n378["Words Written Twice"]
  n379["An Oily Smell and a Marriage Date"]
  n380["Three Spoonfuls for a Love Letter"]
  n381["The Sweetest Names in the Sieve"]
  n382["Other People’s Homes"]
  n383["Six Shy Proposals"]
  n384["A Home She Dreamed Of"]
  n385["The Seventh Letter"]
  n386["The House in the Lamp Oil"]
  n387["The Lamp Keeper’s Wedding"]
  n388["The Sorter’s Last Address"]
  n389["The Lamp Keeper’s First Child"]
  n390["The Sorter Reads Again"]
  n391["The Landing Child’s First Letter"]
  n392["The Sorter’s Chair"]
  n393["Wendell Writes Back"]
  n394["The New Sorter Sits"]
  n374 --> n375
  n374 --> n376
  n376 --> n377
  n377 --> n378
  n378 --> n379
  n374 --> n380
  n380 --> n381
  n381 --> n382
  n379 --> n383
  n382 --> n384
  n383 --> n385
  n384 --> n386
  n385 --> n387
  n386 --> n388
  n387 --> n389
  n388 --> n390
  n389 --> n391
  n390 --> n392
  n391 --> n393
  n392 --> n394
```

### The Graven Road

```mermaid
flowchart LR
  n395(["A Roof Made of Weather"])
  n396(["The Hunger That Asked to Be Taxed"])
  n398(["The Dead Vote No"])
  n103(["Seven Lamps for Six Streets"])
  n400(["The Ninth Mile Table"])
  n406(["The Unsent Letters"])
  n410(["The Last Drove"])
  n283["The Child Older Than the Road"]
  n397["Thirteen Pilgrims, One Pair of Feet"]
  n399["The Acre Crossed a Border"]
  n401["Thirty Strangers in His Seat"]
  n402["The Seat That Answered"]
  n403["The Cuts That Healed"]
  n404["Forty Suppers Waiting"]
  n405["A Number Inside a Spoon"]
  n407["Paired by What They Forget"]
  n408["Blankets That Pull Towards Home"]
  n409["Two Small Measures"]
  n411["The Ford Full of Nails"]
  n412["A Blunt Cross in Mittens"]
  n413["Whorls Under a Pad"]
  n414["She Let the Dead Object"]
  n415["A Wheel That Sings the Names"]
  n416["Mending One Shoe While You Wear the Other"]
  n417["Sound Wood From Broken Wheels"]
  n418["Moss on the Other Face"]
  n419["Bells a Note Apart"]
  n420["A Tuft From a Retired Packhorse"]
  n421["The Richest Colour"]
  n422["Around the Bend"]
  n423["Home Before Destination"]
  n424["Stars Under the Awning"]
  n425["The Raid the Widow Hid From"]
  n426["A Stall That Makes You Sit"]
  n427["Light Work for an Old Mare"]
  n428["The Road the Stars Drew"]
  n429["A Wheel for the Next Wedding"]
  n430["The Raider’s Name"]
  n431["A Bench for the Couriers"]
  n432["The Mare’s Old Paddock"]
  n433["The Cart Under the Stars"]
  n434["The Wheel That Will Not Sing"]
  n435["The Old Farm Gate"]
  n436["The Aunts Strike"]
  n437["The Mare’s Last Season"]
  n438["The Crossroads Star"]
  n439["A Wheel for Ferran"]
  n440["The First Harvest at the Farm"]
  n441["The Aunts Open a House"]
  n442["The Mare’s Tuft Is Plaited"]
  n443["The Crossroads Is Mapped"]
  n444["The Smith Sings"]
  n445["The Two Farms Marry"]
  n446["The Riders’ House Burns"]
  n447["The Filly Runs"]
  n448["The Surveyor’s Evening Ride"]
  n449["The Wheelwright’s Child"]
  n450["The Wedding of the Two Farms"]
  n451["The Riders Raise the Roof"]
  n452["The Milestone Race"]
  n453["The Crossroads Appears"]
  n454["The Boy Makes a Wheel"]
  n395 --> n283
  n396 --> n397
  n398 --> n399
  n103 --> n399
  n400 --> n401
  n401 --> n402
  n402 --> n403
  n403 --> n404
  n404 --> n405
  n406 --> n407
  n407 --> n408
  n408 --> n409
  n410 --> n411
  n411 --> n412
  n412 --> n413
  n413 --> n414
  n414 --> n415
  n410 --> n416
  n416 --> n417
  n417 --> n418
  n418 --> n419
  n419 --> n420
  n400 --> n421
  n421 --> n422
  n422 --> n423
  n423 --> n424
  n405 --> n425
  n409 --> n426
  n420 --> n427
  n424 --> n428
  n415 --> n429
  n425 --> n430
  n426 --> n431
  n427 --> n432
  n428 --> n433
  n429 --> n434
  n430 --> n435
  n431 --> n436
  n432 --> n437
  n433 --> n438
  n434 --> n439
  n435 --> n440
  n436 --> n441
  n437 --> n442
  n438 --> n443
  n439 --> n444
  n440 --> n445
  n441 --> n446
  n442 --> n447
  n443 --> n448
  n444 --> n449
  n445 --> n450
  n446 --> n451
  n447 --> n452
  n448 --> n453
  n449 --> n454
```

### Graven March

```mermaid
flowchart LR
  n282(["Every Door Has Mother’s Voice"])
  n398(["The Dead Vote No"])
  n456(["Eleven Carts"])
  n460(["Unreported"])
  n465(["The Muster Cask"])
  n470(["The Orchard Below"])
  n475(["The Antlered Cairn"])
  n479(["The Bell Without a Tower"])
  n280(["The Door in Mother’s Rib"])
  n488(["The Fold Below"])
  n490(["The Inverted Crown"])
  n395["A Roof Made of Weather"]
  n455["The Winter the Cairns Learned to Keep"]
  n457["A Village Taken Off the Map"]
  n458["A Road That Follows Her"]
  n459["Only the Way Home"]
  n461["Memories for Safe Routes"]
  n462["Testimony Leads to Graves"]
  n463["Mismatched Pairs"]
  n464["Payments for Misreported Bodies"]
  n466["Checked Twice"]
  n467["A Nest of Winter Wrens"]
  n468["The Prettiest Root"]
  n469["The Wool It Lost Last Spring"]
  n471["Vegetables Nobody Mourns"]
  n472["A Space Left at the End"]
  n473["One Loose Stone"]
  n474["Brown Grass on the North Face"]
  n476["The Pitch That Makes It Look Up"]
  n477["Stones Moved Towards the Deserters"]
  n478["Recording Tomorrow’s Tolls"]
  n480["The Repair While the Mourners Walk"]
  n481["Forty Shrouds for Seven"]
  n482["Seven Officers Playing Dice"]
  n483["Half an Inch"]
  n484["A Compass Pointing at a Sleeper"]
  n485["The Rope Wide Enough for Graves"]
  n486["A Door Older Than the World"]
  n487["A Coat With Spare Sleeves"]
  n489["Counting the Heads"]
  n491["The First Graft"]
  n492["A Map to a Real Home"]
  n493["A Calf Among the Sheep"]
  n494["A Yard Wider Than It Was"]
  n495["A Patrol That Reports True"]
  n496["The New Bell Rings"]
  n497["The Other Thirty-Three"]
  n498["Half a Wagon"]
  n499["The Seam Left Open"]
  n500["A Map for the Ashes"]
  n501["The Shearing of the Calf"]
  n502["The Wall Around the Yard"]
  n503["The First True Count"]
  n504["The Bell on the Road Without a Tower"]
  n505["Letters to the Thirty-Three"]
  n506["A New Axle for the Court"]
  n507["The Coat That Grows with Them"]
  n508["The Beekeeper’s Return"]
  n509["The Badger Calf Is Sold"]
  n510["The Farmer in the Yard"]
  n511["The Patrol Is Tested"]
  n512["The Widows’ Bell Rings for a Third"]
  n513["The Two Who Cursed"]
  n514["The Wagon Carries a Verdict"]
  n515["The First Child Who Finished"]
  n516["The New Bee Wall"]
  n517["The Calf Has a Calf"]
  n518["The Farmer’s Field Is Sown"]
  n519["The Patrol Tests the Tithe"]
  n520["The Third Note Is Cast"]
  n521["The Family Stays a Night"]
  n522["The Hound’s Verdict"]
  n523["The Finished Coat Teaches"]
  n524["The Honey from the Wall"]
  n525["Plain Wins a Prize"]
  n526["The Grumbler’s First Barley"]
  n527["The Patrol Grows Up"]
  n528["The Kitchen Bell Travels"]
  n529["The Grandmother’s Song Sung"]
  n530["The Hound Has Pups"]
  n531["The Circle Has a Name"]
  n532["The Bitter Honey Given"]
  n533["Plain Goes to Judge"]
  n534["The Grumbler’s Cask Shared"]
  n535["The First Agent from the March"]
  n536["The Bell Across the Salt"]
  n537["The Song Goes Home"]
  n538["The Pups Go Out"]
  n539["The Circle in the Register"]
  n282 --> n395
  n398 --> n455
  n456 --> n457
  n457 --> n458
  n458 --> n459
  n460 --> n461
  n461 --> n462
  n462 --> n463
  n463 --> n464
  n465 --> n466
  n466 --> n467
  n467 --> n468
  n468 --> n469
  n470 --> n471
  n471 --> n472
  n472 --> n473
  n473 --> n474
  n475 --> n476
  n476 --> n477
  n477 --> n478
  n479 --> n478
  n456 --> n480
  n480 --> n481
  n481 --> n482
  n460 --> n483
  n483 --> n484
  n484 --> n485
  n280 --> n486
  n486 --> n487
  n488 --> n489
  n490 --> n491
  n459 --> n492
  n469 --> n493
  n474 --> n494
  n464 --> n495
  n478 --> n496
  n482 --> n497
  n485 --> n498
  n487 --> n499
  n492 --> n500
  n493 --> n501
  n494 --> n502
  n495 --> n503
  n496 --> n504
  n497 --> n505
  n498 --> n506
  n499 --> n507
  n500 --> n508
  n501 --> n509
  n502 --> n510
  n503 --> n511
  n504 --> n512
  n505 --> n513
  n506 --> n514
  n507 --> n515
  n508 --> n516
  n509 --> n517
  n510 --> n518
  n511 --> n519
  n512 --> n520
  n513 --> n521
  n514 --> n522
  n515 --> n523
  n516 --> n524
  n517 --> n525
  n518 --> n526
  n519 --> n527
  n520 --> n528
  n521 --> n529
  n522 --> n530
  n523 --> n531
  n524 --> n532
  n525 --> n533
  n526 --> n534
  n527 --> n535
  n528 --> n536
  n529 --> n537
  n530 --> n538
  n531 --> n539
```

### Cairnmarket

```mermaid
flowchart LR
  n398(["The Dead Vote No"])
  n455(["The Winter the Cairns Learned to Keep"])
  n541(["A Penny for a Name"])
  n540["The Graves Grew Upward"]
  n542["The Sixth Stool"]
  n543["A Refund for a Missed Wake"]
  n544["A Sixth Cup on Credit"]
  n545["The Same Bent Coin"]
  n546["A Confession in the Cane"]
  n547["A Wet Paw on the Empty Stool"]
  n548["A Wake the Fox Attended"]
  n549["The Stool Left for a Dog"]
  n550["A Wake for the Usher"]
  n551["The Usher Retires"]
  n552["Orlo’s Own Wake"]
  n553["The New Usher’s First Wake"]
  n398 --> n540
  n455 --> n540
  n541 --> n542
  n542 --> n543
  n543 --> n544
  n544 --> n545
  n545 --> n546
  n546 --> n547
  n547 --> n548
  n548 --> n549
  n549 --> n550
  n550 --> n551
  n551 --> n552
  n552 --> n553
```

### Sluice Chapel

```mermaid
flowchart LR
  n554(["The Twentieth Barge"])
  n559(["The Drowning Font"])
  n563(["The River That Remembers Backward"])
  n555["Rent by the Inch"]
  n556["The Part for the Lowest Gate"]
  n557["The Eighth Cough"]
  n558["The First Boundary Stone"]
  n560["The Tally Under the Tongue"]
  n561["The Second Note"]
  n562["Every Door Sings"]
  n564["The Gates Turned Round"]
  n565["Fresh Cuts in the Rain"]
  n566["The Singers Grown Young"]
  n567["The Old Bank of the River"]
  n568["A Door for Every Voice"]
  n569["Years Handed Back"]
  n570["The Drowned Orchard Bears"]
  n571["The Door That Sings Flat"]
  n572["A Year for the River"]
  n573["The Orchard on Dry Land"]
  n574["The Lock Town Chorus"]
  n575["The River Asks for a Singer"]
  n576["The Village Bell Rings"]
  n577["The Street Tune Is Written"]
  n578["The River Singer Chosen"]
  n579["The Bell Raised"]
  n580["The Doors Are Repainted"]
  n581["The River Singer Falls Silent"]
  n582["The Bell Above Water"]
  n583["The Singing Doors Dry"]
  n584["The River Hears the Man"]
  n554 --> n555
  n555 --> n556
  n556 --> n557
  n557 --> n558
  n559 --> n560
  n560 --> n561
  n561 --> n562
  n563 --> n564
  n564 --> n565
  n565 --> n566
  n558 --> n567
  n562 --> n568
  n566 --> n569
  n567 --> n570
  n568 --> n571
  n569 --> n572
  n570 --> n573
  n571 --> n574
  n572 --> n575
  n573 --> n576
  n574 --> n577
  n575 --> n578
  n576 --> n579
  n577 --> n580
  n578 --> n581
  n579 --> n582
  n580 --> n583
  n581 --> n584
```

### Hollow Abbey

```mermaid
flowchart LR
  n100(["A Sun Small Enough"])
  n285(["The Bell That Forgot You"])
  n219(["Maintenance Window for a Miracle"])
  n588(["The Flayed Choir"])
  n593(["The Answer Beat"])
  n596(["The Last Bed"])
  n604(["The Unfinished Clause"])
  n610(["The Second Fever Returns"])
  n614(["The Close Grave"])
  n111(["The Saint Cast Two Shadows"])
  n585["The Heresy of a Gentle Horizon"]
  n586["A Bell Is Paid in Silence"]
  n587["An Echo Arrived First"]
  n589["Letters Dried Unread"]
  n590["Tapers from the Ends"]
  n591["The Name Under the Bench"]
  n592["Feverfew and the Latch"]
  n594["Paths of Night Birds"]
  n595["The Corridor That Forgot"]
  n597["The Warm Brick"]
  n598["Yesterday’s Patient"]
  n599["The Loose Headboard"]
  n600["The Bed Beneath"]
  n601["Two Bricks, Charged One"]
  n602["The Missing Notices"]
  n603["Maps in the Heels"]
  n605["A Laugh in the Drops"]
  n606["A Channel Past the Seal"]
  n607["The Tongue Returned"]
  n608["An Echo That Informs"]
  n609["The Rain Inside the Armour"]
  n611["Between Both Sleepers"]
  n612["Eleven Warm Pillowcases"]
  n613["The Ward Booked Twice"]
  n615["The Eighth Stone Blank"]
  n616["Shoes Facing One Grave"]
  n617["The Last Knot Tied"]
  n618["Bells in Her Bones"]
  n619["The Saint Who Performs Miracles"]
  n620["A Worker Who Can Stop It"]
  n621["A Stitch to Find the Tear"]
  n622["The Pipe That Confessed"]
  n623["The Verse in Her Throat"]
  n624["Twice for Every Pull"]
  n625["Every Slate One Note"]
  n626["Tablets Gone Soft"]
  n627["A Basin with No Handle"]
  n628["The Child in the Empty Ward"]
  n629["One Harmless Promise"]
  n630["A Name the Ledger Took"]
  n631["A Spindle of Old Thread"]
  n632["One Beat for Sleep"]
  n633["A Handspan for the Living"]
  n634["Spokes Like Knocking"]
  n635["Fans on a Windless Day"]
  n636["A Bed of Feverfew"]
  n637["A Door That Remembers"]
  n638["A Pair of Heels That Matched"]
  n639["The Gate and the Garden"]
  n640["Feverfew for the Road"]
  n641["The Door That Remembered Too Much"]
  n642["The Map in a Child’s Shoe"]
  n643["The First Sick Traveller"]
  n644["The Feverfew Road in Winter"]
  n645["The Scriptorium Page"]
  n646["The Laundry Girl’s Wage"]
  n647["The Traveller Recovers"]
  n648["The Feverfew Seed Bank"]
  n649["The Bricked Room Opened"]
  n650["The Laundry Girl Writes"]
  n651["The Mapmaker’s Road Home"]
  n652["The Feverfew Crosses the Salt"]
  n653["The Sisters’ Names"]
  n654["The Laundry Book"]
  n655["The Edge of the Map"]
  n656["The Fever Road Jars"]
  n657["The Sisters Sign"]
  n658["The Laundry Book Read"]
  n100 --> n585
  n285 --> n586
  n219 --> n586
  n285 --> n587
  n586 --> n587
  n588 --> n589
  n589 --> n590
  n590 --> n591
  n591 --> n592
  n593 --> n594
  n594 --> n595
  n596 --> n597
  n597 --> n598
  n598 --> n599
  n599 --> n600
  n600 --> n601
  n601 --> n602
  n602 --> n603
  n604 --> n605
  n605 --> n606
  n606 --> n607
  n607 --> n608
  n608 --> n609
  n610 --> n611
  n611 --> n612
  n612 --> n613
  n614 --> n615
  n615 --> n616
  n616 --> n617
  n111 --> n618
  n618 --> n619
  n619 --> n620
  n588 --> n621
  n621 --> n622
  n622 --> n623
  n593 --> n624
  n624 --> n625
  n596 --> n626
  n626 --> n627
  n627 --> n628
  n604 --> n629
  n629 --> n630
  n588 --> n631
  n593 --> n632
  n614 --> n633
  n614 --> n634
  n596 --> n635
  n592 --> n636
  n595 --> n637
  n603 --> n638
  n609 --> n639
  n636 --> n640
  n637 --> n641
  n638 --> n642
  n639 --> n643
  n640 --> n644
  n641 --> n645
  n642 --> n646
  n643 --> n647
  n644 --> n648
  n645 --> n649
  n646 --> n650
  n647 --> n651
  n648 --> n652
  n649 --> n653
  n650 --> n654
  n651 --> n655
  n652 --> n656
  n653 --> n657
  n654 --> n658
```

### Gloamharbor

```mermaid
flowchart LR
  n659(["Thirteen Throats"])
  n285(["The Bell That Forgot You"])
  n661(["The Black Reef"])
  n667(["Purple Sails"])
  n673(["The Figurehead"])
  n396["The Hunger That Asked to Be Taxed"]
  n660["The Harbor Rang Below the Tide"]
  n662["The Temperature of a Wreck"]
  n663["Rung Through the Flood"]
  n664["Salt for the Departed"]
  n665["One Pearl Too Many"]
  n666["Every Seventh Tide"]
  n668["Seven Women Turned"]
  n669["The Wife Without a Token"]
  n670["A Third Ship Under One Name"]
  n671["Pleas in the Margin"]
  n672["The Bride with Another Face"]
  n674["The Locker That Writes"]
  n675["The Last Faded Stripe"]
  n676["Forty and One"]
  n677["Pockets in the Curtains"]
  n678["Rubbings Before the Paint"]
  n679["A Tune for Every Quay"]
  n680["The Split Below the Name"]
  n681["Cold Stones at the Wall"]
  n682["Mint in the Anchor Socket"]
  n683["The First Child Across"]
  n684["A Strand from Every Cable"]
  n685["A Bench in the Bow"]
  n686["A Face for the Sister"]
  n687["Moorings on the Reef"]
  n688["The Last Strand Saved"]
  n689["The Tender Agnes Springs a Plank"]
  n690["Two Faces on the Quay"]
  n691["What the Moorings Held"]
  n692["A Cable of a Hundred Strands"]
  n693["Bessie’s Last Tide"]
  n694["The Face in the Portrait"]
  n695["The Pilots’ Last Sounding"]
  n696["The Swing Breaks"]
  n697["Bessie on the Quay"]
  n698["The Portrait Unveiled"]
  n699["The Short Channel Buoyed"]
  n700["The New Gantry"]
  n701["Bessie’s Last Correction"]
  n702["The Portrait Weathers"]
  n703["The Channel Named"]
  n704["The Swing Champion"]
  n705["The Helm Takes the Shore"]
  n706["Her Face Painted Again"]
  n707["The Pilot’s Name on the Buoy"]
  n708["The Swing Contest"]
  n659 --> n396
  n285 --> n660
  n661 --> n662
  n662 --> n663
  n663 --> n664
  n664 --> n665
  n665 --> n666
  n667 --> n668
  n668 --> n669
  n669 --> n670
  n670 --> n671
  n671 --> n672
  n673 --> n674
  n674 --> n675
  n675 --> n676
  n676 --> n677
  n677 --> n678
  n659 --> n679
  n679 --> n680
  n680 --> n681
  n681 --> n682
  n682 --> n683
  n683 --> n684
  n666 --> n685
  n672 --> n686
  n678 --> n687
  n684 --> n688
  n685 --> n689
  n686 --> n690
  n687 --> n691
  n688 --> n692
  n689 --> n693
  n690 --> n694
  n691 --> n695
  n692 --> n696
  n693 --> n697
  n694 --> n698
  n695 --> n699
  n696 --> n700
  n697 --> n701
  n698 --> n702
  n699 --> n703
  n700 --> n704
  n701 --> n705
  n702 --> n706
  n703 --> n707
  n704 --> n708
```

### Salt Waste

```mermaid
flowchart LR
  n709(["The Blind Serai"])
  n716(["The Bitter Road"])
  n710["The Gourd Line"]
  n711["North an Octave Low"]
  n712["The Eighth Horizon"]
  n713["Clear Glass, Honest"]
  n714["Freight for Empty Boots"]
  n715["Both Halves of a Vow"]
  n717["The Drum After Dark"]
  n718["The Wreck Moved Again"]
  n719["Cups on the Hidden Path"]
  n720["A Scale with No Tooth"]
  n721["A Pair for the Muleteers"]
  n722["A Voice the Salt Kept"]
  n723["Every Cup Accounted For"]
  n724["The Glass That Saved a Caravan"]
  n725["The Voice That Was Orren’s"]
  n726["The Spring Moves"]
  n727["The Lens Box Goes South"]
  n728["A Voice for the Salt House"]
  n729["The Old Spring Returns"]
  n730["The Southern Glassmaker"]
  n731["Orren’s Own Word"]
  n732["The Spring Between Two"]
  n733["The Southern Glass Returns"]
  n734["Orren and the Old Carrier"]
  n735["The Spring Calendar Breaks"]
  n736["Dovet Goes South"]
  n737["Orren Speaks at the End"]
  n738["The Drought Calendar"]
  n709 --> n710
  n710 --> n711
  n711 --> n712
  n712 --> n713
  n709 --> n714
  n714 --> n715
  n716 --> n717
  n717 --> n718
  n718 --> n719
  n716 --> n720
  n713 --> n721
  n715 --> n722
  n719 --> n723
  n721 --> n724
  n722 --> n725
  n723 --> n726
  n724 --> n727
  n725 --> n728
  n726 --> n729
  n727 --> n730
  n728 --> n731
  n729 --> n732
  n730 --> n733
  n731 --> n734
  n732 --> n735
  n733 --> n736
  n734 --> n737
  n735 --> n738
```

### Salt Waste Frontier

```mermaid
flowchart LR
  n739(["White Wells"])
  n747(["Destination Erased"])
  n751(["Destination Without Land"])
  n740["The First Draw"]
  n741["The Mark That Rose"]
  n742["The Cup That Pours Back"]
  n743["A Hair a Market Day"]
  n744["The Cart That Rides Low"]
  n745["Figs in Wet Moss"]
  n746["Six Figs in the Cistern"]
  n748["The Well With No Bottom"]
  n749["A Name for a New Star"]
  n750["The Mirage Drawn Once"]
  n752["A Week on One Cord"]
  n753["A Notch for Every Journey"]
  n754["Shade for One Cup"]
  n755["Grafts from the Storm"]
  n756["The Well That Followed"]
  n757["The First Fig"]
  n758["A Book of Years It Was Not"]
  n759["A Well in the Market"]
  n760["A Fig for Every Family"]
  n761["The Mirage Came Back"]
  n762["The Thread Pulls Tight"]
  n763["The Figs’ First Winter"]
  n764["The Mirage of the Mirage"]
  n765["The Old Woman Spring Speaks"]
  n766["The Fig Under Glass"]
  n767["Esme Draws Herself"]
  n768["The Spring in the Waste"]
  n769["The Glass House Cracks"]
  n770["Esme Teaches the Horizon"]
  n771["The Waste Well Keeper"]
  n772["The Glass House Reglazed"]
  n773["The Mirage School"]
  n774["The Well Keeper’s Letter"]
  n739 --> n740
  n740 --> n741
  n741 --> n742
  n742 --> n743
  n743 --> n744
  n744 --> n745
  n745 --> n746
  n747 --> n748
  n748 --> n749
  n749 --> n750
  n751 --> n752
  n752 --> n753
  n753 --> n754
  n754 --> n755
  n755 --> n756
  n746 --> n757
  n750 --> n758
  n756 --> n759
  n757 --> n760
  n758 --> n761
  n759 --> n762
  n760 --> n763
  n761 --> n764
  n762 --> n765
  n763 --> n766
  n764 --> n767
  n765 --> n768
  n766 --> n769
  n767 --> n770
  n768 --> n771
  n769 --> n772
  n770 --> n773
  n771 --> n774
```

### Veil Coast

```mermaid
flowchart LR
  n775(["The Drowned Register"])
  n780(["The Third Knot"])
  n783(["The Kept Light"])
  n776["Six Turned Away"]
  n777["Callers Expected Tomorrow"]
  n778["The Small Warm Outline"]
  n779["The Seventh Bunk"]
  n781["The First Cry"]
  n782["Small Enough for the Sling"]
  n784["The Ladder Not Climbed"]
  n785["Breathing the Right Way"]
  n786["A Bunk Made Up"]
  n787["After the Ninety Days"]
  n788["Both Ways Through the Door"]
  n789["The Woman in the Long Bunk"]
  n790["A New Sling on the Hook"]
  n791["The Open Door Closes"]
  n792["A Bunk for Every Daughter"]
  n793["The Baby Chooses"]
  n794["The Door Keeper"]
  n795["The Bunk Room Names"]
  n796["The Girl on the Steps"]
  n797["The Keeper’s First Crossing"]
  n798["The Children Carve the Wave"]
  n799["The Two Mothers Knot"]
  n800["The Door in Winter"]
  n801["The Headboard at Sea"]
  n802["The Girl’s Own Knot"]
  n803["What Came Through the Door"]
  n775 --> n776
  n776 --> n777
  n777 --> n778
  n778 --> n779
  n780 --> n781
  n781 --> n782
  n783 --> n784
  n784 --> n785
  n779 --> n786
  n782 --> n787
  n785 --> n788
  n786 --> n789
  n787 --> n790
  n788 --> n791
  n789 --> n792
  n790 --> n793
  n791 --> n794
  n792 --> n795
  n793 --> n796
  n794 --> n797
  n795 --> n798
  n796 --> n799
  n797 --> n800
  n798 --> n801
  n799 --> n802
  n800 --> n803
```

### Ember Gate

```mermaid
flowchart LR
  n219(["Maintenance Window for a Miracle"])
  n805(["The Street That Must Burn Once"])
  n806(["The Trapper’s Door"])
  n811(["Lava Night"])
  n804["The Furnace Inhaled Our Names"]
  n807["The Basket Set Down"]
  n808["The Blank Age Column"]
  n809["The Old Woman’s Laugh"]
  n810["One Year at a Time"]
  n812["The Cane That Leafed"]
  n813["Cards Between the Ash"]
  n814["A Bubble in Every Bottle"]
  n815["The First Dozen Warm"]
  n816["The Tenth Bead Twice"]
  n817["A Card for the Hundredth Year"]
  n818["The Master’s Glass"]
  n819["The Porter’s Own Birthday"]
  n820["The Nephew’s First Bead"]
  n821["A Card for the Next Porter"]
  n822["The Grey Bead Examines Gorse"]
  n823["The Porter Girl’s First Card"]
  n824["Gorse’s Flaw"]
  n825["The Gate Supper Guest"]
  n826["The Nephew’s Own Flaw"]
  n219 --> n804
  n805 --> n804
  n806 --> n807
  n807 --> n808
  n808 --> n809
  n809 --> n810
  n811 --> n812
  n812 --> n813
  n813 --> n814
  n814 --> n815
  n815 --> n816
  n810 --> n817
  n816 --> n818
  n817 --> n819
  n818 --> n820
  n819 --> n821
  n820 --> n822
  n821 --> n823
  n822 --> n824
  n823 --> n825
  n824 --> n826
```

### Salt Watch

```mermaid
flowchart LR
  n285(["The Bell That Forgot You"])
  n828(["The Bitter Guard"])
  n833(["The Twentieth Tower"])
  n827["The Well Drank the Way Home"]
  n829["Sweat in the Bushel"]
  n830["Tax Paid in Tears"]
  n831["The Wheel With One Stain"]
  n832["An Appeal for Dinner"]
  n834["The Vat That Stays Clear"]
  n835["A Dinner for the Winner"]
  n836["Brine Back to Its Intake"]
  n837["Shares Sold to the Dead"]
  n838["Five Appeals at Once"]
  n839["The Widows’ Well"]
  n840["The Captain’s Own Appeal"]
  n841["The Well Under the Second Well"]
  n842["The New Captain of the Watch"]
  n843["The Diggers’ Descendants"]
  n844["The Captain’s Appeal"]
  n845["The Well Pays the Great-Grandson"]
  n846["The Wall Wedding Child"]
  n847["The Well Rope Frays"]
  n285 --> n827
  n828 --> n829
  n829 --> n830
  n830 --> n831
  n831 --> n832
  n833 --> n834
  n834 --> n835
  n835 --> n836
  n836 --> n837
  n832 --> n838
  n837 --> n839
  n838 --> n840
  n839 --> n841
  n840 --> n842
  n841 --> n843
  n842 --> n844
  n843 --> n845
  n844 --> n846
  n845 --> n847
```

### Cinderward

```mermaid
flowchart LR
  n104(["The Hospice Grows a Heart"])
  n848(["The King of Ash"])
  n849(["The Cost That Learned to Vote"])
  n851(["The Lung-Tax"])
  n852(["The Kiln Knight"])
  n862(["The Borrowed Pulse"])
  n869(["The Sealed Chimney"])
  n880(["The Great Spill"])
  n885(["The Missing Rest"])
  n398["The Dead Vote No"]
  n850["The Machine’s Widowed Minute"]
  n805["The Street That Must Burn Once"]
  n853["The Colour of a Kitchen"]
  n854["The Mould of a Hand"]
  n855["Pots That Do Not Ring"]
  n856["A Splinter of Every Mould"]
  n857["Birds on the Backs of Tiles"]
  n858["Dust on the Oil"]
  n859["Blue Glass First"]
  n860["Ink That Dries Green"]
  n861["Child Height"]
  n863["The Hand They Signed With"]
  n864["The Sigh Before the Dial"]
  n865["Room Left in the Sleeve"]
  n866["Legs That Learned the Slope"]
  n867["Fifty Right Hands"]
  n868["The Seventh Cup Boils"]
  n870["A Door in the Sky"]
  n871["Straight to a Whistle"]
  n872["The Captain’s Complaints"]
  n873["The Wrench That Rocks the Cradle"]
  n874["A Tune on the Boiler"]
  n875["Armour That Feels"]
  n876["The Spouse in the Forge"]
  n877["The Cart Driven by a Bell"]
  n878["The Sister in the Glass Tools"]
  n879["The Older Self Beyond"]
  n881["A Door for a Lost Home"]
  n882["A Cot Kept Empty"]
  n883["A Pantry with an Address"]
  n884["A Map with More Air"]
  n886["The Seventh Spoon"]
  n887["The Last Commission"]
  n888["Stew for the Night Shift"]
  n889["A Bird for the Next Roofer"]
  n890["Warm Enough at Child Height"]
  n891["A Name at the Seventh Place"]
  n892["A Comb Left on the Boiler"]
  n893["Nine Signatures for a Lullaby"]
  n894["The Vent Kitchen"]
  n895["The Bird on the Last Tile"]
  n896["A Thermometer for Every Ward"]
  n897["The Miner’s Other Names"]
  n898["The Comb Goes Home"]
  n899["Ten Signatures"]
  n900["A Kitchen at Every Vent"]
  n901["A Ridge of Birds"]
  n902["The Room Below Freezing"]
  n903["The Collapse Remembered"]
  n904["The Drummed Tune at the Door"]
  n905["The Eleventh Child"]
  n906["The Vent Kitchens’ Cookbook"]
  n907["The Birds Fly Home"]
  n908["The Cold Room Explained"]
  n909["The Foundry Says It"]
  n910["The Tune Reaches the Foundry"]
  n911["The Eleventh Child Hums"]
  n912["The Vent Book Copied"]
  n913["The Thirty-Second Bird"]
  n914["The Glacier Spring Source"]
  n915["The Twelve Names Carried"]
  n916["The Signal Heard Wrong"]
  n917["The Night Shift Words"]
  n104 --> n398
  n848 --> n398
  n849 --> n850
  n851 --> n805
  n852 --> n853
  n853 --> n854
  n854 --> n855
  n855 --> n856
  n856 --> n857
  n848 --> n858
  n858 --> n859
  n859 --> n860
  n860 --> n861
  n862 --> n863
  n863 --> n864
  n864 --> n865
  n865 --> n866
  n866 --> n867
  n867 --> n868
  n869 --> n870
  n870 --> n871
  n871 --> n872
  n872 --> n873
  n873 --> n874
  n851 --> n875
  n875 --> n876
  n876 --> n877
  n877 --> n878
  n878 --> n879
  n880 --> n881
  n881 --> n882
  n882 --> n883
  n869 --> n884
  n885 --> n886
  n886 --> n887
  n887 --> n888
  n857 --> n889
  n861 --> n890
  n868 --> n891
  n874 --> n892
  n883 --> n893
  n888 --> n894
  n889 --> n895
  n890 --> n896
  n891 --> n897
  n892 --> n898
  n893 --> n899
  n894 --> n900
  n895 --> n901
  n896 --> n902
  n897 --> n903
  n898 --> n904
  n899 --> n905
  n900 --> n906
  n901 --> n907
  n902 --> n908
  n903 --> n909
  n904 --> n910
  n905 --> n911
  n906 --> n912
  n907 --> n913
  n908 --> n914
  n909 --> n915
  n910 --> n916
  n911 --> n917
```

### Mirror-Salt Waste

```mermaid
flowchart LR
  n918(["The Reflection Play"])
  n920(["Salt Does Not Lie"])
  n925(["Sunniva’s Brother"])
  n929(["The Witness Glass"])
  n919["The Mirror That Gave Birth to Elsewhere"]
  n921["The Reflection’s Oath"]
  n922["One Fist, Three Confessions"]
  n923["Margins for a Blind Sister"]
  n924["A Recipe for Burning Silver"]
  n926["What Lies Past the East Pane"]
  n927["Four Reflections, One Groom"]
  n928["A Shade Easier to Strip"]
  n930["A Penny to Look"]
  n931["A Rhythm Sold as a Dance"]
  n932["The Lens That Was Cleaned"]
  n933["The Recipe in the Margin"]
  n934["A Pane with No Flaw"]
  n935["The Wagoner Tapped Back"]
  n936["The Clerk’s Brother"]
  n937["The Apprentice’s First Pane"]
  n938["The Wagoner’s Last Well"]
  n939["The Brother Writes Back"]
  n940["The First One Out"]
  n941["The Dancers Learn the Lullaby"]
  n942["The List Behind the Glass"]
  n943["The Woman from Forty Years Ago"]
  n944["The Gallery Dances Slow"]
  n945["The Mirror Hall Letters"]
  n946["The Woman from the Glass Works"]
  n947["The Last Well Inn"]
  n918 --> n919
  n920 --> n921
  n921 --> n922
  n922 --> n923
  n923 --> n924
  n925 --> n926
  n926 --> n927
  n927 --> n928
  n929 --> n930
  n930 --> n931
  n929 --> n932
  n924 --> n933
  n928 --> n934
  n931 --> n935
  n933 --> n936
  n934 --> n937
  n935 --> n938
  n936 --> n939
  n937 --> n940
  n938 --> n941
  n939 --> n942
  n940 --> n943
  n941 --> n944
  n942 --> n945
  n943 --> n946
  n944 --> n947
```

### Anchor Field

```mermaid
flowchart LR
  n104(["The Hospice Grows a Heart"])
  n949(["The Fleet in One Shadow"])
  n950(["Down the Chains"])
  n956(["Bryony’s Stair"])
  n948["The Tide That Refused Harbor"]
  n951["Six Places Laid"]
  n952["New Tenants of the Fallow"]
  n953["The Seventh Order"]
  n954["A Sky Anchor in Public Hands"]
  n955["Soup Bones in the Strongbox"]
  n957["A Guest in the Office"]
  n958["A Ring on the Wrong Finger"]
  n959["Tomorrow’s Date"]
  n960["People and Ballast"]
  n961["Strongbox Soup for the Field"]
  n962["A Ledger for the Crossing"]
  n963["The Twelfth Box"]
  n964["The Family Without a Line"]
  n965["The Captain’s Letter Read"]
  n966["The Mother Comes to Count"]
  n967["The Divers Write Their Own"]
  n968["The Mother Counts a Crossing"]
  n969["The Letter Opened"]
  n970["The Counters’ School"]
  n104 --> n948
  n949 --> n948
  n950 --> n951
  n951 --> n952
  n952 --> n953
  n953 --> n954
  n954 --> n955
  n956 --> n957
  n957 --> n958
  n958 --> n959
  n959 --> n960
  n955 --> n961
  n960 --> n962
  n961 --> n963
  n962 --> n964
  n963 --> n965
  n964 --> n966
  n965 --> n967
  n966 --> n968
  n967 --> n969
  n968 --> n970
```

### Veil Coast Frontier

```mermaid
flowchart LR
  n971(["Rime Lanterns"])
  n949(["The Fleet in One Shadow"])
  n979(["The Inland Tide"])
  n972["Boots Worn Thin"]
  n973["Shoal Depths Sung"]
  n974["The Burner Below the Waterline"]
  n975["Six Rungs Cut"]
  n976["Twelve Last Coals"]
  n977["Three Hulls as One"]
  n978["Orders Under the Tongue"]
  n980["Listening to the Shingle"]
  n981["Baked on the Falling Tide"]
  n982["Wax Warmed in a Coat"]
  n983["Two Boats in the Seams"]
  n984["One Side Fogged"]
  n985["Two Extra Holes"]
  n986["Six Seasons of Rain"]
  n987["A Seam That Opens from Inside"]
  n988["Three Blank Spaces"]
  n989["Green Glass Checked After Dark"]
  n990["Twelve Houses Lit"]
  n991["A Voice Without Stitches"]
  n992["The Old Coastline Fades"]
  n993["A Sieve of Her Own"]
  n994["The Thirteenth Coal"]
  n995["The Name He Could Not Read"]
  n996["The New Coastline"]
  n997["The Glass That Rang Wrong"]
  n998["The Hearth Goes Cold"]
  n999["The Forty-First Name"]
  n1000["The New Dyke Holds"]
  n1001["The Girl Who Sorts by Sound"]
  n1002["Elsin Names an Heir"]
  n1003["The Sister Sails Out"]
  n1004["The Mirror Settles"]
  n1005["The Coast Hums"]
  n1006["The Hearth in a New House"]
  n1007["The Sister Stays"]
  n1008["The Coast Is Surveyed"]
  n1009["The Bell Girl Grows Up"]
  n971 --> n972
  n972 --> n973
  n973 --> n974
  n974 --> n975
  n975 --> n976
  n949 --> n977
  n977 --> n978
  n979 --> n980
  n980 --> n981
  n981 --> n982
  n982 --> n983
  n983 --> n984
  n971 --> n985
  n985 --> n986
  n986 --> n987
  n987 --> n988
  n988 --> n989
  n976 --> n990
  n978 --> n991
  n984 --> n992
  n989 --> n993
  n990 --> n994
  n991 --> n995
  n992 --> n996
  n993 --> n997
  n994 --> n998
  n995 --> n999
  n996 --> n1000
  n997 --> n1001
  n998 --> n1002
  n999 --> n1003
  n1000 --> n1004
  n1001 --> n1005
  n1002 --> n1006
  n1003 --> n1007
  n1004 --> n1008
  n1005 --> n1009
```

### Pale Measure

```mermaid
flowchart LR
  n1010(["The Engine With an Off-Switch"])
  n585(["The Heresy of a Gentle Horizon"])
  n105(["When Noon Came Bleeding"])
  n114(["The Archive of Open Wounds"])
  n1014(["Mercy Has a Mouth"])
  n396(["The Hunger That Asked to Be Taxed"])
  n103(["Seven Lamps for Six Streets"])
  n1016(["The Weigh House"])
  n1021(["The Seed Test"])
  n100(["A Sun Small Enough"])
  n1011["Three Hands on One Lever"]
  n219["Maintenance Window for a Miracle"]
  n1012["The Person the Engine Must Outlive"]
  n849["The Cost That Learned to Vote"]
  n1013["The Face That Noon Borrowed"]
  n1015["A Hunger Needs an Address"]
  n1017["Crumbs in a Baker’s Beard"]
  n1018["Ounces Cast in Pastry Moulds"]
  n1019["Cinnamon in the Judicial Tea"]
  n1020["An Hour Given Away"]
  n1022["Three Days Uneaten"]
  n1023["Crumbs in the Sleeves"]
  n1024["Mice Under the Bench"]
  n1025["The Smallest Mouse"]
  n1026["A Sun the Size of a Plum"]
  n1027["An Hour of Her Own"]
  n1028["A Mouse for Every Scale"]
  n1029["The Little Sun Goes Out"]
  n1030["The Hour Goes to a Sentry"]
  n1031["The Mouse That Found Gold"]
  n1032["The Novice Who Kept a Flame"]
  n1033["The Sentry Stands Down"]
  n1034["The Treasurer’s Ledger"]
  n1035["The Smokeless Flame Spreads"]
  n1036["The Sentry Sleeps"]
  n1037["The Code Is Broken"]
  n1038["The Clean Flame in the City"]
  n1039["The Sentry’s Last Watch"]
  n1040["The Skimmed Coins Returned"]
  n1010 --> n1011
  n1011 --> n219
  n219 --> n1012
  n1012 --> n849
  n585 --> n1013
  n105 --> n1013
  n114 --> n1013
  n1014 --> n1015
  n396 --> n1015
  n103 --> n1015
  n1016 --> n1017
  n1017 --> n1018
  n1018 --> n1019
  n1019 --> n1020
  n1021 --> n1022
  n1022 --> n1023
  n1023 --> n1024
  n1024 --> n1025
  n100 --> n1026
  n1020 --> n1027
  n1025 --> n1028
  n1026 --> n1029
  n1027 --> n1030
  n1028 --> n1031
  n1029 --> n1032
  n1030 --> n1033
  n1031 --> n1034
  n1032 --> n1035
  n1033 --> n1036
  n1034 --> n1037
  n1035 --> n1038
  n1036 --> n1039
  n1037 --> n1040
```

### White Meridian

```mermaid
flowchart LR
  n1041(["Beyond the Last Dial"])
  n1046(["The Gnomon Without a Shadow"])
  n1050(["Where It Hangs"])
  n1042["Name Your First Tree"]
  n1043["Signs That Point Home"]
  n1044["The Cart Beyond the Horizon"]
  n1045["Between Them and the Sky"]
  n1047["A Keeper Still Waiting"]
  n1048["The Owner Asleep on the Meridian"]
  n1049["Three Towns, One Noon"]
  n1051["A Hollow Big Enough for a Noon"]
  n1052["Water That Tastes of Daylight"]
  n1053["A Harness with No Caravan"]
  n1054["Rest at the First Bend"]
  n1055["A Clock That Agrees"]
  n1056["The Tack Room of Lost Caravans"]
  n1057["A Sail for the Exiles"]
  n1058["A Midnight for Three Towns"]
  n1059["The Harness Nobody Claimed"]
  n1060["The Exiles Write Home"]
  n1061["The Clock Carrier Retires"]
  n1062["The Goat Girl Grows Up"]
  n1063["The Shadow Place Visited"]
  n1064["The Three Towns Keep Time"]
  n1065["The Goat Girl’s First Caravan"]
  n1066["The Exiles Return a Visit"]
  n1067["The Apprentices’ Clock"]
  n1068["The Goat Caravan Trades"]
  n1041 --> n1042
  n1042 --> n1043
  n1043 --> n1044
  n1044 --> n1045
  n1046 --> n1047
  n1047 --> n1048
  n1048 --> n1049
  n1050 --> n1051
  n1051 --> n1052
  n1052 --> n1053
  n1045 --> n1054
  n1049 --> n1055
  n1053 --> n1056
  n1054 --> n1057
  n1055 --> n1058
  n1056 --> n1059
  n1057 --> n1060
  n1058 --> n1061
  n1059 --> n1062
  n1060 --> n1063
  n1061 --> n1064
  n1062 --> n1065
  n1063 --> n1066
  n1064 --> n1067
  n1065 --> n1068
```

### Smothered Kiln

```mermaid
flowchart LR
  n1069(["The Silent Watch"])
  n1074(["The Listening Stone"])
  n1078(["Empty Rooms"])
  n1082(["The Last Word"])
  n1070["Blankets Failed on Purpose"]
  n1071["A Family in a Folded Blanket"]
  n1072["The Quilt Over the Crack"]
  n1073["Corrections Through the Boards"]
  n1075["Parsley on the Hottest Graves"]
  n1076["Wool That Smells of the Tenant"]
  n1077["The Wrong Pairs"]
  n1079["A Jar That Coughs"]
  n1080["A Fingerprint Under the Paw"]
  n1081["One Stone Each Time"]
  n1083["Signed for Before the Thief"]
  n1084["His Old Name"]
  n1085["The Weakest Arch"]
  n1086["Every Verse a Minute"]
  n1087["Vows for Two Stokers"]
  n1088["A Stone from Before the Pit"]
  n1089["A Pair That Walked Up"]
  n1090["The Refrain Alone"]
  n1091["A Vow for the Corrector"]
  n1092["The Pile at the Pit Mouth"]
  n1093["The Pair Comes Back Down"]
  n1094["The Cantor’s Apprentice"]
  n1095["The Corrector’s Last Dawn"]
  n1096["The Upside-Down Town Floods"]
  n1097["The Porter Walks Up"]
  n1098["The Apprentice Sings a Wedding"]
  n1099["Keir Is Married Again"]
  n1100["The Town Under the Water"]
  n1101["Varkel Sees the Sky"]
  n1102["The Apprentice Takes the Pit"]
  n1103["Keir Corrects a Child"]
  n1104["The Grain Jars Filled"]
  n1105["Varkel Takes a Name for a Star"]
  n1069 --> n1070
  n1070 --> n1071
  n1071 --> n1072
  n1072 --> n1073
  n1074 --> n1073
  n1074 --> n1075
  n1075 --> n1076
  n1076 --> n1077
  n1078 --> n1079
  n1079 --> n1080
  n1080 --> n1081
  n1082 --> n1083
  n1083 --> n1084
  n1084 --> n1085
  n1085 --> n1086
  n1073 --> n1087
  n1081 --> n1088
  n1077 --> n1089
  n1086 --> n1090
  n1087 --> n1091
  n1088 --> n1092
  n1089 --> n1093
  n1090 --> n1094
  n1091 --> n1095
  n1092 --> n1096
  n1093 --> n1097
  n1094 --> n1098
  n1095 --> n1099
  n1096 --> n1100
  n1097 --> n1101
  n1098 --> n1102
  n1099 --> n1103
  n1100 --> n1104
  n1101 --> n1105
```

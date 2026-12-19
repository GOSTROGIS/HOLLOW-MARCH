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
```

### Dunmire

```mermaid
flowchart LR
  n274(["The Door in Mother’s Rib"])
  n277(["The Child Older Than the Road"])
  n279(["The Bell That Forgot You"])
  n281(["The Empty Seventh Stone"])
  n296(["The Lower Crossing"])
  n300(["The Parish That Walks"])
  n275["The Village Arrives Before Its Dead"]
  n276["Every Door Has Mother’s Voice"]
  n278["Rain Owes the Door an Answer"]
  n280["The Flood That Learned a Last Name"]
  n282["The Unlit Lamp at the End"]
  n283["First Plank, Full Weight"]
  n284["Markers Moved in Her Sleep"]
  n285["One Lucid Crossing a Moon"]
  n286["A Miracle in the Mire"]
  n287["His Own Name From a Living Mouth"]
  n288["Salt That Remembers"]
  n289["The Charm That Caught a Voice"]
  n290["A Cradle That Floats Level"]
  n291["An Island That Vanishes at High Tide"]
  n292["North Woven Into a Mat"]
  n293["Left Boot, Right Boot"]
  n294["Stories Found Under Bridges"]
  n295["Bricks Two Fingers Wide"]
  n297["A Scoop That Leaks Down the Handle"]
  n298["The Smallest Leech"]
  n299["The Smell of a Dye After Rain"]
  n301["Fever in the Cistern"]
  n302["Only the Eyes They Were Born With"]
  n303["The Last Forecast She Remembers"]
  n304["The Hour She Leaves Out"]
  n305["She Counts Herself Twice"]
  n306["Shapes Behind the Sheet"]
  n307["The Coldest Room"]
  n308["The Same Torn Sleeve"]
  n309["The Way Back to the Orchard"]
  n310["A Deed Under a Sleeping Swan"]
  n311["Room for the Millrace to Change Its Mind"]
  n312["Through Daylight Inside Him"]
  n313["Hands the Refugees Outgrow"]
  n314["A Rule for the Watch"]
  n315["A Tooth Scratched by the Handle"]
  n316["A Stove for the Whole Row"]
  n317["A Dye for the Drowned"]
  n318["Tomorrow’s Wind"]
  n319["A Map That Agrees with the Water"]
  n320["A Voice of Its Own"]
  n321["Boots That Fit Somebody"]
  n322["A Hand for a New Petition"]
  n323["Five at the Line"]
  n324["The Cradle with No Tooth"]
  n325["The Foundry That Made the Doors"]
  n326["The Net of Every Colour"]
  n327["Whose Wind It Is"]
  n328["The Mill and the Map"]
  n329["The Silhouette That Wanted a Face"]
  n330["The Daughter Walks the Orchard"]
  n331["Every Hand in the Box"]
  n332["The Last of the Five"]
  n333["A First for Everyone"]
  n334["Peat for the Smiths"]
  n335["The Net Comes Back Full"]
  n336["The Girl Who Reads the Wind"]
  n337["The Sluice Everyone Paid For"]
  n338["The Veil Grows Thin"]
  n339["The Shoots Bear"]
  n340["The First Bridge Vote"]
  n341["The Wardens Take the Oath"]
  n342["The Cradle Sheds Fill"]
  n343["The Cut in the Bog"]
  n344["The Dyer’s Daughter Goes to Sea"]
  n345["The Storm the Girl Missed"]
  n346["The River Floods Anyway"]
  n347["Uma Walks to Market"]
  n348["The Sour Cider Sells"]
  n349["The New Causeway Opens"]
  n350["The First Sworn Crossing"]
  n351["The Bell Babies Grow"]
  n352["The Net Woman’s Name"]
  n353["The Daughter’s First Letter"]
  n354["The Weather House"]
  n355["The Flax Widow’s Cloth"]
  n356["Uma Speaks for Herself"]
  n357["The Cider Ring Grows"]
  n358["The Causeway Market"]
  n274 --> n275
  n275 --> n276
  n277 --> n278
  n279 --> n280
  n281 --> n282
  n282 --> n283
  n283 --> n284
  n284 --> n285
  n281 --> n286
  n286 --> n287
  n287 --> n288
  n288 --> n289
  n289 --> n290
  n281 --> n291
  n291 --> n292
  n292 --> n293
  n293 --> n294
  n294 --> n295
  n296 --> n297
  n297 --> n298
  n298 --> n299
  n300 --> n301
  n301 --> n302
  n302 --> n303
  n300 --> n304
  n304 --> n305
  n305 --> n306
  n300 --> n307
  n307 --> n308
  n308 --> n309
  n274 --> n310
  n310 --> n311
  n274 --> n312
  n312 --> n313
  n285 --> n314
  n290 --> n315
  n295 --> n316
  n299 --> n317
  n303 --> n318
  n311 --> n319
  n306 --> n320
  n309 --> n321
  n313 --> n322
  n314 --> n323
  n315 --> n324
  n316 --> n325
  n317 --> n326
  n318 --> n327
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
```

### Warden Reed

```mermaid
flowchart LR
  n359(["Heron Night"])
  n360["The Fog Came to Collect Our Outlines"]
  n361["What the Oil Leaves"]
  n362["Only the Word Open"]
  n363["Words Written Twice"]
  n364["An Oily Smell and a Marriage Date"]
  n365["Three Spoonfuls for a Love Letter"]
  n366["The Sweetest Names in the Sieve"]
  n367["Other People’s Homes"]
  n368["Six Shy Proposals"]
  n369["A Home She Dreamed Of"]
  n370["The Seventh Letter"]
  n371["The House in the Lamp Oil"]
  n372["The Lamp Keeper’s Wedding"]
  n373["The Sorter’s Last Address"]
  n374["The Lamp Keeper’s First Child"]
  n375["The Sorter Reads Again"]
  n376["The Landing Child’s First Letter"]
  n377["The Sorter’s Chair"]
  n359 --> n360
  n359 --> n361
  n361 --> n362
  n362 --> n363
  n363 --> n364
  n359 --> n365
  n365 --> n366
  n366 --> n367
  n364 --> n368
  n367 --> n369
  n368 --> n370
  n369 --> n371
  n370 --> n372
  n371 --> n373
  n372 --> n374
  n373 --> n375
  n374 --> n376
  n375 --> n377
```

### The Graven Road

```mermaid
flowchart LR
  n378(["A Roof Made of Weather"])
  n379(["The Hunger That Asked to Be Taxed"])
  n381(["The Dead Vote No"])
  n103(["Seven Lamps for Six Streets"])
  n383(["The Ninth Mile Table"])
  n389(["The Unsent Letters"])
  n393(["The Last Drove"])
  n277["The Child Older Than the Road"]
  n380["Thirteen Pilgrims, One Pair of Feet"]
  n382["The Acre Crossed a Border"]
  n384["Thirty Strangers in His Seat"]
  n385["The Seat That Answered"]
  n386["The Cuts That Healed"]
  n387["Forty Suppers Waiting"]
  n388["A Number Inside a Spoon"]
  n390["Paired by What They Forget"]
  n391["Blankets That Pull Towards Home"]
  n392["Two Small Measures"]
  n394["The Ford Full of Nails"]
  n395["A Blunt Cross in Mittens"]
  n396["Whorls Under a Pad"]
  n397["She Let the Dead Object"]
  n398["A Wheel That Sings the Names"]
  n399["Mending One Shoe While You Wear the Other"]
  n400["Sound Wood From Broken Wheels"]
  n401["Moss on the Other Face"]
  n402["Bells a Note Apart"]
  n403["A Tuft From a Retired Packhorse"]
  n404["The Richest Colour"]
  n405["Around the Bend"]
  n406["Home Before Destination"]
  n407["Stars Under the Awning"]
  n408["The Raid the Widow Hid From"]
  n409["A Stall That Makes You Sit"]
  n410["Light Work for an Old Mare"]
  n411["The Road the Stars Drew"]
  n412["A Wheel for the Next Wedding"]
  n413["The Raider’s Name"]
  n414["A Bench for the Couriers"]
  n415["The Mare’s Old Paddock"]
  n416["The Cart Under the Stars"]
  n417["The Wheel That Will Not Sing"]
  n418["The Old Farm Gate"]
  n419["The Aunts Strike"]
  n420["The Mare’s Last Season"]
  n421["The Crossroads Star"]
  n422["A Wheel for Ferran"]
  n423["The First Harvest at the Farm"]
  n424["The Aunts Open a House"]
  n425["The Mare’s Tuft Is Plaited"]
  n426["The Crossroads Is Mapped"]
  n427["The Smith Sings"]
  n428["The Two Farms Marry"]
  n429["The Riders’ House Burns"]
  n430["The Filly Runs"]
  n431["The Surveyor’s Evening Ride"]
  n432["The Wheelwright’s Child"]
  n378 --> n277
  n379 --> n380
  n381 --> n382
  n103 --> n382
  n383 --> n384
  n384 --> n385
  n385 --> n386
  n386 --> n387
  n387 --> n388
  n389 --> n390
  n390 --> n391
  n391 --> n392
  n393 --> n394
  n394 --> n395
  n395 --> n396
  n396 --> n397
  n397 --> n398
  n393 --> n399
  n399 --> n400
  n400 --> n401
  n401 --> n402
  n402 --> n403
  n383 --> n404
  n404 --> n405
  n405 --> n406
  n406 --> n407
  n388 --> n408
  n392 --> n409
  n403 --> n410
  n407 --> n411
  n398 --> n412
  n408 --> n413
  n409 --> n414
  n410 --> n415
  n411 --> n416
  n412 --> n417
  n413 --> n418
  n414 --> n419
  n415 --> n420
  n416 --> n421
  n417 --> n422
  n418 --> n423
  n419 --> n424
  n420 --> n425
  n421 --> n426
  n422 --> n427
  n423 --> n428
  n424 --> n429
  n425 --> n430
  n426 --> n431
  n427 --> n432
```

### Graven March

```mermaid
flowchart LR
  n276(["Every Door Has Mother’s Voice"])
  n381(["The Dead Vote No"])
  n434(["Eleven Carts"])
  n438(["Unreported"])
  n443(["The Muster Cask"])
  n448(["The Orchard Below"])
  n453(["The Antlered Cairn"])
  n457(["The Bell Without a Tower"])
  n274(["The Door in Mother’s Rib"])
  n466(["The Fold Below"])
  n468(["The Inverted Crown"])
  n378["A Roof Made of Weather"]
  n433["The Winter the Cairns Learned to Keep"]
  n435["A Village Taken Off the Map"]
  n436["A Road That Follows Her"]
  n437["Only the Way Home"]
  n439["Memories for Safe Routes"]
  n440["Testimony Leads to Graves"]
  n441["Mismatched Pairs"]
  n442["Payments for Misreported Bodies"]
  n444["Checked Twice"]
  n445["A Nest of Winter Wrens"]
  n446["The Prettiest Root"]
  n447["The Wool It Lost Last Spring"]
  n449["Vegetables Nobody Mourns"]
  n450["A Space Left at the End"]
  n451["One Loose Stone"]
  n452["Brown Grass on the North Face"]
  n454["The Pitch That Makes It Look Up"]
  n455["Stones Moved Towards the Deserters"]
  n456["Recording Tomorrow’s Tolls"]
  n458["The Repair While the Mourners Walk"]
  n459["Forty Shrouds for Seven"]
  n460["Seven Officers Playing Dice"]
  n461["Half an Inch"]
  n462["A Compass Pointing at a Sleeper"]
  n463["The Rope Wide Enough for Graves"]
  n464["A Door Older Than the World"]
  n465["A Coat With Spare Sleeves"]
  n467["Counting the Heads"]
  n469["The First Graft"]
  n470["A Map to a Real Home"]
  n471["A Calf Among the Sheep"]
  n472["A Yard Wider Than It Was"]
  n473["A Patrol That Reports True"]
  n474["The New Bell Rings"]
  n475["The Other Thirty-Three"]
  n476["Half a Wagon"]
  n477["The Seam Left Open"]
  n478["A Map for the Ashes"]
  n479["The Shearing of the Calf"]
  n480["The Wall Around the Yard"]
  n481["The First True Count"]
  n482["The Bell on the Road Without a Tower"]
  n483["Letters to the Thirty-Three"]
  n484["A New Axle for the Court"]
  n485["The Coat That Grows with Them"]
  n486["The Beekeeper’s Return"]
  n487["The Badger Calf Is Sold"]
  n488["The Farmer in the Yard"]
  n489["The Patrol Is Tested"]
  n490["The Widows’ Bell Rings for a Third"]
  n491["The Two Who Cursed"]
  n492["The Wagon Carries a Verdict"]
  n493["The First Child Who Finished"]
  n494["The New Bee Wall"]
  n495["The Calf Has a Calf"]
  n496["The Farmer’s Field Is Sown"]
  n497["The Patrol Tests the Tithe"]
  n498["The Third Note Is Cast"]
  n499["The Family Stays a Night"]
  n500["The Hound’s Verdict"]
  n501["The Finished Coat Teaches"]
  n502["The Honey from the Wall"]
  n503["Plain Wins a Prize"]
  n504["The Grumbler’s First Barley"]
  n505["The Patrol Grows Up"]
  n506["The Kitchen Bell Travels"]
  n507["The Grandmother’s Song Sung"]
  n508["The Hound Has Pups"]
  n509["The Circle Has a Name"]
  n276 --> n378
  n381 --> n433
  n434 --> n435
  n435 --> n436
  n436 --> n437
  n438 --> n439
  n439 --> n440
  n440 --> n441
  n441 --> n442
  n443 --> n444
  n444 --> n445
  n445 --> n446
  n446 --> n447
  n448 --> n449
  n449 --> n450
  n450 --> n451
  n451 --> n452
  n453 --> n454
  n454 --> n455
  n455 --> n456
  n457 --> n456
  n434 --> n458
  n458 --> n459
  n459 --> n460
  n438 --> n461
  n461 --> n462
  n462 --> n463
  n274 --> n464
  n464 --> n465
  n466 --> n467
  n468 --> n469
  n437 --> n470
  n447 --> n471
  n452 --> n472
  n442 --> n473
  n456 --> n474
  n460 --> n475
  n463 --> n476
  n465 --> n477
  n470 --> n478
  n471 --> n479
  n472 --> n480
  n473 --> n481
  n474 --> n482
  n475 --> n483
  n476 --> n484
  n477 --> n485
  n478 --> n486
  n479 --> n487
  n480 --> n488
  n481 --> n489
  n482 --> n490
  n483 --> n491
  n484 --> n492
  n485 --> n493
  n486 --> n494
  n487 --> n495
  n488 --> n496
  n489 --> n497
  n490 --> n498
  n491 --> n499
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
```

### Cairnmarket

```mermaid
flowchart LR
  n381(["The Dead Vote No"])
  n433(["The Winter the Cairns Learned to Keep"])
  n511(["A Penny for a Name"])
  n510["The Graves Grew Upward"]
  n512["The Sixth Stool"]
  n513["A Refund for a Missed Wake"]
  n514["A Sixth Cup on Credit"]
  n515["The Same Bent Coin"]
  n516["A Confession in the Cane"]
  n517["A Wet Paw on the Empty Stool"]
  n518["A Wake the Fox Attended"]
  n519["The Stool Left for a Dog"]
  n520["A Wake for the Usher"]
  n521["The Usher Retires"]
  n522["Orlo’s Own Wake"]
  n381 --> n510
  n433 --> n510
  n511 --> n512
  n512 --> n513
  n513 --> n514
  n514 --> n515
  n515 --> n516
  n516 --> n517
  n517 --> n518
  n518 --> n519
  n519 --> n520
  n520 --> n521
  n521 --> n522
```

### Sluice Chapel

```mermaid
flowchart LR
  n523(["The Twentieth Barge"])
  n528(["The Drowning Font"])
  n532(["The River That Remembers Backward"])
  n524["Rent by the Inch"]
  n525["The Part for the Lowest Gate"]
  n526["The Eighth Cough"]
  n527["The First Boundary Stone"]
  n529["The Tally Under the Tongue"]
  n530["The Second Note"]
  n531["Every Door Sings"]
  n533["The Gates Turned Round"]
  n534["Fresh Cuts in the Rain"]
  n535["The Singers Grown Young"]
  n536["The Old Bank of the River"]
  n537["A Door for Every Voice"]
  n538["Years Handed Back"]
  n539["The Drowned Orchard Bears"]
  n540["The Door That Sings Flat"]
  n541["A Year for the River"]
  n542["The Orchard on Dry Land"]
  n543["The Lock Town Chorus"]
  n544["The River Asks for a Singer"]
  n545["The Village Bell Rings"]
  n546["The Street Tune Is Written"]
  n547["The River Singer Chosen"]
  n548["The Bell Raised"]
  n549["The Doors Are Repainted"]
  n550["The River Singer Falls Silent"]
  n523 --> n524
  n524 --> n525
  n525 --> n526
  n526 --> n527
  n528 --> n529
  n529 --> n530
  n530 --> n531
  n532 --> n533
  n533 --> n534
  n534 --> n535
  n527 --> n536
  n531 --> n537
  n535 --> n538
  n536 --> n539
  n537 --> n540
  n538 --> n541
  n539 --> n542
  n540 --> n543
  n541 --> n544
  n542 --> n545
  n543 --> n546
  n544 --> n547
  n545 --> n548
  n546 --> n549
  n547 --> n550
```

### Hollow Abbey

```mermaid
flowchart LR
  n100(["A Sun Small Enough"])
  n279(["The Bell That Forgot You"])
  n219(["Maintenance Window for a Miracle"])
  n554(["The Flayed Choir"])
  n559(["The Answer Beat"])
  n562(["The Last Bed"])
  n570(["The Unfinished Clause"])
  n576(["The Second Fever Returns"])
  n580(["The Close Grave"])
  n111(["The Saint Cast Two Shadows"])
  n551["The Heresy of a Gentle Horizon"]
  n552["A Bell Is Paid in Silence"]
  n553["An Echo Arrived First"]
  n555["Letters Dried Unread"]
  n556["Tapers from the Ends"]
  n557["The Name Under the Bench"]
  n558["Feverfew and the Latch"]
  n560["Paths of Night Birds"]
  n561["The Corridor That Forgot"]
  n563["The Warm Brick"]
  n564["Yesterday’s Patient"]
  n565["The Loose Headboard"]
  n566["The Bed Beneath"]
  n567["Two Bricks, Charged One"]
  n568["The Missing Notices"]
  n569["Maps in the Heels"]
  n571["A Laugh in the Drops"]
  n572["A Channel Past the Seal"]
  n573["The Tongue Returned"]
  n574["An Echo That Informs"]
  n575["The Rain Inside the Armour"]
  n577["Between Both Sleepers"]
  n578["Eleven Warm Pillowcases"]
  n579["The Ward Booked Twice"]
  n581["The Eighth Stone Blank"]
  n582["Shoes Facing One Grave"]
  n583["The Last Knot Tied"]
  n584["Bells in Her Bones"]
  n585["The Saint Who Performs Miracles"]
  n586["A Worker Who Can Stop It"]
  n587["A Stitch to Find the Tear"]
  n588["The Pipe That Confessed"]
  n589["The Verse in Her Throat"]
  n590["Twice for Every Pull"]
  n591["Every Slate One Note"]
  n592["Tablets Gone Soft"]
  n593["A Basin with No Handle"]
  n594["The Child in the Empty Ward"]
  n595["One Harmless Promise"]
  n596["A Name the Ledger Took"]
  n597["A Spindle of Old Thread"]
  n598["One Beat for Sleep"]
  n599["A Handspan for the Living"]
  n600["Spokes Like Knocking"]
  n601["Fans on a Windless Day"]
  n602["A Bed of Feverfew"]
  n603["A Door That Remembers"]
  n604["A Pair of Heels That Matched"]
  n605["The Gate and the Garden"]
  n606["Feverfew for the Road"]
  n607["The Door That Remembered Too Much"]
  n608["The Map in a Child’s Shoe"]
  n609["The First Sick Traveller"]
  n610["The Feverfew Road in Winter"]
  n611["The Scriptorium Page"]
  n612["The Laundry Girl’s Wage"]
  n613["The Traveller Recovers"]
  n614["The Feverfew Seed Bank"]
  n615["The Bricked Room Opened"]
  n616["The Laundry Girl Writes"]
  n617["The Mapmaker’s Road Home"]
  n618["The Feverfew Crosses the Salt"]
  n619["The Sisters’ Names"]
  n620["The Laundry Book"]
  n100 --> n551
  n279 --> n552
  n219 --> n552
  n279 --> n553
  n552 --> n553
  n554 --> n555
  n555 --> n556
  n556 --> n557
  n557 --> n558
  n559 --> n560
  n560 --> n561
  n562 --> n563
  n563 --> n564
  n564 --> n565
  n565 --> n566
  n566 --> n567
  n567 --> n568
  n568 --> n569
  n570 --> n571
  n571 --> n572
  n572 --> n573
  n573 --> n574
  n574 --> n575
  n576 --> n577
  n577 --> n578
  n578 --> n579
  n580 --> n581
  n581 --> n582
  n582 --> n583
  n111 --> n584
  n584 --> n585
  n585 --> n586
  n554 --> n587
  n587 --> n588
  n588 --> n589
  n559 --> n590
  n590 --> n591
  n562 --> n592
  n592 --> n593
  n593 --> n594
  n570 --> n595
  n595 --> n596
  n554 --> n597
  n559 --> n598
  n580 --> n599
  n580 --> n600
  n562 --> n601
  n558 --> n602
  n561 --> n603
  n569 --> n604
  n575 --> n605
  n602 --> n606
  n603 --> n607
  n604 --> n608
  n605 --> n609
  n606 --> n610
  n607 --> n611
  n608 --> n612
  n609 --> n613
  n610 --> n614
  n611 --> n615
  n612 --> n616
  n613 --> n617
  n614 --> n618
  n615 --> n619
  n616 --> n620
```

### Gloamharbor

```mermaid
flowchart LR
  n621(["Thirteen Throats"])
  n279(["The Bell That Forgot You"])
  n623(["The Black Reef"])
  n629(["Purple Sails"])
  n635(["The Figurehead"])
  n379["The Hunger That Asked to Be Taxed"]
  n622["The Harbor Rang Below the Tide"]
  n624["The Temperature of a Wreck"]
  n625["Rung Through the Flood"]
  n626["Salt for the Departed"]
  n627["One Pearl Too Many"]
  n628["Every Seventh Tide"]
  n630["Seven Women Turned"]
  n631["The Wife Without a Token"]
  n632["A Third Ship Under One Name"]
  n633["Pleas in the Margin"]
  n634["The Bride with Another Face"]
  n636["The Locker That Writes"]
  n637["The Last Faded Stripe"]
  n638["Forty and One"]
  n639["Pockets in the Curtains"]
  n640["Rubbings Before the Paint"]
  n641["A Tune for Every Quay"]
  n642["The Split Below the Name"]
  n643["Cold Stones at the Wall"]
  n644["Mint in the Anchor Socket"]
  n645["The First Child Across"]
  n646["A Strand from Every Cable"]
  n647["A Bench in the Bow"]
  n648["A Face for the Sister"]
  n649["Moorings on the Reef"]
  n650["The Last Strand Saved"]
  n651["The Tender Agnes Springs a Plank"]
  n652["Two Faces on the Quay"]
  n653["What the Moorings Held"]
  n654["A Cable of a Hundred Strands"]
  n655["Bessie’s Last Tide"]
  n656["The Face in the Portrait"]
  n657["The Pilots’ Last Sounding"]
  n658["The Swing Breaks"]
  n659["Bessie on the Quay"]
  n660["The Portrait Unveiled"]
  n661["The Short Channel Buoyed"]
  n662["The New Gantry"]
  n663["Bessie’s Last Correction"]
  n664["The Portrait Weathers"]
  n665["The Channel Named"]
  n666["The Swing Champion"]
  n621 --> n379
  n279 --> n622
  n623 --> n624
  n624 --> n625
  n625 --> n626
  n626 --> n627
  n627 --> n628
  n629 --> n630
  n630 --> n631
  n631 --> n632
  n632 --> n633
  n633 --> n634
  n635 --> n636
  n636 --> n637
  n637 --> n638
  n638 --> n639
  n639 --> n640
  n621 --> n641
  n641 --> n642
  n642 --> n643
  n643 --> n644
  n644 --> n645
  n645 --> n646
  n628 --> n647
  n634 --> n648
  n640 --> n649
  n646 --> n650
  n647 --> n651
  n648 --> n652
  n649 --> n653
  n650 --> n654
  n651 --> n655
  n652 --> n656
  n653 --> n657
  n654 --> n658
  n655 --> n659
  n656 --> n660
  n657 --> n661
  n658 --> n662
  n659 --> n663
  n660 --> n664
  n661 --> n665
  n662 --> n666
```

### Salt Waste

```mermaid
flowchart LR
  n667(["The Blind Serai"])
  n674(["The Bitter Road"])
  n668["The Gourd Line"]
  n669["North an Octave Low"]
  n670["The Eighth Horizon"]
  n671["Clear Glass, Honest"]
  n672["Freight for Empty Boots"]
  n673["Both Halves of a Vow"]
  n675["The Drum After Dark"]
  n676["The Wreck Moved Again"]
  n677["Cups on the Hidden Path"]
  n678["A Scale with No Tooth"]
  n679["A Pair for the Muleteers"]
  n680["A Voice the Salt Kept"]
  n681["Every Cup Accounted For"]
  n682["The Glass That Saved a Caravan"]
  n683["The Voice That Was Orren’s"]
  n684["The Spring Moves"]
  n685["The Lens Box Goes South"]
  n686["A Voice for the Salt House"]
  n687["The Old Spring Returns"]
  n688["The Southern Glassmaker"]
  n689["Orren’s Own Word"]
  n690["The Spring Between Two"]
  n691["The Southern Glass Returns"]
  n692["Orren and the Old Carrier"]
  n693["The Spring Calendar Breaks"]
  n667 --> n668
  n668 --> n669
  n669 --> n670
  n670 --> n671
  n667 --> n672
  n672 --> n673
  n674 --> n675
  n675 --> n676
  n676 --> n677
  n674 --> n678
  n671 --> n679
  n673 --> n680
  n677 --> n681
  n679 --> n682
  n680 --> n683
  n681 --> n684
  n682 --> n685
  n683 --> n686
  n684 --> n687
  n685 --> n688
  n686 --> n689
  n687 --> n690
  n688 --> n691
  n689 --> n692
  n690 --> n693
```

### Salt Waste Frontier

```mermaid
flowchart LR
  n694(["White Wells"])
  n702(["Destination Erased"])
  n706(["Destination Without Land"])
  n695["The First Draw"]
  n696["The Mark That Rose"]
  n697["The Cup That Pours Back"]
  n698["A Hair a Market Day"]
  n699["The Cart That Rides Low"]
  n700["Figs in Wet Moss"]
  n701["Six Figs in the Cistern"]
  n703["The Well With No Bottom"]
  n704["A Name for a New Star"]
  n705["The Mirage Drawn Once"]
  n707["A Week on One Cord"]
  n708["A Notch for Every Journey"]
  n709["Shade for One Cup"]
  n710["Grafts from the Storm"]
  n711["The Well That Followed"]
  n712["The First Fig"]
  n713["A Book of Years It Was Not"]
  n714["A Well in the Market"]
  n715["A Fig for Every Family"]
  n716["The Mirage Came Back"]
  n717["The Thread Pulls Tight"]
  n718["The Figs’ First Winter"]
  n719["The Mirage of the Mirage"]
  n720["The Old Woman Spring Speaks"]
  n721["The Fig Under Glass"]
  n722["Esme Draws Herself"]
  n723["The Spring in the Waste"]
  n724["The Glass House Cracks"]
  n725["Esme Teaches the Horizon"]
  n726["The Waste Well Keeper"]
  n694 --> n695
  n695 --> n696
  n696 --> n697
  n697 --> n698
  n698 --> n699
  n699 --> n700
  n700 --> n701
  n702 --> n703
  n703 --> n704
  n704 --> n705
  n706 --> n707
  n707 --> n708
  n708 --> n709
  n709 --> n710
  n710 --> n711
  n701 --> n712
  n705 --> n713
  n711 --> n714
  n712 --> n715
  n713 --> n716
  n714 --> n717
  n715 --> n718
  n716 --> n719
  n717 --> n720
  n718 --> n721
  n719 --> n722
  n720 --> n723
  n721 --> n724
  n722 --> n725
  n723 --> n726
```

### Veil Coast

```mermaid
flowchart LR
  n727(["The Drowned Register"])
  n732(["The Third Knot"])
  n735(["The Kept Light"])
  n728["Six Turned Away"]
  n729["Callers Expected Tomorrow"]
  n730["The Small Warm Outline"]
  n731["The Seventh Bunk"]
  n733["The First Cry"]
  n734["Small Enough for the Sling"]
  n736["The Ladder Not Climbed"]
  n737["Breathing the Right Way"]
  n738["A Bunk Made Up"]
  n739["After the Ninety Days"]
  n740["Both Ways Through the Door"]
  n741["The Woman in the Long Bunk"]
  n742["A New Sling on the Hook"]
  n743["The Open Door Closes"]
  n744["A Bunk for Every Daughter"]
  n745["The Baby Chooses"]
  n746["The Door Keeper"]
  n747["The Bunk Room Names"]
  n748["The Girl on the Steps"]
  n749["The Keeper’s First Crossing"]
  n750["The Children Carve the Wave"]
  n751["The Two Mothers Knot"]
  n752["The Door in Winter"]
  n727 --> n728
  n728 --> n729
  n729 --> n730
  n730 --> n731
  n732 --> n733
  n733 --> n734
  n735 --> n736
  n736 --> n737
  n731 --> n738
  n734 --> n739
  n737 --> n740
  n738 --> n741
  n739 --> n742
  n740 --> n743
  n741 --> n744
  n742 --> n745
  n743 --> n746
  n744 --> n747
  n745 --> n748
  n746 --> n749
  n747 --> n750
  n748 --> n751
  n749 --> n752
```

### Ember Gate

```mermaid
flowchart LR
  n219(["Maintenance Window for a Miracle"])
  n754(["The Street That Must Burn Once"])
  n755(["The Trapper’s Door"])
  n760(["Lava Night"])
  n753["The Furnace Inhaled Our Names"]
  n756["The Basket Set Down"]
  n757["The Blank Age Column"]
  n758["The Old Woman’s Laugh"]
  n759["One Year at a Time"]
  n761["The Cane That Leafed"]
  n762["Cards Between the Ash"]
  n763["A Bubble in Every Bottle"]
  n764["The First Dozen Warm"]
  n765["The Tenth Bead Twice"]
  n766["A Card for the Hundredth Year"]
  n767["The Master’s Glass"]
  n768["The Porter’s Own Birthday"]
  n769["The Nephew’s First Bead"]
  n770["A Card for the Next Porter"]
  n771["The Grey Bead Examines Gorse"]
  n772["The Porter Girl’s First Card"]
  n773["Gorse’s Flaw"]
  n774["The Gate Supper Guest"]
  n775["The Nephew’s Own Flaw"]
  n219 --> n753
  n754 --> n753
  n755 --> n756
  n756 --> n757
  n757 --> n758
  n758 --> n759
  n760 --> n761
  n761 --> n762
  n762 --> n763
  n763 --> n764
  n764 --> n765
  n759 --> n766
  n765 --> n767
  n766 --> n768
  n767 --> n769
  n768 --> n770
  n769 --> n771
  n770 --> n772
  n771 --> n773
  n772 --> n774
  n773 --> n775
```

### Salt Watch

```mermaid
flowchart LR
  n279(["The Bell That Forgot You"])
  n777(["The Bitter Guard"])
  n782(["The Twentieth Tower"])
  n776["The Well Drank the Way Home"]
  n778["Sweat in the Bushel"]
  n779["Tax Paid in Tears"]
  n780["The Wheel With One Stain"]
  n781["An Appeal for Dinner"]
  n783["The Vat That Stays Clear"]
  n784["A Dinner for the Winner"]
  n785["Brine Back to Its Intake"]
  n786["Shares Sold to the Dead"]
  n787["Five Appeals at Once"]
  n788["The Widows’ Well"]
  n789["The Captain’s Own Appeal"]
  n790["The Well Under the Second Well"]
  n791["The New Captain of the Watch"]
  n792["The Diggers’ Descendants"]
  n793["The Captain’s Appeal"]
  n794["The Well Pays the Great-Grandson"]
  n795["The Wall Wedding Child"]
  n796["The Well Rope Frays"]
  n279 --> n776
  n777 --> n778
  n778 --> n779
  n779 --> n780
  n780 --> n781
  n782 --> n783
  n783 --> n784
  n784 --> n785
  n785 --> n786
  n781 --> n787
  n786 --> n788
  n787 --> n789
  n788 --> n790
  n789 --> n791
  n790 --> n792
  n791 --> n793
  n792 --> n794
  n793 --> n795
  n794 --> n796
```

### Cinderward

```mermaid
flowchart LR
  n104(["The Hospice Grows a Heart"])
  n797(["The King of Ash"])
  n798(["The Cost That Learned to Vote"])
  n800(["The Lung-Tax"])
  n801(["The Kiln Knight"])
  n811(["The Borrowed Pulse"])
  n818(["The Sealed Chimney"])
  n829(["The Great Spill"])
  n834(["The Missing Rest"])
  n381["The Dead Vote No"]
  n799["The Machine’s Widowed Minute"]
  n754["The Street That Must Burn Once"]
  n802["The Colour of a Kitchen"]
  n803["The Mould of a Hand"]
  n804["Pots That Do Not Ring"]
  n805["A Splinter of Every Mould"]
  n806["Birds on the Backs of Tiles"]
  n807["Dust on the Oil"]
  n808["Blue Glass First"]
  n809["Ink That Dries Green"]
  n810["Child Height"]
  n812["The Hand They Signed With"]
  n813["The Sigh Before the Dial"]
  n814["Room Left in the Sleeve"]
  n815["Legs That Learned the Slope"]
  n816["Fifty Right Hands"]
  n817["The Seventh Cup Boils"]
  n819["A Door in the Sky"]
  n820["Straight to a Whistle"]
  n821["The Captain’s Complaints"]
  n822["The Wrench That Rocks the Cradle"]
  n823["A Tune on the Boiler"]
  n824["Armour That Feels"]
  n825["The Spouse in the Forge"]
  n826["The Cart Driven by a Bell"]
  n827["The Sister in the Glass Tools"]
  n828["The Older Self Beyond"]
  n830["A Door for a Lost Home"]
  n831["A Cot Kept Empty"]
  n832["A Pantry with an Address"]
  n833["A Map with More Air"]
  n835["The Seventh Spoon"]
  n836["The Last Commission"]
  n837["Stew for the Night Shift"]
  n838["A Bird for the Next Roofer"]
  n839["Warm Enough at Child Height"]
  n840["A Name at the Seventh Place"]
  n841["A Comb Left on the Boiler"]
  n842["Nine Signatures for a Lullaby"]
  n843["The Vent Kitchen"]
  n844["The Bird on the Last Tile"]
  n845["A Thermometer for Every Ward"]
  n846["The Miner’s Other Names"]
  n847["The Comb Goes Home"]
  n848["Ten Signatures"]
  n849["A Kitchen at Every Vent"]
  n850["A Ridge of Birds"]
  n851["The Room Below Freezing"]
  n852["The Collapse Remembered"]
  n853["The Drummed Tune at the Door"]
  n854["The Eleventh Child"]
  n855["The Vent Kitchens’ Cookbook"]
  n856["The Birds Fly Home"]
  n857["The Cold Room Explained"]
  n858["The Foundry Says It"]
  n859["The Tune Reaches the Foundry"]
  n860["The Eleventh Child Hums"]
  n861["The Vent Book Copied"]
  n862["The Thirty-Second Bird"]
  n863["The Glacier Spring Source"]
  n864["The Twelve Names Carried"]
  n865["The Signal Heard Wrong"]
  n866["The Night Shift Words"]
  n104 --> n381
  n797 --> n381
  n798 --> n799
  n800 --> n754
  n801 --> n802
  n802 --> n803
  n803 --> n804
  n804 --> n805
  n805 --> n806
  n797 --> n807
  n807 --> n808
  n808 --> n809
  n809 --> n810
  n811 --> n812
  n812 --> n813
  n813 --> n814
  n814 --> n815
  n815 --> n816
  n816 --> n817
  n818 --> n819
  n819 --> n820
  n820 --> n821
  n821 --> n822
  n822 --> n823
  n800 --> n824
  n824 --> n825
  n825 --> n826
  n826 --> n827
  n827 --> n828
  n829 --> n830
  n830 --> n831
  n831 --> n832
  n818 --> n833
  n834 --> n835
  n835 --> n836
  n836 --> n837
  n806 --> n838
  n810 --> n839
  n817 --> n840
  n823 --> n841
  n832 --> n842
  n837 --> n843
  n838 --> n844
  n839 --> n845
  n840 --> n846
  n841 --> n847
  n842 --> n848
  n843 --> n849
  n844 --> n850
  n845 --> n851
  n846 --> n852
  n847 --> n853
  n848 --> n854
  n849 --> n855
  n850 --> n856
  n851 --> n857
  n852 --> n858
  n853 --> n859
  n854 --> n860
  n855 --> n861
  n856 --> n862
  n857 --> n863
  n858 --> n864
  n859 --> n865
  n860 --> n866
```

### Mirror-Salt Waste

```mermaid
flowchart LR
  n867(["The Reflection Play"])
  n869(["Salt Does Not Lie"])
  n874(["Sunniva’s Brother"])
  n878(["The Witness Glass"])
  n868["The Mirror That Gave Birth to Elsewhere"]
  n870["The Reflection’s Oath"]
  n871["One Fist, Three Confessions"]
  n872["Margins for a Blind Sister"]
  n873["A Recipe for Burning Silver"]
  n875["What Lies Past the East Pane"]
  n876["Four Reflections, One Groom"]
  n877["A Shade Easier to Strip"]
  n879["A Penny to Look"]
  n880["A Rhythm Sold as a Dance"]
  n881["The Lens That Was Cleaned"]
  n882["The Recipe in the Margin"]
  n883["A Pane with No Flaw"]
  n884["The Wagoner Tapped Back"]
  n885["The Clerk’s Brother"]
  n886["The Apprentice’s First Pane"]
  n887["The Wagoner’s Last Well"]
  n888["The Brother Writes Back"]
  n889["The First One Out"]
  n890["The Dancers Learn the Lullaby"]
  n891["The List Behind the Glass"]
  n892["The Woman from Forty Years Ago"]
  n893["The Gallery Dances Slow"]
  n894["The Mirror Hall Letters"]
  n895["The Woman from the Glass Works"]
  n896["The Last Well Inn"]
  n867 --> n868
  n869 --> n870
  n870 --> n871
  n871 --> n872
  n872 --> n873
  n874 --> n875
  n875 --> n876
  n876 --> n877
  n878 --> n879
  n879 --> n880
  n878 --> n881
  n873 --> n882
  n877 --> n883
  n880 --> n884
  n882 --> n885
  n883 --> n886
  n884 --> n887
  n885 --> n888
  n886 --> n889
  n887 --> n890
  n888 --> n891
  n889 --> n892
  n890 --> n893
  n891 --> n894
  n892 --> n895
  n893 --> n896
```

### Anchor Field

```mermaid
flowchart LR
  n104(["The Hospice Grows a Heart"])
  n898(["The Fleet in One Shadow"])
  n899(["Down the Chains"])
  n905(["Bryony’s Stair"])
  n897["The Tide That Refused Harbor"]
  n900["Six Places Laid"]
  n901["New Tenants of the Fallow"]
  n902["The Seventh Order"]
  n903["A Sky Anchor in Public Hands"]
  n904["Soup Bones in the Strongbox"]
  n906["A Guest in the Office"]
  n907["A Ring on the Wrong Finger"]
  n908["Tomorrow’s Date"]
  n909["People and Ballast"]
  n910["Strongbox Soup for the Field"]
  n911["A Ledger for the Crossing"]
  n912["The Twelfth Box"]
  n913["The Family Without a Line"]
  n914["The Captain’s Letter Read"]
  n915["The Mother Comes to Count"]
  n916["The Divers Write Their Own"]
  n917["The Mother Counts a Crossing"]
  n918["The Letter Opened"]
  n919["The Counters’ School"]
  n104 --> n897
  n898 --> n897
  n899 --> n900
  n900 --> n901
  n901 --> n902
  n902 --> n903
  n903 --> n904
  n905 --> n906
  n906 --> n907
  n907 --> n908
  n908 --> n909
  n904 --> n910
  n909 --> n911
  n910 --> n912
  n911 --> n913
  n912 --> n914
  n913 --> n915
  n914 --> n916
  n915 --> n917
  n916 --> n918
  n917 --> n919
```

### Veil Coast Frontier

```mermaid
flowchart LR
  n920(["Rime Lanterns"])
  n898(["The Fleet in One Shadow"])
  n928(["The Inland Tide"])
  n921["Boots Worn Thin"]
  n922["Shoal Depths Sung"]
  n923["The Burner Below the Waterline"]
  n924["Six Rungs Cut"]
  n925["Twelve Last Coals"]
  n926["Three Hulls as One"]
  n927["Orders Under the Tongue"]
  n929["Listening to the Shingle"]
  n930["Baked on the Falling Tide"]
  n931["Wax Warmed in a Coat"]
  n932["Two Boats in the Seams"]
  n933["One Side Fogged"]
  n934["Two Extra Holes"]
  n935["Six Seasons of Rain"]
  n936["A Seam That Opens from Inside"]
  n937["Three Blank Spaces"]
  n938["Green Glass Checked After Dark"]
  n939["Twelve Houses Lit"]
  n940["A Voice Without Stitches"]
  n941["The Old Coastline Fades"]
  n942["A Sieve of Her Own"]
  n943["The Thirteenth Coal"]
  n944["The Name He Could Not Read"]
  n945["The New Coastline"]
  n946["The Glass That Rang Wrong"]
  n947["The Hearth Goes Cold"]
  n948["The Forty-First Name"]
  n949["The New Dyke Holds"]
  n950["The Girl Who Sorts by Sound"]
  n951["Elsin Names an Heir"]
  n952["The Sister Sails Out"]
  n953["The Mirror Settles"]
  n954["The Coast Hums"]
  n955["The Hearth in a New House"]
  n956["The Sister Stays"]
  n957["The Coast Is Surveyed"]
  n958["The Bell Girl Grows Up"]
  n920 --> n921
  n921 --> n922
  n922 --> n923
  n923 --> n924
  n924 --> n925
  n898 --> n926
  n926 --> n927
  n928 --> n929
  n929 --> n930
  n930 --> n931
  n931 --> n932
  n932 --> n933
  n920 --> n934
  n934 --> n935
  n935 --> n936
  n936 --> n937
  n937 --> n938
  n925 --> n939
  n927 --> n940
  n933 --> n941
  n938 --> n942
  n939 --> n943
  n940 --> n944
  n941 --> n945
  n942 --> n946
  n943 --> n947
  n944 --> n948
  n945 --> n949
  n946 --> n950
  n947 --> n951
  n948 --> n952
  n949 --> n953
  n950 --> n954
  n951 --> n955
  n952 --> n956
  n953 --> n957
  n954 --> n958
```

### Pale Measure

```mermaid
flowchart LR
  n959(["The Engine With an Off-Switch"])
  n551(["The Heresy of a Gentle Horizon"])
  n105(["When Noon Came Bleeding"])
  n114(["The Archive of Open Wounds"])
  n963(["Mercy Has a Mouth"])
  n379(["The Hunger That Asked to Be Taxed"])
  n103(["Seven Lamps for Six Streets"])
  n965(["The Weigh House"])
  n970(["The Seed Test"])
  n100(["A Sun Small Enough"])
  n960["Three Hands on One Lever"]
  n219["Maintenance Window for a Miracle"]
  n961["The Person the Engine Must Outlive"]
  n798["The Cost That Learned to Vote"]
  n962["The Face That Noon Borrowed"]
  n964["A Hunger Needs an Address"]
  n966["Crumbs in a Baker’s Beard"]
  n967["Ounces Cast in Pastry Moulds"]
  n968["Cinnamon in the Judicial Tea"]
  n969["An Hour Given Away"]
  n971["Three Days Uneaten"]
  n972["Crumbs in the Sleeves"]
  n973["Mice Under the Bench"]
  n974["The Smallest Mouse"]
  n975["A Sun the Size of a Plum"]
  n976["An Hour of Her Own"]
  n977["A Mouse for Every Scale"]
  n978["The Little Sun Goes Out"]
  n979["The Hour Goes to a Sentry"]
  n980["The Mouse That Found Gold"]
  n981["The Novice Who Kept a Flame"]
  n982["The Sentry Stands Down"]
  n983["The Treasurer’s Ledger"]
  n984["The Smokeless Flame Spreads"]
  n985["The Sentry Sleeps"]
  n986["The Code Is Broken"]
  n987["The Clean Flame in the City"]
  n988["The Sentry’s Last Watch"]
  n989["The Skimmed Coins Returned"]
  n959 --> n960
  n960 --> n219
  n219 --> n961
  n961 --> n798
  n551 --> n962
  n105 --> n962
  n114 --> n962
  n963 --> n964
  n379 --> n964
  n103 --> n964
  n965 --> n966
  n966 --> n967
  n967 --> n968
  n968 --> n969
  n970 --> n971
  n971 --> n972
  n972 --> n973
  n973 --> n974
  n100 --> n975
  n969 --> n976
  n974 --> n977
  n975 --> n978
  n976 --> n979
  n977 --> n980
  n978 --> n981
  n979 --> n982
  n980 --> n983
  n981 --> n984
  n982 --> n985
  n983 --> n986
  n984 --> n987
  n985 --> n988
  n986 --> n989
```

### White Meridian

```mermaid
flowchart LR
  n990(["Beyond the Last Dial"])
  n995(["The Gnomon Without a Shadow"])
  n999(["Where It Hangs"])
  n991["Name Your First Tree"]
  n992["Signs That Point Home"]
  n993["The Cart Beyond the Horizon"]
  n994["Between Them and the Sky"]
  n996["A Keeper Still Waiting"]
  n997["The Owner Asleep on the Meridian"]
  n998["Three Towns, One Noon"]
  n1000["A Hollow Big Enough for a Noon"]
  n1001["Water That Tastes of Daylight"]
  n1002["A Harness with No Caravan"]
  n1003["Rest at the First Bend"]
  n1004["A Clock That Agrees"]
  n1005["The Tack Room of Lost Caravans"]
  n1006["A Sail for the Exiles"]
  n1007["A Midnight for Three Towns"]
  n1008["The Harness Nobody Claimed"]
  n1009["The Exiles Write Home"]
  n1010["The Clock Carrier Retires"]
  n1011["The Goat Girl Grows Up"]
  n1012["The Shadow Place Visited"]
  n1013["The Three Towns Keep Time"]
  n1014["The Goat Girl’s First Caravan"]
  n1015["The Exiles Return a Visit"]
  n1016["The Apprentices’ Clock"]
  n1017["The Goat Caravan Trades"]
  n990 --> n991
  n991 --> n992
  n992 --> n993
  n993 --> n994
  n995 --> n996
  n996 --> n997
  n997 --> n998
  n999 --> n1000
  n1000 --> n1001
  n1001 --> n1002
  n994 --> n1003
  n998 --> n1004
  n1002 --> n1005
  n1003 --> n1006
  n1004 --> n1007
  n1005 --> n1008
  n1006 --> n1009
  n1007 --> n1010
  n1008 --> n1011
  n1009 --> n1012
  n1010 --> n1013
  n1011 --> n1014
  n1012 --> n1015
  n1013 --> n1016
  n1014 --> n1017
```

### Smothered Kiln

```mermaid
flowchart LR
  n1018(["The Silent Watch"])
  n1023(["The Listening Stone"])
  n1027(["Empty Rooms"])
  n1031(["The Last Word"])
  n1019["Blankets Failed on Purpose"]
  n1020["A Family in a Folded Blanket"]
  n1021["The Quilt Over the Crack"]
  n1022["Corrections Through the Boards"]
  n1024["Parsley on the Hottest Graves"]
  n1025["Wool That Smells of the Tenant"]
  n1026["The Wrong Pairs"]
  n1028["A Jar That Coughs"]
  n1029["A Fingerprint Under the Paw"]
  n1030["One Stone Each Time"]
  n1032["Signed for Before the Thief"]
  n1033["His Old Name"]
  n1034["The Weakest Arch"]
  n1035["Every Verse a Minute"]
  n1036["Vows for Two Stokers"]
  n1037["A Stone from Before the Pit"]
  n1038["A Pair That Walked Up"]
  n1039["The Refrain Alone"]
  n1040["A Vow for the Corrector"]
  n1041["The Pile at the Pit Mouth"]
  n1042["The Pair Comes Back Down"]
  n1043["The Cantor’s Apprentice"]
  n1044["The Corrector’s Last Dawn"]
  n1045["The Upside-Down Town Floods"]
  n1046["The Porter Walks Up"]
  n1047["The Apprentice Sings a Wedding"]
  n1048["Keir Is Married Again"]
  n1049["The Town Under the Water"]
  n1050["Varkel Sees the Sky"]
  n1051["The Apprentice Takes the Pit"]
  n1052["Keir Corrects a Child"]
  n1053["The Grain Jars Filled"]
  n1054["Varkel Takes a Name for a Star"]
  n1018 --> n1019
  n1019 --> n1020
  n1020 --> n1021
  n1021 --> n1022
  n1023 --> n1022
  n1023 --> n1024
  n1024 --> n1025
  n1025 --> n1026
  n1027 --> n1028
  n1028 --> n1029
  n1029 --> n1030
  n1031 --> n1032
  n1032 --> n1033
  n1033 --> n1034
  n1034 --> n1035
  n1022 --> n1036
  n1030 --> n1037
  n1026 --> n1038
  n1035 --> n1039
  n1036 --> n1040
  n1037 --> n1041
  n1038 --> n1042
  n1039 --> n1043
  n1040 --> n1044
  n1041 --> n1045
  n1042 --> n1046
  n1043 --> n1047
  n1044 --> n1048
  n1045 --> n1049
  n1046 --> n1050
  n1047 --> n1051
  n1048 --> n1052
  n1049 --> n1053
  n1050 --> n1054
```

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
```

### Hearthmere Underways

```mermaid
flowchart LR
  n103(["Seven Lamps for Six Streets"])
  n109(["The Cart Accepts Office"])
  n209(["Maintenance Window for a Miracle"])
  n210(["The Saint the Roll Wanted"])
  n215(["The Forty Names"])
  n219(["The True Names Roll"])
  n223(["Rootshade"])
  n208["The Lantern That Named Us Last"]
  n211["Wet Ceramic, Wet Brick"]
  n212["A Spare Pin for Every Grate"]
  n213["Three Lines on Her Own Door"]
  n214["Chalk on Every Beam"]
  n216["Ribbons Low Enough for a Child"]
  n217["A Clear Stripe on Every Pane"]
  n218["The Second Sound"]
  n220["Paw Prints on the Flour"]
  n221["A Block for the Apothecary"]
  n222["Pepper for Cooks Who Miss It"]
  n224["A Pear That Called Her Mother"]
  n225["Six Voices on One Thorn"]
  n226["Answers Through a Gap"]
  n227["Voices That Stayed to Quarrel"]
  n228["Fruit That Knows His Name"]
  n229["Both Sides of a Confession"]
  n230["A Long and Tender Quarrel"]
  n231["The Second Knock at the Washhouse"]
  n232["Knocking in His Sleep"]
  n233["The Little Shoe Ran Red"]
  n234["A Beam Older Than the Street"]
  n235["A Knock That Waits for Two"]
  n236["A Crop for Both Cooks"]
  n237["A Cellar No One Will Rent"]
  n238["A Bowl for One More Sentence"]
  n239["A Doll with a Red Lace"]
  n240["The Beam from Before the City"]
  n241["The Third Knock"]
  n242["A Third Kitchen"]
  n243["The Tenants She Never Met"]
  n244["The Bowl That Would Not Keep"]
  n245["The Last Shoe of the Flood Night"]
  n246["The Fish on the Beam"]
  n247["The Three Drainmen Surface"]
  n248["The Blind Cook Tastes"]
  n249["The Carved Fish House"]
  n250["A Sentence for Porla"]
  n251["The Gate Warden’s Family"]
  n252["The Fisherman’s Village"]
  n253["A Knock from the River"]
  n254["The Cook Opens a Table"]
  n255["The Girl Carves the Street"]
  n256["The Teacher’s Kiln"]
  n257["The Boot Goes to the Gate"]
  n258["The Fisherman’s Kitchen Fire"]
  n259["The River Learns the Code"]
  n260["The Dark Table Goes Blind"]
  n261["The Girl Carves the City"]
  n262["The Teacher’s Sentence Taught"]
  n263["The Washer’s New Pail"]
  n103 --> n208
  n109 --> n208
  n209 --> n208
  n210 --> n211
  n211 --> n212
  n212 --> n213
  n213 --> n214
  n215 --> n216
  n216 --> n217
  n217 --> n218
  n219 --> n220
  n220 --> n221
  n221 --> n222
  n223 --> n224
  n224 --> n225
  n225 --> n226
  n226 --> n227
  n223 --> n228
  n228 --> n229
  n229 --> n230
  n215 --> n231
  n231 --> n232
  n232 --> n233
  n214 --> n234
  n218 --> n235
  n222 --> n236
  n227 --> n237
  n230 --> n238
  n233 --> n239
  n234 --> n240
  n235 --> n241
  n236 --> n242
  n237 --> n243
  n238 --> n244
  n239 --> n245
  n240 --> n246
  n241 --> n247
  n242 --> n248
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
```

### Dunmire

```mermaid
flowchart LR
  n264(["The Door in Mother’s Rib"])
  n267(["The Child Older Than the Road"])
  n269(["The Bell That Forgot You"])
  n271(["The Empty Seventh Stone"])
  n286(["The Lower Crossing"])
  n290(["The Parish That Walks"])
  n265["The Village Arrives Before Its Dead"]
  n266["Every Door Has Mother’s Voice"]
  n268["Rain Owes the Door an Answer"]
  n270["The Flood That Learned a Last Name"]
  n272["The Unlit Lamp at the End"]
  n273["First Plank, Full Weight"]
  n274["Markers Moved in Her Sleep"]
  n275["One Lucid Crossing a Moon"]
  n276["A Miracle in the Mire"]
  n277["His Own Name From a Living Mouth"]
  n278["Salt That Remembers"]
  n279["The Charm That Caught a Voice"]
  n280["A Cradle That Floats Level"]
  n281["An Island That Vanishes at High Tide"]
  n282["North Woven Into a Mat"]
  n283["Left Boot, Right Boot"]
  n284["Stories Found Under Bridges"]
  n285["Bricks Two Fingers Wide"]
  n287["A Scoop That Leaks Down the Handle"]
  n288["The Smallest Leech"]
  n289["The Smell of a Dye After Rain"]
  n291["Fever in the Cistern"]
  n292["Only the Eyes They Were Born With"]
  n293["The Last Forecast She Remembers"]
  n294["The Hour She Leaves Out"]
  n295["She Counts Herself Twice"]
  n296["Shapes Behind the Sheet"]
  n297["The Coldest Room"]
  n298["The Same Torn Sleeve"]
  n299["The Way Back to the Orchard"]
  n300["A Deed Under a Sleeping Swan"]
  n301["Room for the Millrace to Change Its Mind"]
  n302["Through Daylight Inside Him"]
  n303["Hands the Refugees Outgrow"]
  n304["A Rule for the Watch"]
  n305["A Tooth Scratched by the Handle"]
  n306["A Stove for the Whole Row"]
  n307["A Dye for the Drowned"]
  n308["Tomorrow’s Wind"]
  n309["A Map That Agrees with the Water"]
  n310["A Voice of Its Own"]
  n311["Boots That Fit Somebody"]
  n312["A Hand for a New Petition"]
  n313["Five at the Line"]
  n314["The Cradle with No Tooth"]
  n315["The Foundry That Made the Doors"]
  n316["The Net of Every Colour"]
  n317["Whose Wind It Is"]
  n318["The Mill and the Map"]
  n319["The Silhouette That Wanted a Face"]
  n320["The Daughter Walks the Orchard"]
  n321["Every Hand in the Box"]
  n322["The Last of the Five"]
  n323["A First for Everyone"]
  n324["Peat for the Smiths"]
  n325["The Net Comes Back Full"]
  n326["The Girl Who Reads the Wind"]
  n327["The Sluice Everyone Paid For"]
  n328["The Veil Grows Thin"]
  n329["The Shoots Bear"]
  n330["The First Bridge Vote"]
  n331["The Wardens Take the Oath"]
  n332["The Cradle Sheds Fill"]
  n333["The Cut in the Bog"]
  n334["The Dyer’s Daughter Goes to Sea"]
  n335["The Storm the Girl Missed"]
  n336["The River Floods Anyway"]
  n337["Uma Walks to Market"]
  n338["The Sour Cider Sells"]
  n339["The New Causeway Opens"]
  n340["The First Sworn Crossing"]
  n341["The Bell Babies Grow"]
  n342["The Net Woman’s Name"]
  n343["The Daughter’s First Letter"]
  n344["The Weather House"]
  n345["The Flax Widow’s Cloth"]
  n346["Uma Speaks for Herself"]
  n347["The Cider Ring Grows"]
  n348["The Causeway Market"]
  n264 --> n265
  n265 --> n266
  n267 --> n268
  n269 --> n270
  n271 --> n272
  n272 --> n273
  n273 --> n274
  n274 --> n275
  n271 --> n276
  n276 --> n277
  n277 --> n278
  n278 --> n279
  n279 --> n280
  n271 --> n281
  n281 --> n282
  n282 --> n283
  n283 --> n284
  n284 --> n285
  n286 --> n287
  n287 --> n288
  n288 --> n289
  n290 --> n291
  n291 --> n292
  n292 --> n293
  n290 --> n294
  n294 --> n295
  n295 --> n296
  n290 --> n297
  n297 --> n298
  n298 --> n299
  n264 --> n300
  n300 --> n301
  n264 --> n302
  n302 --> n303
  n275 --> n304
  n280 --> n305
  n285 --> n306
  n289 --> n307
  n293 --> n308
  n301 --> n309
  n296 --> n310
  n299 --> n311
  n303 --> n312
  n304 --> n313
  n305 --> n314
  n306 --> n315
  n307 --> n316
  n308 --> n317
  n309 --> n318
  n310 --> n319
  n311 --> n320
  n312 --> n321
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
```

### Warden Reed

```mermaid
flowchart LR
  n349(["Heron Night"])
  n350["The Fog Came to Collect Our Outlines"]
  n351["What the Oil Leaves"]
  n352["Only the Word Open"]
  n353["Words Written Twice"]
  n354["An Oily Smell and a Marriage Date"]
  n355["Three Spoonfuls for a Love Letter"]
  n356["The Sweetest Names in the Sieve"]
  n357["Other People’s Homes"]
  n358["Six Shy Proposals"]
  n359["A Home She Dreamed Of"]
  n360["The Seventh Letter"]
  n361["The House in the Lamp Oil"]
  n362["The Lamp Keeper’s Wedding"]
  n363["The Sorter’s Last Address"]
  n364["The Lamp Keeper’s First Child"]
  n365["The Sorter Reads Again"]
  n366["The Landing Child’s First Letter"]
  n367["The Sorter’s Chair"]
  n349 --> n350
  n349 --> n351
  n351 --> n352
  n352 --> n353
  n353 --> n354
  n349 --> n355
  n355 --> n356
  n356 --> n357
  n354 --> n358
  n357 --> n359
  n358 --> n360
  n359 --> n361
  n360 --> n362
  n361 --> n363
  n362 --> n364
  n363 --> n365
  n364 --> n366
  n365 --> n367
```

### The Graven Road

```mermaid
flowchart LR
  n368(["A Roof Made of Weather"])
  n369(["The Hunger That Asked to Be Taxed"])
  n371(["The Dead Vote No"])
  n103(["Seven Lamps for Six Streets"])
  n373(["The Ninth Mile Table"])
  n379(["The Unsent Letters"])
  n383(["The Last Drove"])
  n267["The Child Older Than the Road"]
  n370["Thirteen Pilgrims, One Pair of Feet"]
  n372["The Acre Crossed a Border"]
  n374["Thirty Strangers in His Seat"]
  n375["The Seat That Answered"]
  n376["The Cuts That Healed"]
  n377["Forty Suppers Waiting"]
  n378["A Number Inside a Spoon"]
  n380["Paired by What They Forget"]
  n381["Blankets That Pull Towards Home"]
  n382["Two Small Measures"]
  n384["The Ford Full of Nails"]
  n385["A Blunt Cross in Mittens"]
  n386["Whorls Under a Pad"]
  n387["She Let the Dead Object"]
  n388["A Wheel That Sings the Names"]
  n389["Mending One Shoe While You Wear the Other"]
  n390["Sound Wood From Broken Wheels"]
  n391["Moss on the Other Face"]
  n392["Bells a Note Apart"]
  n393["A Tuft From a Retired Packhorse"]
  n394["The Richest Colour"]
  n395["Around the Bend"]
  n396["Home Before Destination"]
  n397["Stars Under the Awning"]
  n398["The Raid the Widow Hid From"]
  n399["A Stall That Makes You Sit"]
  n400["Light Work for an Old Mare"]
  n401["The Road the Stars Drew"]
  n402["A Wheel for the Next Wedding"]
  n403["The Raider’s Name"]
  n404["A Bench for the Couriers"]
  n405["The Mare’s Old Paddock"]
  n406["The Cart Under the Stars"]
  n407["The Wheel That Will Not Sing"]
  n408["The Old Farm Gate"]
  n409["The Aunts Strike"]
  n410["The Mare’s Last Season"]
  n411["The Crossroads Star"]
  n412["A Wheel for Ferran"]
  n413["The First Harvest at the Farm"]
  n414["The Aunts Open a House"]
  n415["The Mare’s Tuft Is Plaited"]
  n416["The Crossroads Is Mapped"]
  n417["The Smith Sings"]
  n418["The Two Farms Marry"]
  n419["The Riders’ House Burns"]
  n420["The Filly Runs"]
  n421["The Surveyor’s Evening Ride"]
  n422["The Wheelwright’s Child"]
  n368 --> n267
  n369 --> n370
  n371 --> n372
  n103 --> n372
  n373 --> n374
  n374 --> n375
  n375 --> n376
  n376 --> n377
  n377 --> n378
  n379 --> n380
  n380 --> n381
  n381 --> n382
  n383 --> n384
  n384 --> n385
  n385 --> n386
  n386 --> n387
  n387 --> n388
  n383 --> n389
  n389 --> n390
  n390 --> n391
  n391 --> n392
  n392 --> n393
  n373 --> n394
  n394 --> n395
  n395 --> n396
  n396 --> n397
  n378 --> n398
  n382 --> n399
  n393 --> n400
  n397 --> n401
  n388 --> n402
  n398 --> n403
  n399 --> n404
  n400 --> n405
  n401 --> n406
  n402 --> n407
  n403 --> n408
  n404 --> n409
  n405 --> n410
  n406 --> n411
  n407 --> n412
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
```

### Graven March

```mermaid
flowchart LR
  n266(["Every Door Has Mother’s Voice"])
  n371(["The Dead Vote No"])
  n424(["Eleven Carts"])
  n428(["Unreported"])
  n433(["The Muster Cask"])
  n438(["The Orchard Below"])
  n443(["The Antlered Cairn"])
  n447(["The Bell Without a Tower"])
  n264(["The Door in Mother’s Rib"])
  n456(["The Fold Below"])
  n458(["The Inverted Crown"])
  n368["A Roof Made of Weather"]
  n423["The Winter the Cairns Learned to Keep"]
  n425["A Village Taken Off the Map"]
  n426["A Road That Follows Her"]
  n427["Only the Way Home"]
  n429["Memories for Safe Routes"]
  n430["Testimony Leads to Graves"]
  n431["Mismatched Pairs"]
  n432["Payments for Misreported Bodies"]
  n434["Checked Twice"]
  n435["A Nest of Winter Wrens"]
  n436["The Prettiest Root"]
  n437["The Wool It Lost Last Spring"]
  n439["Vegetables Nobody Mourns"]
  n440["A Space Left at the End"]
  n441["One Loose Stone"]
  n442["Brown Grass on the North Face"]
  n444["The Pitch That Makes It Look Up"]
  n445["Stones Moved Towards the Deserters"]
  n446["Recording Tomorrow’s Tolls"]
  n448["The Repair While the Mourners Walk"]
  n449["Forty Shrouds for Seven"]
  n450["Seven Officers Playing Dice"]
  n451["Half an Inch"]
  n452["A Compass Pointing at a Sleeper"]
  n453["The Rope Wide Enough for Graves"]
  n454["A Door Older Than the World"]
  n455["A Coat With Spare Sleeves"]
  n457["Counting the Heads"]
  n459["The First Graft"]
  n460["A Map to a Real Home"]
  n461["A Calf Among the Sheep"]
  n462["A Yard Wider Than It Was"]
  n463["A Patrol That Reports True"]
  n464["The New Bell Rings"]
  n465["The Other Thirty-Three"]
  n466["Half a Wagon"]
  n467["The Seam Left Open"]
  n468["A Map for the Ashes"]
  n469["The Shearing of the Calf"]
  n470["The Wall Around the Yard"]
  n471["The First True Count"]
  n472["The Bell on the Road Without a Tower"]
  n473["Letters to the Thirty-Three"]
  n474["A New Axle for the Court"]
  n475["The Coat That Grows with Them"]
  n476["The Beekeeper’s Return"]
  n477["The Badger Calf Is Sold"]
  n478["The Farmer in the Yard"]
  n479["The Patrol Is Tested"]
  n480["The Widows’ Bell Rings for a Third"]
  n481["The Two Who Cursed"]
  n482["The Wagon Carries a Verdict"]
  n483["The First Child Who Finished"]
  n484["The New Bee Wall"]
  n485["The Calf Has a Calf"]
  n486["The Farmer’s Field Is Sown"]
  n487["The Patrol Tests the Tithe"]
  n488["The Third Note Is Cast"]
  n489["The Family Stays a Night"]
  n490["The Hound’s Verdict"]
  n491["The Finished Coat Teaches"]
  n492["The Honey from the Wall"]
  n493["Plain Wins a Prize"]
  n494["The Grumbler’s First Barley"]
  n495["The Patrol Grows Up"]
  n496["The Kitchen Bell Travels"]
  n497["The Grandmother’s Song Sung"]
  n498["The Hound Has Pups"]
  n499["The Circle Has a Name"]
  n266 --> n368
  n371 --> n423
  n424 --> n425
  n425 --> n426
  n426 --> n427
  n428 --> n429
  n429 --> n430
  n430 --> n431
  n431 --> n432
  n433 --> n434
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
  n447 --> n446
  n424 --> n448
  n448 --> n449
  n449 --> n450
  n428 --> n451
  n451 --> n452
  n452 --> n453
  n264 --> n454
  n454 --> n455
  n456 --> n457
  n458 --> n459
  n427 --> n460
  n437 --> n461
  n442 --> n462
  n432 --> n463
  n446 --> n464
  n450 --> n465
  n453 --> n466
  n455 --> n467
  n460 --> n468
  n461 --> n469
  n462 --> n470
  n463 --> n471
  n464 --> n472
  n465 --> n473
  n466 --> n474
  n467 --> n475
  n468 --> n476
  n469 --> n477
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
```

### Cairnmarket

```mermaid
flowchart LR
  n371(["The Dead Vote No"])
  n423(["The Winter the Cairns Learned to Keep"])
  n501(["A Penny for a Name"])
  n500["The Graves Grew Upward"]
  n502["The Sixth Stool"]
  n503["A Refund for a Missed Wake"]
  n504["A Sixth Cup on Credit"]
  n505["The Same Bent Coin"]
  n506["A Confession in the Cane"]
  n507["A Wet Paw on the Empty Stool"]
  n508["A Wake the Fox Attended"]
  n509["The Stool Left for a Dog"]
  n510["A Wake for the Usher"]
  n511["The Usher Retires"]
  n512["Orlo’s Own Wake"]
  n371 --> n500
  n423 --> n500
  n501 --> n502
  n502 --> n503
  n503 --> n504
  n504 --> n505
  n505 --> n506
  n506 --> n507
  n507 --> n508
  n508 --> n509
  n509 --> n510
  n510 --> n511
  n511 --> n512
```

### Sluice Chapel

```mermaid
flowchart LR
  n513(["The Twentieth Barge"])
  n518(["The Drowning Font"])
  n522(["The River That Remembers Backward"])
  n514["Rent by the Inch"]
  n515["The Part for the Lowest Gate"]
  n516["The Eighth Cough"]
  n517["The First Boundary Stone"]
  n519["The Tally Under the Tongue"]
  n520["The Second Note"]
  n521["Every Door Sings"]
  n523["The Gates Turned Round"]
  n524["Fresh Cuts in the Rain"]
  n525["The Singers Grown Young"]
  n526["The Old Bank of the River"]
  n527["A Door for Every Voice"]
  n528["Years Handed Back"]
  n529["The Drowned Orchard Bears"]
  n530["The Door That Sings Flat"]
  n531["A Year for the River"]
  n532["The Orchard on Dry Land"]
  n533["The Lock Town Chorus"]
  n534["The River Asks for a Singer"]
  n535["The Village Bell Rings"]
  n536["The Street Tune Is Written"]
  n537["The River Singer Chosen"]
  n538["The Bell Raised"]
  n539["The Doors Are Repainted"]
  n540["The River Singer Falls Silent"]
  n513 --> n514
  n514 --> n515
  n515 --> n516
  n516 --> n517
  n518 --> n519
  n519 --> n520
  n520 --> n521
  n522 --> n523
  n523 --> n524
  n524 --> n525
  n517 --> n526
  n521 --> n527
  n525 --> n528
  n526 --> n529
  n527 --> n530
  n528 --> n531
  n529 --> n532
  n530 --> n533
  n531 --> n534
  n532 --> n535
  n533 --> n536
  n534 --> n537
  n535 --> n538
  n536 --> n539
  n537 --> n540
```

### Hollow Abbey

```mermaid
flowchart LR
  n100(["A Sun Small Enough"])
  n269(["The Bell That Forgot You"])
  n209(["Maintenance Window for a Miracle"])
  n544(["The Flayed Choir"])
  n549(["The Answer Beat"])
  n552(["The Last Bed"])
  n560(["The Unfinished Clause"])
  n566(["The Second Fever Returns"])
  n570(["The Close Grave"])
  n111(["The Saint Cast Two Shadows"])
  n541["The Heresy of a Gentle Horizon"]
  n542["A Bell Is Paid in Silence"]
  n543["An Echo Arrived First"]
  n545["Letters Dried Unread"]
  n546["Tapers from the Ends"]
  n547["The Name Under the Bench"]
  n548["Feverfew and the Latch"]
  n550["Paths of Night Birds"]
  n551["The Corridor That Forgot"]
  n553["The Warm Brick"]
  n554["Yesterday’s Patient"]
  n555["The Loose Headboard"]
  n556["The Bed Beneath"]
  n557["Two Bricks, Charged One"]
  n558["The Missing Notices"]
  n559["Maps in the Heels"]
  n561["A Laugh in the Drops"]
  n562["A Channel Past the Seal"]
  n563["The Tongue Returned"]
  n564["An Echo That Informs"]
  n565["The Rain Inside the Armour"]
  n567["Between Both Sleepers"]
  n568["Eleven Warm Pillowcases"]
  n569["The Ward Booked Twice"]
  n571["The Eighth Stone Blank"]
  n572["Shoes Facing One Grave"]
  n573["The Last Knot Tied"]
  n574["Bells in Her Bones"]
  n575["The Saint Who Performs Miracles"]
  n576["A Worker Who Can Stop It"]
  n577["A Stitch to Find the Tear"]
  n578["The Pipe That Confessed"]
  n579["The Verse in Her Throat"]
  n580["Twice for Every Pull"]
  n581["Every Slate One Note"]
  n582["Tablets Gone Soft"]
  n583["A Basin with No Handle"]
  n584["The Child in the Empty Ward"]
  n585["One Harmless Promise"]
  n586["A Name the Ledger Took"]
  n587["A Spindle of Old Thread"]
  n588["One Beat for Sleep"]
  n589["A Handspan for the Living"]
  n590["Spokes Like Knocking"]
  n591["Fans on a Windless Day"]
  n592["A Bed of Feverfew"]
  n593["A Door That Remembers"]
  n594["A Pair of Heels That Matched"]
  n595["The Gate and the Garden"]
  n596["Feverfew for the Road"]
  n597["The Door That Remembered Too Much"]
  n598["The Map in a Child’s Shoe"]
  n599["The First Sick Traveller"]
  n600["The Feverfew Road in Winter"]
  n601["The Scriptorium Page"]
  n602["The Laundry Girl’s Wage"]
  n603["The Traveller Recovers"]
  n604["The Feverfew Seed Bank"]
  n605["The Bricked Room Opened"]
  n606["The Laundry Girl Writes"]
  n607["The Mapmaker’s Road Home"]
  n608["The Feverfew Crosses the Salt"]
  n609["The Sisters’ Names"]
  n610["The Laundry Book"]
  n100 --> n541
  n269 --> n542
  n209 --> n542
  n269 --> n543
  n542 --> n543
  n544 --> n545
  n545 --> n546
  n546 --> n547
  n547 --> n548
  n549 --> n550
  n550 --> n551
  n552 --> n553
  n553 --> n554
  n554 --> n555
  n555 --> n556
  n556 --> n557
  n557 --> n558
  n558 --> n559
  n560 --> n561
  n561 --> n562
  n562 --> n563
  n563 --> n564
  n564 --> n565
  n566 --> n567
  n567 --> n568
  n568 --> n569
  n570 --> n571
  n571 --> n572
  n572 --> n573
  n111 --> n574
  n574 --> n575
  n575 --> n576
  n544 --> n577
  n577 --> n578
  n578 --> n579
  n549 --> n580
  n580 --> n581
  n552 --> n582
  n582 --> n583
  n583 --> n584
  n560 --> n585
  n585 --> n586
  n544 --> n587
  n549 --> n588
  n570 --> n589
  n570 --> n590
  n552 --> n591
  n548 --> n592
  n551 --> n593
  n559 --> n594
  n565 --> n595
  n592 --> n596
  n593 --> n597
  n594 --> n598
  n595 --> n599
  n596 --> n600
  n597 --> n601
  n598 --> n602
  n599 --> n603
  n600 --> n604
  n601 --> n605
  n602 --> n606
  n603 --> n607
  n604 --> n608
  n605 --> n609
  n606 --> n610
```

### Gloamharbor

```mermaid
flowchart LR
  n611(["Thirteen Throats"])
  n269(["The Bell That Forgot You"])
  n613(["The Black Reef"])
  n619(["Purple Sails"])
  n625(["The Figurehead"])
  n369["The Hunger That Asked to Be Taxed"]
  n612["The Harbor Rang Below the Tide"]
  n614["The Temperature of a Wreck"]
  n615["Rung Through the Flood"]
  n616["Salt for the Departed"]
  n617["One Pearl Too Many"]
  n618["Every Seventh Tide"]
  n620["Seven Women Turned"]
  n621["The Wife Without a Token"]
  n622["A Third Ship Under One Name"]
  n623["Pleas in the Margin"]
  n624["The Bride with Another Face"]
  n626["The Locker That Writes"]
  n627["The Last Faded Stripe"]
  n628["Forty and One"]
  n629["Pockets in the Curtains"]
  n630["Rubbings Before the Paint"]
  n631["A Tune for Every Quay"]
  n632["The Split Below the Name"]
  n633["Cold Stones at the Wall"]
  n634["Mint in the Anchor Socket"]
  n635["The First Child Across"]
  n636["A Strand from Every Cable"]
  n637["A Bench in the Bow"]
  n638["A Face for the Sister"]
  n639["Moorings on the Reef"]
  n640["The Last Strand Saved"]
  n641["The Tender Agnes Springs a Plank"]
  n642["Two Faces on the Quay"]
  n643["What the Moorings Held"]
  n644["A Cable of a Hundred Strands"]
  n645["Bessie’s Last Tide"]
  n646["The Face in the Portrait"]
  n647["The Pilots’ Last Sounding"]
  n648["The Swing Breaks"]
  n649["Bessie on the Quay"]
  n650["The Portrait Unveiled"]
  n651["The Short Channel Buoyed"]
  n652["The New Gantry"]
  n653["Bessie’s Last Correction"]
  n654["The Portrait Weathers"]
  n655["The Channel Named"]
  n656["The Swing Champion"]
  n611 --> n369
  n269 --> n612
  n613 --> n614
  n614 --> n615
  n615 --> n616
  n616 --> n617
  n617 --> n618
  n619 --> n620
  n620 --> n621
  n621 --> n622
  n622 --> n623
  n623 --> n624
  n625 --> n626
  n626 --> n627
  n627 --> n628
  n628 --> n629
  n629 --> n630
  n611 --> n631
  n631 --> n632
  n632 --> n633
  n633 --> n634
  n634 --> n635
  n635 --> n636
  n618 --> n637
  n624 --> n638
  n630 --> n639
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
```

### Salt Waste

```mermaid
flowchart LR
  n657(["The Blind Serai"])
  n664(["The Bitter Road"])
  n658["The Gourd Line"]
  n659["North an Octave Low"]
  n660["The Eighth Horizon"]
  n661["Clear Glass, Honest"]
  n662["Freight for Empty Boots"]
  n663["Both Halves of a Vow"]
  n665["The Drum After Dark"]
  n666["The Wreck Moved Again"]
  n667["Cups on the Hidden Path"]
  n668["A Scale with No Tooth"]
  n669["A Pair for the Muleteers"]
  n670["A Voice the Salt Kept"]
  n671["Every Cup Accounted For"]
  n672["The Glass That Saved a Caravan"]
  n673["The Voice That Was Orren’s"]
  n674["The Spring Moves"]
  n675["The Lens Box Goes South"]
  n676["A Voice for the Salt House"]
  n677["The Old Spring Returns"]
  n678["The Southern Glassmaker"]
  n679["Orren’s Own Word"]
  n680["The Spring Between Two"]
  n681["The Southern Glass Returns"]
  n682["Orren and the Old Carrier"]
  n683["The Spring Calendar Breaks"]
  n657 --> n658
  n658 --> n659
  n659 --> n660
  n660 --> n661
  n657 --> n662
  n662 --> n663
  n664 --> n665
  n665 --> n666
  n666 --> n667
  n664 --> n668
  n661 --> n669
  n663 --> n670
  n667 --> n671
  n669 --> n672
  n670 --> n673
  n671 --> n674
  n672 --> n675
  n673 --> n676
  n674 --> n677
  n675 --> n678
  n676 --> n679
  n677 --> n680
  n678 --> n681
  n679 --> n682
  n680 --> n683
```

### Salt Waste Frontier

```mermaid
flowchart LR
  n684(["White Wells"])
  n692(["Destination Erased"])
  n696(["Destination Without Land"])
  n685["The First Draw"]
  n686["The Mark That Rose"]
  n687["The Cup That Pours Back"]
  n688["A Hair a Market Day"]
  n689["The Cart That Rides Low"]
  n690["Figs in Wet Moss"]
  n691["Six Figs in the Cistern"]
  n693["The Well With No Bottom"]
  n694["A Name for a New Star"]
  n695["The Mirage Drawn Once"]
  n697["A Week on One Cord"]
  n698["A Notch for Every Journey"]
  n699["Shade for One Cup"]
  n700["Grafts from the Storm"]
  n701["The Well That Followed"]
  n702["The First Fig"]
  n703["A Book of Years It Was Not"]
  n704["A Well in the Market"]
  n705["A Fig for Every Family"]
  n706["The Mirage Came Back"]
  n707["The Thread Pulls Tight"]
  n708["The Figs’ First Winter"]
  n709["The Mirage of the Mirage"]
  n710["The Old Woman Spring Speaks"]
  n711["The Fig Under Glass"]
  n712["Esme Draws Herself"]
  n713["The Spring in the Waste"]
  n714["The Glass House Cracks"]
  n715["Esme Teaches the Horizon"]
  n716["The Waste Well Keeper"]
  n684 --> n685
  n685 --> n686
  n686 --> n687
  n687 --> n688
  n688 --> n689
  n689 --> n690
  n690 --> n691
  n692 --> n693
  n693 --> n694
  n694 --> n695
  n696 --> n697
  n697 --> n698
  n698 --> n699
  n699 --> n700
  n700 --> n701
  n691 --> n702
  n695 --> n703
  n701 --> n704
  n702 --> n705
  n703 --> n706
  n704 --> n707
  n705 --> n708
  n706 --> n709
  n707 --> n710
  n708 --> n711
  n709 --> n712
  n710 --> n713
  n711 --> n714
  n712 --> n715
  n713 --> n716
```

### Veil Coast

```mermaid
flowchart LR
  n717(["The Drowned Register"])
  n722(["The Third Knot"])
  n725(["The Kept Light"])
  n718["Six Turned Away"]
  n719["Callers Expected Tomorrow"]
  n720["The Small Warm Outline"]
  n721["The Seventh Bunk"]
  n723["The First Cry"]
  n724["Small Enough for the Sling"]
  n726["The Ladder Not Climbed"]
  n727["Breathing the Right Way"]
  n728["A Bunk Made Up"]
  n729["After the Ninety Days"]
  n730["Both Ways Through the Door"]
  n731["The Woman in the Long Bunk"]
  n732["A New Sling on the Hook"]
  n733["The Open Door Closes"]
  n734["A Bunk for Every Daughter"]
  n735["The Baby Chooses"]
  n736["The Door Keeper"]
  n737["The Bunk Room Names"]
  n738["The Girl on the Steps"]
  n739["The Keeper’s First Crossing"]
  n740["The Children Carve the Wave"]
  n741["The Two Mothers Knot"]
  n742["The Door in Winter"]
  n717 --> n718
  n718 --> n719
  n719 --> n720
  n720 --> n721
  n722 --> n723
  n723 --> n724
  n725 --> n726
  n726 --> n727
  n721 --> n728
  n724 --> n729
  n727 --> n730
  n728 --> n731
  n729 --> n732
  n730 --> n733
  n731 --> n734
  n732 --> n735
  n733 --> n736
  n734 --> n737
  n735 --> n738
  n736 --> n739
  n737 --> n740
  n738 --> n741
  n739 --> n742
```

### Ember Gate

```mermaid
flowchart LR
  n209(["Maintenance Window for a Miracle"])
  n744(["The Street That Must Burn Once"])
  n745(["The Trapper’s Door"])
  n750(["Lava Night"])
  n743["The Furnace Inhaled Our Names"]
  n746["The Basket Set Down"]
  n747["The Blank Age Column"]
  n748["The Old Woman’s Laugh"]
  n749["One Year at a Time"]
  n751["The Cane That Leafed"]
  n752["Cards Between the Ash"]
  n753["A Bubble in Every Bottle"]
  n754["The First Dozen Warm"]
  n755["The Tenth Bead Twice"]
  n756["A Card for the Hundredth Year"]
  n757["The Master’s Glass"]
  n758["The Porter’s Own Birthday"]
  n759["The Nephew’s First Bead"]
  n760["A Card for the Next Porter"]
  n761["The Grey Bead Examines Gorse"]
  n762["The Porter Girl’s First Card"]
  n763["Gorse’s Flaw"]
  n764["The Gate Supper Guest"]
  n765["The Nephew’s Own Flaw"]
  n209 --> n743
  n744 --> n743
  n745 --> n746
  n746 --> n747
  n747 --> n748
  n748 --> n749
  n750 --> n751
  n751 --> n752
  n752 --> n753
  n753 --> n754
  n754 --> n755
  n749 --> n756
  n755 --> n757
  n756 --> n758
  n757 --> n759
  n758 --> n760
  n759 --> n761
  n760 --> n762
  n761 --> n763
  n762 --> n764
  n763 --> n765
```

### Salt Watch

```mermaid
flowchart LR
  n269(["The Bell That Forgot You"])
  n767(["The Bitter Guard"])
  n772(["The Twentieth Tower"])
  n766["The Well Drank the Way Home"]
  n768["Sweat in the Bushel"]
  n769["Tax Paid in Tears"]
  n770["The Wheel With One Stain"]
  n771["An Appeal for Dinner"]
  n773["The Vat That Stays Clear"]
  n774["A Dinner for the Winner"]
  n775["Brine Back to Its Intake"]
  n776["Shares Sold to the Dead"]
  n777["Five Appeals at Once"]
  n778["The Widows’ Well"]
  n779["The Captain’s Own Appeal"]
  n780["The Well Under the Second Well"]
  n781["The New Captain of the Watch"]
  n782["The Diggers’ Descendants"]
  n783["The Captain’s Appeal"]
  n784["The Well Pays the Great-Grandson"]
  n785["The Wall Wedding Child"]
  n786["The Well Rope Frays"]
  n269 --> n766
  n767 --> n768
  n768 --> n769
  n769 --> n770
  n770 --> n771
  n772 --> n773
  n773 --> n774
  n774 --> n775
  n775 --> n776
  n771 --> n777
  n776 --> n778
  n777 --> n779
  n778 --> n780
  n779 --> n781
  n780 --> n782
  n781 --> n783
  n782 --> n784
  n783 --> n785
  n784 --> n786
```

### Cinderward

```mermaid
flowchart LR
  n104(["The Hospice Grows a Heart"])
  n787(["The King of Ash"])
  n788(["The Cost That Learned to Vote"])
  n790(["The Lung-Tax"])
  n791(["The Kiln Knight"])
  n801(["The Borrowed Pulse"])
  n808(["The Sealed Chimney"])
  n819(["The Great Spill"])
  n824(["The Missing Rest"])
  n371["The Dead Vote No"]
  n789["The Machine’s Widowed Minute"]
  n744["The Street That Must Burn Once"]
  n792["The Colour of a Kitchen"]
  n793["The Mould of a Hand"]
  n794["Pots That Do Not Ring"]
  n795["A Splinter of Every Mould"]
  n796["Birds on the Backs of Tiles"]
  n797["Dust on the Oil"]
  n798["Blue Glass First"]
  n799["Ink That Dries Green"]
  n800["Child Height"]
  n802["The Hand They Signed With"]
  n803["The Sigh Before the Dial"]
  n804["Room Left in the Sleeve"]
  n805["Legs That Learned the Slope"]
  n806["Fifty Right Hands"]
  n807["The Seventh Cup Boils"]
  n809["A Door in the Sky"]
  n810["Straight to a Whistle"]
  n811["The Captain’s Complaints"]
  n812["The Wrench That Rocks the Cradle"]
  n813["A Tune on the Boiler"]
  n814["Armour That Feels"]
  n815["The Spouse in the Forge"]
  n816["The Cart Driven by a Bell"]
  n817["The Sister in the Glass Tools"]
  n818["The Older Self Beyond"]
  n820["A Door for a Lost Home"]
  n821["A Cot Kept Empty"]
  n822["A Pantry with an Address"]
  n823["A Map with More Air"]
  n825["The Seventh Spoon"]
  n826["The Last Commission"]
  n827["Stew for the Night Shift"]
  n828["A Bird for the Next Roofer"]
  n829["Warm Enough at Child Height"]
  n830["A Name at the Seventh Place"]
  n831["A Comb Left on the Boiler"]
  n832["Nine Signatures for a Lullaby"]
  n833["The Vent Kitchen"]
  n834["The Bird on the Last Tile"]
  n835["A Thermometer for Every Ward"]
  n836["The Miner’s Other Names"]
  n837["The Comb Goes Home"]
  n838["Ten Signatures"]
  n839["A Kitchen at Every Vent"]
  n840["A Ridge of Birds"]
  n841["The Room Below Freezing"]
  n842["The Collapse Remembered"]
  n843["The Drummed Tune at the Door"]
  n844["The Eleventh Child"]
  n845["The Vent Kitchens’ Cookbook"]
  n846["The Birds Fly Home"]
  n847["The Cold Room Explained"]
  n848["The Foundry Says It"]
  n849["The Tune Reaches the Foundry"]
  n850["The Eleventh Child Hums"]
  n851["The Vent Book Copied"]
  n852["The Thirty-Second Bird"]
  n853["The Glacier Spring Source"]
  n854["The Twelve Names Carried"]
  n855["The Signal Heard Wrong"]
  n856["The Night Shift Words"]
  n104 --> n371
  n787 --> n371
  n788 --> n789
  n790 --> n744
  n791 --> n792
  n792 --> n793
  n793 --> n794
  n794 --> n795
  n795 --> n796
  n787 --> n797
  n797 --> n798
  n798 --> n799
  n799 --> n800
  n801 --> n802
  n802 --> n803
  n803 --> n804
  n804 --> n805
  n805 --> n806
  n806 --> n807
  n808 --> n809
  n809 --> n810
  n810 --> n811
  n811 --> n812
  n812 --> n813
  n790 --> n814
  n814 --> n815
  n815 --> n816
  n816 --> n817
  n817 --> n818
  n819 --> n820
  n820 --> n821
  n821 --> n822
  n808 --> n823
  n824 --> n825
  n825 --> n826
  n826 --> n827
  n796 --> n828
  n800 --> n829
  n807 --> n830
  n813 --> n831
  n822 --> n832
  n827 --> n833
  n828 --> n834
  n829 --> n835
  n830 --> n836
  n831 --> n837
  n832 --> n838
  n833 --> n839
  n834 --> n840
  n835 --> n841
  n836 --> n842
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
```

### Mirror-Salt Waste

```mermaid
flowchart LR
  n857(["The Reflection Play"])
  n859(["Salt Does Not Lie"])
  n864(["Sunniva’s Brother"])
  n868(["The Witness Glass"])
  n858["The Mirror That Gave Birth to Elsewhere"]
  n860["The Reflection’s Oath"]
  n861["One Fist, Three Confessions"]
  n862["Margins for a Blind Sister"]
  n863["A Recipe for Burning Silver"]
  n865["What Lies Past the East Pane"]
  n866["Four Reflections, One Groom"]
  n867["A Shade Easier to Strip"]
  n869["A Penny to Look"]
  n870["A Rhythm Sold as a Dance"]
  n871["The Lens That Was Cleaned"]
  n872["The Recipe in the Margin"]
  n873["A Pane with No Flaw"]
  n874["The Wagoner Tapped Back"]
  n875["The Clerk’s Brother"]
  n876["The Apprentice’s First Pane"]
  n877["The Wagoner’s Last Well"]
  n878["The Brother Writes Back"]
  n879["The First One Out"]
  n880["The Dancers Learn the Lullaby"]
  n881["The List Behind the Glass"]
  n882["The Woman from Forty Years Ago"]
  n883["The Gallery Dances Slow"]
  n884["The Mirror Hall Letters"]
  n885["The Woman from the Glass Works"]
  n886["The Last Well Inn"]
  n857 --> n858
  n859 --> n860
  n860 --> n861
  n861 --> n862
  n862 --> n863
  n864 --> n865
  n865 --> n866
  n866 --> n867
  n868 --> n869
  n869 --> n870
  n868 --> n871
  n863 --> n872
  n867 --> n873
  n870 --> n874
  n872 --> n875
  n873 --> n876
  n874 --> n877
  n875 --> n878
  n876 --> n879
  n877 --> n880
  n878 --> n881
  n879 --> n882
  n880 --> n883
  n881 --> n884
  n882 --> n885
  n883 --> n886
```

### Anchor Field

```mermaid
flowchart LR
  n104(["The Hospice Grows a Heart"])
  n888(["The Fleet in One Shadow"])
  n889(["Down the Chains"])
  n895(["Bryony’s Stair"])
  n887["The Tide That Refused Harbor"]
  n890["Six Places Laid"]
  n891["New Tenants of the Fallow"]
  n892["The Seventh Order"]
  n893["A Sky Anchor in Public Hands"]
  n894["Soup Bones in the Strongbox"]
  n896["A Guest in the Office"]
  n897["A Ring on the Wrong Finger"]
  n898["Tomorrow’s Date"]
  n899["People and Ballast"]
  n900["Strongbox Soup for the Field"]
  n901["A Ledger for the Crossing"]
  n902["The Twelfth Box"]
  n903["The Family Without a Line"]
  n904["The Captain’s Letter Read"]
  n905["The Mother Comes to Count"]
  n906["The Divers Write Their Own"]
  n907["The Mother Counts a Crossing"]
  n908["The Letter Opened"]
  n909["The Counters’ School"]
  n104 --> n887
  n888 --> n887
  n889 --> n890
  n890 --> n891
  n891 --> n892
  n892 --> n893
  n893 --> n894
  n895 --> n896
  n896 --> n897
  n897 --> n898
  n898 --> n899
  n894 --> n900
  n899 --> n901
  n900 --> n902
  n901 --> n903
  n902 --> n904
  n903 --> n905
  n904 --> n906
  n905 --> n907
  n906 --> n908
  n907 --> n909
```

### Veil Coast Frontier

```mermaid
flowchart LR
  n910(["Rime Lanterns"])
  n888(["The Fleet in One Shadow"])
  n918(["The Inland Tide"])
  n911["Boots Worn Thin"]
  n912["Shoal Depths Sung"]
  n913["The Burner Below the Waterline"]
  n914["Six Rungs Cut"]
  n915["Twelve Last Coals"]
  n916["Three Hulls as One"]
  n917["Orders Under the Tongue"]
  n919["Listening to the Shingle"]
  n920["Baked on the Falling Tide"]
  n921["Wax Warmed in a Coat"]
  n922["Two Boats in the Seams"]
  n923["One Side Fogged"]
  n924["Two Extra Holes"]
  n925["Six Seasons of Rain"]
  n926["A Seam That Opens from Inside"]
  n927["Three Blank Spaces"]
  n928["Green Glass Checked After Dark"]
  n929["Twelve Houses Lit"]
  n930["A Voice Without Stitches"]
  n931["The Old Coastline Fades"]
  n932["A Sieve of Her Own"]
  n933["The Thirteenth Coal"]
  n934["The Name He Could Not Read"]
  n935["The New Coastline"]
  n936["The Glass That Rang Wrong"]
  n937["The Hearth Goes Cold"]
  n938["The Forty-First Name"]
  n939["The New Dyke Holds"]
  n940["The Girl Who Sorts by Sound"]
  n941["Elsin Names an Heir"]
  n942["The Sister Sails Out"]
  n943["The Mirror Settles"]
  n944["The Coast Hums"]
  n945["The Hearth in a New House"]
  n946["The Sister Stays"]
  n947["The Coast Is Surveyed"]
  n948["The Bell Girl Grows Up"]
  n910 --> n911
  n911 --> n912
  n912 --> n913
  n913 --> n914
  n914 --> n915
  n888 --> n916
  n916 --> n917
  n918 --> n919
  n919 --> n920
  n920 --> n921
  n921 --> n922
  n922 --> n923
  n910 --> n924
  n924 --> n925
  n925 --> n926
  n926 --> n927
  n927 --> n928
  n915 --> n929
  n917 --> n930
  n923 --> n931
  n928 --> n932
  n929 --> n933
  n930 --> n934
  n931 --> n935
  n932 --> n936
  n933 --> n937
  n934 --> n938
  n935 --> n939
  n936 --> n940
  n937 --> n941
  n938 --> n942
  n939 --> n943
  n940 --> n944
  n941 --> n945
  n942 --> n946
  n943 --> n947
  n944 --> n948
```

### Pale Measure

```mermaid
flowchart LR
  n949(["The Engine With an Off-Switch"])
  n541(["The Heresy of a Gentle Horizon"])
  n105(["When Noon Came Bleeding"])
  n114(["The Archive of Open Wounds"])
  n953(["Mercy Has a Mouth"])
  n369(["The Hunger That Asked to Be Taxed"])
  n103(["Seven Lamps for Six Streets"])
  n955(["The Weigh House"])
  n960(["The Seed Test"])
  n100(["A Sun Small Enough"])
  n950["Three Hands on One Lever"]
  n209["Maintenance Window for a Miracle"]
  n951["The Person the Engine Must Outlive"]
  n788["The Cost That Learned to Vote"]
  n952["The Face That Noon Borrowed"]
  n954["A Hunger Needs an Address"]
  n956["Crumbs in a Baker’s Beard"]
  n957["Ounces Cast in Pastry Moulds"]
  n958["Cinnamon in the Judicial Tea"]
  n959["An Hour Given Away"]
  n961["Three Days Uneaten"]
  n962["Crumbs in the Sleeves"]
  n963["Mice Under the Bench"]
  n964["The Smallest Mouse"]
  n965["A Sun the Size of a Plum"]
  n966["An Hour of Her Own"]
  n967["A Mouse for Every Scale"]
  n968["The Little Sun Goes Out"]
  n969["The Hour Goes to a Sentry"]
  n970["The Mouse That Found Gold"]
  n971["The Novice Who Kept a Flame"]
  n972["The Sentry Stands Down"]
  n973["The Treasurer’s Ledger"]
  n974["The Smokeless Flame Spreads"]
  n975["The Sentry Sleeps"]
  n976["The Code Is Broken"]
  n977["The Clean Flame in the City"]
  n978["The Sentry’s Last Watch"]
  n979["The Skimmed Coins Returned"]
  n949 --> n950
  n950 --> n209
  n209 --> n951
  n951 --> n788
  n541 --> n952
  n105 --> n952
  n114 --> n952
  n953 --> n954
  n369 --> n954
  n103 --> n954
  n955 --> n956
  n956 --> n957
  n957 --> n958
  n958 --> n959
  n960 --> n961
  n961 --> n962
  n962 --> n963
  n963 --> n964
  n100 --> n965
  n959 --> n966
  n964 --> n967
  n965 --> n968
  n966 --> n969
  n967 --> n970
  n968 --> n971
  n969 --> n972
  n970 --> n973
  n971 --> n974
  n972 --> n975
  n973 --> n976
  n974 --> n977
  n975 --> n978
  n976 --> n979
```

### White Meridian

```mermaid
flowchart LR
  n980(["Beyond the Last Dial"])
  n985(["The Gnomon Without a Shadow"])
  n989(["Where It Hangs"])
  n981["Name Your First Tree"]
  n982["Signs That Point Home"]
  n983["The Cart Beyond the Horizon"]
  n984["Between Them and the Sky"]
  n986["A Keeper Still Waiting"]
  n987["The Owner Asleep on the Meridian"]
  n988["Three Towns, One Noon"]
  n990["A Hollow Big Enough for a Noon"]
  n991["Water That Tastes of Daylight"]
  n992["A Harness with No Caravan"]
  n993["Rest at the First Bend"]
  n994["A Clock That Agrees"]
  n995["The Tack Room of Lost Caravans"]
  n996["A Sail for the Exiles"]
  n997["A Midnight for Three Towns"]
  n998["The Harness Nobody Claimed"]
  n999["The Exiles Write Home"]
  n1000["The Clock Carrier Retires"]
  n1001["The Goat Girl Grows Up"]
  n1002["The Shadow Place Visited"]
  n1003["The Three Towns Keep Time"]
  n1004["The Goat Girl’s First Caravan"]
  n1005["The Exiles Return a Visit"]
  n1006["The Apprentices’ Clock"]
  n1007["The Goat Caravan Trades"]
  n980 --> n981
  n981 --> n982
  n982 --> n983
  n983 --> n984
  n985 --> n986
  n986 --> n987
  n987 --> n988
  n989 --> n990
  n990 --> n991
  n991 --> n992
  n984 --> n993
  n988 --> n994
  n992 --> n995
  n993 --> n996
  n994 --> n997
  n995 --> n998
  n996 --> n999
  n997 --> n1000
  n998 --> n1001
  n999 --> n1002
  n1000 --> n1003
  n1001 --> n1004
  n1002 --> n1005
  n1003 --> n1006
  n1004 --> n1007
```

### Smothered Kiln

```mermaid
flowchart LR
  n1008(["The Silent Watch"])
  n1013(["The Listening Stone"])
  n1017(["Empty Rooms"])
  n1021(["The Last Word"])
  n1009["Blankets Failed on Purpose"]
  n1010["A Family in a Folded Blanket"]
  n1011["The Quilt Over the Crack"]
  n1012["Corrections Through the Boards"]
  n1014["Parsley on the Hottest Graves"]
  n1015["Wool That Smells of the Tenant"]
  n1016["The Wrong Pairs"]
  n1018["A Jar That Coughs"]
  n1019["A Fingerprint Under the Paw"]
  n1020["One Stone Each Time"]
  n1022["Signed for Before the Thief"]
  n1023["His Old Name"]
  n1024["The Weakest Arch"]
  n1025["Every Verse a Minute"]
  n1026["Vows for Two Stokers"]
  n1027["A Stone from Before the Pit"]
  n1028["A Pair That Walked Up"]
  n1029["The Refrain Alone"]
  n1030["A Vow for the Corrector"]
  n1031["The Pile at the Pit Mouth"]
  n1032["The Pair Comes Back Down"]
  n1033["The Cantor’s Apprentice"]
  n1034["The Corrector’s Last Dawn"]
  n1035["The Upside-Down Town Floods"]
  n1036["The Porter Walks Up"]
  n1037["The Apprentice Sings a Wedding"]
  n1038["Keir Is Married Again"]
  n1039["The Town Under the Water"]
  n1040["Varkel Sees the Sky"]
  n1041["The Apprentice Takes the Pit"]
  n1042["Keir Corrects a Child"]
  n1043["The Grain Jars Filled"]
  n1044["Varkel Takes a Name for a Star"]
  n1008 --> n1009
  n1009 --> n1010
  n1010 --> n1011
  n1011 --> n1012
  n1013 --> n1012
  n1013 --> n1014
  n1014 --> n1015
  n1015 --> n1016
  n1017 --> n1018
  n1018 --> n1019
  n1019 --> n1020
  n1021 --> n1022
  n1022 --> n1023
  n1023 --> n1024
  n1024 --> n1025
  n1012 --> n1026
  n1020 --> n1027
  n1016 --> n1028
  n1025 --> n1029
  n1026 --> n1030
  n1027 --> n1031
  n1028 --> n1032
  n1029 --> n1033
  n1030 --> n1034
  n1031 --> n1035
  n1032 --> n1036
  n1033 --> n1037
  n1034 --> n1038
  n1035 --> n1039
  n1036 --> n1040
  n1037 --> n1041
  n1038 --> n1042
  n1039 --> n1043
  n1040 --> n1044
```

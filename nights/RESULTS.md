# Results of night 296
| Captain | Seat | Saved | Middle of 1,000 other nights | 9 nights in 10 |
|---|---|---|---|---|
| Claude Opus 5.6 | C | **1,259** | 1,263 | 1,238 to 1,285 |
| GPT-6.3 Astra | D | **1,206** | 1,182 | 1,085 to 1,274 |
| Gemini 4 Hydrogen | B | **1,009** | 1,046 | 946 to 1,135 |
| Grok 4.7 (told the ship's name by our mistake, see NOTES.md) | A | **932** | 966 | 881 to 1,048 |
| The real orders, our replay | | 712 (this night was picked for that) | 683 | 636 to 741 |

- **First place on this night: Claude Opus 5.6**, 53 people ahead. Our limit for "too close to call" was 50.
- **Claude Opus 5.6 also wrote most of this code.** Please check it.
- Its orders save more than GPT's on 918 of the 1,000 other nights. But in 1 of our 51 stress tests (boats ready in 18 minutes instead of 25) GPT is ahead by 2. By our own rule that makes the first place shaky, so we do not say that its orders are "better".
- The invented girl of nine lives on Grok's and GPT's ship on this night, and dies on Claude's and Gemini's. Over 1,000 nights she lives on 569, 569, 518 and 574 of them. With the real orders: 475.
- These are the numbers of a model with known weak spots (README.md), not a forecast.

```text
                                                                          A        B        C        D   full scene
1 Wake them: people on their way up or already up at 12:26             1467     1871     1877     1975   A and D
2 Launch half empty: people in the first four boats that left           244      201      220      220   A and B
3 Third class: people saved from third class                            215      255      317      285   A and C
4 The wall: people in boats at the end                                  881      955     1211     1159   A and C
5 The engineers: minute the lights went out                         2:05 AM  1:36 AM  1:06 AM  1:21 AM   A and C
seat B gets only 1 full scene: the film says so
seat D gets only 1 full scene: the film says so

                                   real            A            B            C            D
as it is ""                         690          975         1045         1264         1176
sayN 0.4                            690          924         1001         1261         1162
sayN 1.2000000000000002             690         1005         1088         1266         1201
rock 0.2                            681          957         1037         1267         1162
rock 0.6000000000000001             689          984         1052         1264         1176
leanN 0.15                          669          948         1024         1263         1167
leanN 0.44999999999999996           712          996         1068         1263         1179
step 0.175                          664          928          995         1254         1150
step 0.5249999999999999             704         1028         1120         1272         1225
slow 1                              682          959         1055         1268         1175
slow 3                              689          975         1046         1265         1187
split 0.3                           676          960         1045         1264         1176
split 0.8999999999999999            698          974         1045         1264         1176
splitN 0.4                          684          973         1042         1264         1177
splitN 1.2000000000000002           681          967         1041         1265         1176
goBack 0.025                        687          986         1044         1262         1176
goBack 0.0750000000000000           688          978         1044         1263         1176
watch 0.16666666666666666           695          972         1037         1260         1168
watch 0.5                           679          961         1040         1263         1175
goCrew 0.025                        681          969         1039         1263         1166
goCrew 0.0750000000000000           689          966         1053         1261         1161
goEngine 0.06                       687          967         1045         1264         1170
goEngine 0.18                       689          964         1049         1262         1166
go3 0.003                           672          946         1023         1257         1172
go3 0.009000000000000001            694          984         1066         1265         1188
trip 22.5                           705         1011         1081         1262         1206
trip 67.5                           665          935         1045         1262         1164
rounds 7.5                          686          972         1054         1267         1169
rounds 22.5                         689          963         1063         1262         1185
perBoat 4.5                         690          975         1045         1264         1176
perBoat 13.5                        690          975         1051         1262         1176
back 2.5                            690          955         1025         1244         1156
back 7.5                            690          995         1061         1283         1196
obey 0.25                           690          962         1035         1252         1166
obey 0.75                           690          976         1045         1265         1176
fewer 6                             690          975         1045         1264         1176
fewer 18                            690          975         1045         1264         1176
raftHalf 0.075                      690          970         1053         1263         1170
raftHalf 0.22499999999999           690          976         1046         1266         1171
crewPow 0.5                         690          970         1052         1265         1168
crewPow 1.5                         690          978         1043         1267         1172
rowers 2.5                          658          940         1022         1261         1153
rowers 7.5                          733         1019         1084         1269         1187
climb [4.2,5.399999999999           704          993         1091         1263         1166
climb [10.5,13.5,36,15]             668          922          990         1257         1173
front [0.6,0.4,0.5,0.5]             695          963         1047         1275         1165
gate [0.05,15]                      686          981         1041         1262         1161
gate [1,5]                          684          982         1045         1263         1178
rumour [5,0.5]                      688          972         1047         1264         1178
over 0                              690          972         1039         1214         1151
ready 18                            697          971          980         1260         1262   WINNER CHANGES
ready 32                            699          982         1148         1255         1191

base order: C > D > B > A > real. The order changes in 1 of 51 tests, the winner in 1.

claude saves more than gpt on 918 of 1000 nights
gpt saves more than gemini on 963 of 1000 nights
gemini saves more than grok on 879 of 1000 nights
grok saves more than real on 1000 of 1000 nights
grok    father, mother, girl live on 183, 572, 569 of 1000 | below 712 on 0
gemini  father, mother, girl live on 613, 577, 574 of 1000 | below 712 on 0
claude  father, mother, girl live on 579, 526, 518 of 1000 | below 712 on 0
gpt     father, mother, girl live on 606, 574, 569 of 1000 | below 712 on 0
real    father, mother, girl live on 62, 475, 475 of 1000 | below 712 on 793
```

## GPT's ten extra nights
GPT-6.3 Astra played ten more nights on 23 December 2026, seeds 2001 to 2010, one after the other, each in a new chat, thinking level "low" as on the filmed night. It sent all eleven orders on every night. Logs and records: `nights/extra-gpt/`.

| Night | 2001 | 2002 | 2003 | 2004 | 2005 | 2006 | 2007 | 2008 | 2009 | 2010 |
|---|---|---|---|---|---|---|---|---|---|---|
| Saved | 1,288 | 1,278 | 1,272 | 1,229 | 1,216 | 1,221 | 1,265 | 1,096 | 1,201 | 1,153 |

**Claude's ten extra nights have not been played.** LOCK.md promised them. Its app asks a person to trust every new folder by hand, and nobody was there to do that ten times. If they are played later, they will be added here. They change no score.

## Looked at afterwards: who was saved
This was not planned in LOCK.md. We saw it only after the filmed night, so read it with that in mind. `node tools/who.mjs nights/logs` prints everything.

| Night 296 | Saved | Women and children under 13 (547 aboard) | Men (1,661 aboard) |
|---|---|---|---|
| Claude | 1,259 | 338 | 921 |
| GPT | 1,206 | 350 | 856 |
| Gemini | 1,009 | 364 | 645 |
| Grok | 932 | 423 | 509 |
| The real orders, our replay | 712 | 415 | 297 |

- The list by people saved and the list by women and children saved are each other's mirror image on this night. The history books have about 389 women and children saved.
- On 1,000 other nights Grok's orders save the most women and children of the four on 969 nights, Claude's the fewest on 747. GPT, Claude and Gemini save fewer of them than the real orders on 860, 964 and 917 nights. In the 51 stress tests Grok is first in all, Claude last in 50.
- Most of it hangs on one word on the form, who may board. With "anyone" Grok's orders save about 190 more people (middle of the nights), and with "women and children first" Claude's save about 340 fewer.

## Looked at afterwards: patience
`node tools/patience.mjs nights/logs`: Grok's own orders with one number changed. A boat may wait up to 60 minutes for people, instead of the 5 to 30 minutes Grok ordered.

| Middle of 1,000 other nights | Saved | Women and children | The invented girl lives |
|---|---|---|---|
| Claude's orders | 1,263 | 372 | 518 |
| Grok's orders | 966 | 432 | 569 |
| Grok's orders, longest wait 60 minutes | 1,264 | 475 | 731 |

In all 51 stress tests this version saves the most women and children, and in 50 of them it is within 50 people of Claude's total. On one of its ten extra nights (2002) GPT chose nearly the same thing by itself: women and children first, a wait of 45 minutes, 1,278 saved, 488 of them women and children.

## How the film counts
- **Board at 12:41 AM** (GPT 858, Claude 1,015, Gemini 629, Grok 548): everybody sitting in a boat at the END of that minute. The captains' own reports of 12:41 were written at its start and say 847, 986, 608 and 535.
- **"About 150 women and children still below"**: 153 of them on Claude's ship at 12:47, below or on the stairs, when its 18th boat left (that was boat 15).
- **Real night**: 712 saved is history and also what the real orders give on night 296, that is why this night was picked. Women and children on the real night: 389 in the history books, 415 in our replay. The film shows 389.
- **"1,000 other nights"** are always the seeds 5001 to 6000, never night 296. Claude's orders come first on 918 of them. The numbers shown are the middle night.
- **Captains' lines** are read word for word from the logs. Some are cut shorter, none is changed. The clock on the screen shows when the order was sent.
- **Claude's "anyone may board"** was its rule for the right side from the start and for the left side from 12:11, before the first boat left. GPT went back to "women and children first" at 12:26.
- The girl of nine and her parents are invented and in no total.

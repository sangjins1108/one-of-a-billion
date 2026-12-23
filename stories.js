// Each row pairs a prompt and three choices with their stat effects.
const storyData=[
 {
  "rows": {
   "0": {
    "tags": [
     "help",
     "study",
     "build"
    ],
    "en": [
     "Mina finds a leak beneath your school. The caretaker hands you a flashlight. In the beam, a thin stream runs uphill along a pipe.",
     "Gather friends to carry buckets",
     "Learn how the valve works",
     "Trace the pipe on the school map"
    ],
    "ko": [
     "미나가 학교 지하에서 새는 물을 발견합니다. 관리인이 건넨 손전등을 비추니 가느다란 물줄기가 관을 따라 위로 흐릅니다.",
     "친구들을 모아 양동이로 물을 나른다",
     "밸브 작동법을 배운다",
     "학교 지도에 배관을 그린다"
    ]
   },
   "2": {
    "tags": [
     "study",
     "work",
     "help"
    ],
    "en": [
     "The water crew offers you a place. Your family could use another income. Mina quietly puts her ferry savings on the table.",
     "Spend your savings on engineering school",
     "Take a paid apprenticeship",
     "Stay home and organize well checks"
    ],
    "ko": [
     "급수팀에서 제안이 왔지만 집에는 생활비가 부족합니다. 미나가 배를 타려고 모은 돈을 조용히 식탁에 올립니다.",
     "모은 돈으로 공학을 공부한다",
     "급여를 받는 견습생이 된다",
     "마을에 남아 우물 점검단을 꾸린다"
    ]
   },
   "4": {
    "tags": [
     "work",
     "teach",
     "build"
    ],
    "en": [
     "The town can fund one position. Mina reads the job titles aloud and laughs. You used to do all three for free.",
     "Keep the pumps running overnight",
     "Teach repairs at school",
     "Design a rain collector for the docks"
    ],
    "ko": [
     "마을은 일자리 하나만 지원할 수 있습니다. 미나가 직함을 읽다가 웃습니다. 예전엔 셋 다 공짜로 하던 일이니까요.",
     "밤새 펌프를 관리한다",
     "학교에서 수리법을 가르친다",
     "부두에 빗물받이를 설계한다"
    ]
   },
   "5": {
    "tags": [
     "share",
     "work",
     "help"
    ],
    "en": [
     "Mina asks you to help raise her child, Sol. That evening a long contract arrives from the mainland. The last ferry leaves at dawn.",
     "Share a home and split the care",
     "Take the contract and send money home",
     "Set up a care circle near the docks"
    ],
    "ko": [
     "미나가 아이 솔이를 함께 키우자고 합니다. 저녁에 육지에서 장기 계약서가 왔습니다. 마지막 배는 새벽에 떠납니다.",
     "한집에서 살며 돌봄을 나눈다",
     "계약을 맺고 집에 돈을 보낸다",
     "부두에 공동 돌봄 모임을 만든다"
    ]
   },
   "7": {
    "tags": [
     "study",
     "share",
     "save"
    ],
    "en": [
     "Sol slides a glass across the table. Even the oldest well tastes of salt now. There is one barrel of rainwater left.",
     "Send a sample to the city",
     "Divide the barrel among families",
     "Seal it for emergencies"
    ],
    "ko": [
     "솔이가 물잔을 내밉니다. 가장 오래된 우물도 이제 짭니다. 빗물은 한 통 남았습니다.",
     "도시로 표본을 보낸다",
     "이웃들과 나눈다",
     "비상용으로 봉인한다"
    ]
   },
   "8": {
    "tags": [
     "risk",
     "build",
     "help"
    ],
    "en": [
     "A storm exposes an old freshwater spring beyond the cliffs. The next tide will cover the path. Mina has room for one more in her boat.",
     "Join the survey team",
     "Stay to reinforce the reserve tanks",
     "Bring the two rival fishing crews together"
    ],
    "ko": [
     "폭풍 뒤 절벽 너머에 옛 샘터가 드러났습니다. 밀물이 들면 길이 잠깁니다. 미나의 배에 한 자리가 남았습니다.",
     "탐사대에 합류한다",
     "남아서 비상 물탱크를 보강한다",
     "경쟁하던 두 어선의 선원들을 모은다"
    ]
   },
   "10": {
    "tags": [
     "save",
     "teach",
     "share"
    ],
    "en": [
     "After a lean season you find a crate of spare filters in the old workshop. Sol, now grown, asks who owns what everyone needs.",
     "Save them for your household",
     "Open a neighborhood repair bench",
     "Start a lending library with Sol"
    ],
    "ko": [
     "힘겨운 계절이 지나고 옛 작업장에서 필터 한 상자를 찾았습니다. 다 자란 솔이가 모두에게 필요한 물건은 누구 것이냐고 묻습니다.",
     "가족을 위해 보관한다",
     "이웃을 위한 수리대를 연다",
     "솔이와 대여소를 연다"
    ]
   },
   "11": {
    "tags": [
     "teach",
     "rest",
     "help"
    ],
    "en": [
     "A child brings you the flashlight you used at school. It still works. Outside, Mina calls your name from the pier.",
     "Lead one last workshop by its light",
     "Take the child on a slow walk home",
     "Signal Mina and wait for her answer"
    ],
    "ko": [
     "아이가 학창 시절 쓰던 손전등을 가져옵니다. 아직 켜집니다. 밖에서는 미나가 부두에서 당신을 부릅니다.",
     "그 불빛 아래 마지막 수업을 연다",
     "아이와 천천히 집까지 걸어간다",
     "미나에게 불빛으로 신호를 보낸다"
    ]
   },
   "1a": {
    "tags": [
     "teach",
     "help",
     "save"
    ],
    "en": [
     "Your bucket crew still meets on Saturdays. One morning Mina arrives alone. The others now work at the docks.",
     "Train younger children",
     "Take a friend's dock shift",
     "Sell the spare buckets"
    ],
    "ko": [
     "토요일마다 모이던 양동이 부대에 오늘은 미나만 왔습니다. 다른 친구들은 부두에서 일합니다.",
     "동생들을 가르친다",
     "친구 대신 부두에서 일한다",
     "남은 양동이를 판다"
    ]
   },
   "1b": {
    "tags": [
     "build",
     "teach",
     "work"
    ],
    "en": [
     "The caretaker has retired. Only you remember which valve sticks when the tide rises. Mina wants to try it herself.",
     "Make a longer handle",
     "Guide Mina through the repair",
     "Offer to check it for pocket money"
    ],
    "ko": [
     "관리인이 은퇴했습니다. 밀물 때 걸리는 밸브를 아는 사람은 당신뿐입니다. 미나가 직접 해 보고 싶어 합니다.",
     "긴 손잡이를 만든다",
     "미나에게 수리법을 알려 준다",
     "용돈을 받고 점검한다"
    ]
   },
   "1c": {
    "tags": [
     "study",
     "help",
     "risk"
    ],
    "en": [
     "Your map shows a line that ends under the fish market. Mina hears water beneath the floor every high tide.",
     "Compare old harbor plans",
     "Ask the fishmongers to listen",
     "Explore the cellar at low tide"
    ],
    "ko": [
     "지도 속 관 하나가 어시장 아래에서 끝납니다. 밀물 때마다 미나는 바닥 밑에서 물소리를 듣습니다.",
     "옛 항구 도면과 비교한다",
     "상인들과 소리를 들어 본다",
     "썰물에 지하실을 탐사한다"
    ]
   },
   "3a": {
    "tags": [
     "study",
     "work",
     "teach"
    ],
    "en": [
     "Your final project could explain why the oldest well stays fresh. A city firm offers a job if you give them the data.",
     "Keep testing through winter",
     "Accept the firm's offer",
     "Publish a guide with Mina"
    ],
    "ko": [
     "졸업 연구로 가장 오래된 우물만 짜지 않은 이유를 밝힐 수 있습니다. 도시의 회사가 자료를 주면 채용하겠다고 합니다.",
     "겨울까지 실험한다",
     "회사 제안을 받는다",
     "미나와 안내서를 낸다"
    ]
   },
   "3b": {
    "tags": [
     "work",
     "build",
     "help"
    ],
    "en": [
     "Your first paycheck comes with a key to the pump house. The night crew sleeps beside a rattling motor.",
     "Take paid overtime",
     "Rebuild the motor mount",
     "Negotiate shorter shifts"
    ],
    "ko": [
     "첫 월급과 함께 펌프실 열쇠를 받았습니다. 야간반은 덜컹대는 모터 옆에서 잠을 잡니다.",
     "야근 수당을 받는다",
     "모터 받침을 고친다",
     "근무 시간 단축을 협상한다"
    ]
   },
   "3c": {
    "tags": [
     "help",
     "study",
     "teach"
    ],
    "en": [
     "Your volunteers find three salty wells. The mayor says a warning will ruin market day.",
     "Warn families door to door",
     "Pay for a second test",
     "Show the results at the market"
    ],
    "ko": [
     "점검단이 짠 우물 세 곳을 찾았습니다. 시장은 경고를 내면 장날을 망친다고 합니다.",
     "집마다 찾아가 알린다",
     "재검사 비용을 낸다",
     "장터에서 결과를 설명한다"
    ]
   },
   "6a": {
    "tags": [
     "rest",
     "teach",
     "work"
    ],
    "en": [
     "Sol wakes you every dawn to watch the tide. You have slept through two shifts. Mina offers to change her hours.",
     "Take a month off",
     "Teach Sol to keep a tide diary",
     "Move to evening shifts"
    ],
    "ko": [
     "솔이는 새벽마다 물때를 보자며 깨웁니다. 벌써 두 번이나 늦잠으로 결근했습니다. 미나가 근무를 바꾸겠다고 합니다.",
     "한 달 쉰다",
     "솔이에게 물때 일기 쓰기를 가르친다",
     "저녁 근무로 옮긴다"
    ]
   },
   "6b": {
    "tags": [
     "share",
     "save",
     "teach"
    ],
    "en": [
     "From the mainland you hear Sol call you “the voice in the phone.” Your bonus could pay for a season at home.",
     "Buy a ferry pass",
     "Save for Sol's future",
     "Build a little radio together by mail"
    ],
    "ko": [
     "육지에서 전화를 하니 솔이가 당신을 ‘전화기 속 목소리’라고 부릅니다. 상여금이면 한 철은 집에서 지낼 수 있습니다.",
     "정기 승선권을 산다",
     "솔이의 미래를 위해 저축한다",
     "우편으로 부품을 보내 함께 라디오를 만든다"
    ]
   },
   "6c": {
    "tags": [
     "help",
     "build",
     "save"
    ],
    "en": [
     "The care circle has outgrown the net shed. A boat owner offers space in exchange for weekend labor.",
     "Take the weekend shifts",
     "Convert a disused classroom",
     "Keep the circle small"
    ],
    "ko": [
     "돌봄 모임에 그물 창고가 비좁습니다. 선주가 주말에 일해 주면 공간을 빌려주겠다고 합니다.",
     "주말 일을 맡는다",
     "빈 교실을 개조한다",
     "모임 규모를 유지한다"
    ]
   },
   "9a": {
    "tags": [
     "study",
     "build",
     "save"
    ],
    "en": [
     "At the spring you find an old stone channel leading to another village. Diverting it could leave their fields dry.",
     "Measure both villages’ needs",
     "Build a shared gate",
     "Collect only the overflow"
    ],
    "ko": [
     "샘터에는 이웃 마을로 이어지는 돌수로가 있습니다. 물길을 돌리면 그곳 밭이 마를 수 있습니다.",
     "두 마을의 수요를 조사한다",
     "공동 수문을 만든다",
     "넘치는 물만 받는다"
    ]
   },
   "9b": {
    "tags": [
     "build",
     "share",
     "work"
    ],
    "en": [
     "Your tanks hold through the tide, but the school roof collapses under its collector. Classes move outdoors.",
     "Build lighter collectors",
     "Give the school your tank",
     "Take a rebuilding contract"
    ],
    "ko": [
     "물탱크는 버텼지만 학교 지붕이 빗물받이 무게로 무너졌습니다. 수업은 운동장에서 열립니다.",
     "가벼운 집수기를 만든다",
     "학교에 물탱크를 준다",
     "재건 공사를 맡는다"
    ]
   },
   "9c": {
    "tags": [
     "help",
     "work",
     "teach"
    ],
    "en": [
     "The crews agree to ferry water if someone gives up a fishing berth. Mina puts her name down. It is her only income.",
     "Split the lost wages",
     "Buy her catch in advance",
     "Train rotating volunteers"
    ],
    "ko": [
     "물 운반을 위해 조업 자리를 하나 비워야 합니다. 유일한 수입인데도 미나가 지원합니다.",
     "소득 손실을 나눠 부담한다",
     "미나가 잡을 생선을 선구매한다",
     "교대 자원봉사자를 교육한다"
    ]
   }
  },
  "path": {"en":["A path to the spring now links the two villages.","The tanks still bear the marks of the highest tide.","The crews keep a boat ready for water runs."],"ko":["샘으로 가는 길이 두 마을을 잇습니다.","물탱크에는 가장 높은 밀물 자국이 남았습니다.","선원들은 물을 실어 나를 배 한 척을 늘 준비해 둡니다."]},
  "title": {
   "en": [
    "The last sweet well",
    "Salt is creeping into the wells of your fishing town. Your best friend Mina can taste it before the meters can."
   ],
   "ko": [
    "마지막 우물",
    "어촌의 우물에 바닷물이 스며듭니다. 단짝 미나는 측정기보다 먼저 짠맛을 알아챕니다."
   ]
  },
  "events": {
   "en": [
    "A burst pipe costs you sleep and supplies.",
    "Neighbors bring tools and a hot meal."
   ],
   "ko": [
    "배관이 터져 잠을 설치고 물자를 잃었습니다.",
    "이웃이 공구와 따뜻한 음식을 가져왔습니다."
   ]
  },
  "outcome": {
   "en": [
    "Your family gets through the next shortage. Sol still wonders who went without.",
    "The bench stays open long after your hands grow stiff.",
    "Sol's lending ledger fills with names from both villages."
   ],
   "ko": [
    "다음 물 부족을 가족은 버텨 냅니다. 솔이는 누가 물을 못 마셨을지 생각합니다.",
    "손이 굳은 뒤에도 수리대는 계속 열립니다.",
    "솔이의 대여 장부가 두 마을 사람들의 이름으로 가득 찹니다."
   ]
  },
  "legacy": {
   "en": [
    "Every new student starts with a flashlight and a bucket.",
    "The child remembers the long way home by the sea.",
    "Two flashes still mean “I'm here” in the harbor."
   ],
   "ko": [
    "새 학생은 모두 손전등과 양동이로 시작합니다.",
    "아이는 바닷가를 돌아 집에 가던 길을 기억합니다.",
    "항구에서는 여전히 불빛 두 번이 ‘나 여기 있어’라는 뜻입니다."
   ]
  }
 },
 {
  "rows": {
   "0": {
    "tags": [
     "build",
     "help",
     "study"
    ],
    "en": [
     "Your mother numbers the bunks at Survey Base Nine. “One day these will be homes.” She lets you mark the first door.",
     "Wire a little lamp",
     "Paint the names of the crew",
     "Draw a map of the tunnels"
    ],
    "ko": [
     "9호 탐사 기지에서 엄마가 침대에 번호를 매깁니다. “언젠가는 여기가 집이 될 거야.” 첫 문은 당신 몫입니다.",
     "작은 등을 단다",
     "대원들 이름을 적는다",
     "터널 지도를 그린다"
    ]
   },
   "2": {
    "tags": [
     "study",
     "help",
     "work"
    ],
    "en": [
     "Earth approves the first town. There are three training seats left. Jun has already signed up to fly cargo.",
     "Study power storage",
     "Train as a shelter steward",
     "Earn a wage driving rovers"
    ],
    "ko": [
     "지구에서 첫 마을을 승인했습니다. 훈련 자리는 세 개 남았습니다. 준은 화물 조종을 택했습니다.",
     "전력 저장을 공부한다",
     "대피소 운영을 배운다",
     "탐사차를 몰며 돈을 번다"
    ]
   },
   "4": {
    "tags": [
     "save",
     "share",
     "build"
    ],
    "en": [
     "The first families send drawings of their future rooms. Your mother wants to turn the last storeroom into a nursery.",
     "Keep emergency blankets there",
     "Furnish the nursery",
     "Fit bunks that fold into the wall"
    ],
    "ko": [
     "첫 가족들이 미래의 방 그림을 보내옵니다. 엄마는 마지막 창고를 아기방으로 만들고 싶어 합니다.",
     "비상 담요를 비축한다",
     "아기방을 꾸민다",
     "벽에 접히는 침대를 단다"
    ]
   },
   "5": {
    "tags": [
     "build",
     "help",
     "risk"
    ],
    "en": [
     "14:00. Jun lands with 48 settlers. Dust blacks out the solar field. The board says SIX HOURS. Then four. You have one mobile battery.",
     "Feed the shelter heaters",
     "Light the tunnel to the lander",
     "Power the rover for a rescue run"
    ],
    "ko": [
     "14시. 준과 정착민 48명이 착륙합니다. 폭풍으로 태양광 발전이 멈춥니다. 남은 전력 여섯 시간이 네 시간으로 바뀝니다. 이동식 전지는 하나입니다.",
     "대피소 난방을 켠다",
     "착륙선까지 터널을 밝힌다",
     "구조용 탐사차를 가동한다"
    ]
   },
   "7": {
    "tags": [
     "study",
     "help",
     "save"
    ],
    "en": [
     "16:00. Jun checks in. Everyone is accounted for. The power log shows a hidden drain. Your mother admits she kept the seed vault cold.",
     "Trace the vault circuit",
     "Tell the settlers together",
     "Cut cooling and save the charge"
    ],
    "ko": [
     "16시. 준이 연락해 모두의 안전을 확인합니다. 전력 기록에 숨은 소모가 보입니다. 엄마는 종자고 냉각을 유지했다고 털어놓습니다.",
     "종자고 회로를 추적한다",
     "함께 정착민에게 알린다",
     "냉각을 끄고 전력을 아낀다"
    ]
   },
   "8": {
    "tags": [
     "build",
     "risk",
     "help"
    ],
    "en": [
     "17:00. One hour left. The sky is still brown. The engineer puts three sketches on the floor. Each costs something the new town needs.",
     "Strip the lander for its power unit",
     "Send robots to clear the solar field",
     "Gather everyone in a single heated hall"
    ],
    "ko": [
     "17시. 남은 시간 한 시간. 하늘은 여전히 갈색입니다. 기술자가 바닥에 펼친 세 가지 계획에는 저마다 대가가 따릅니다.",
     "착륙선의 전원 장치를 떼어 낸다",
     "발전소에 청소 로봇을 보낸다",
     "난방되는 강당 한 곳에 모인다"
    ]
   },
   "10": {
    "tags": [
     "build",
     "teach",
     "share"
    ],
    "en": [
     "Twenty-one years later the town votes on a second landing. Jun hands you the old four-hour log. This time you write the conditions.",
     "Require a backup grid before landing",
     "Give every crew the power to delay arrival",
     "Pair each arriving family with a host"
    ],
    "ko": [
     "21년 뒤 두 번째 정착 계획을 표결합니다. 준이 네 시간짜리 기록을 건넵니다. 이번에는 당신이 조건을 씁니다.",
     "예비 전력망을 먼저 짓는다",
     "모든 승무원에게 착륙 연기 권한을 준다",
     "새 가족마다 맞이할 가정을 연결한다"
    ]
   },
   "11": {
    "tags": [
     "teach",
     "rest",
     "help"
    ],
    "en": [
     "The first door of Base Nine is going to a museum. Jun asks you to leave something on the back where only the installers will see it.",
     "Sketch the blackout sequence",
     "Write the end of Jun's favorite joke",
     "List all 48 names"
    ],
    "ko": [
     "9호 기지 첫 문이 박물관으로 갑니다. 준이 설치 기사만 볼 수 있게 뒷면에 무언가 남기자고 합니다.",
     "정전 당시 상황을 그린다",
     "준이 좋아하는 농담의 결말을 쓴다",
     "48명 이름을 모두 적는다"
    ]
   },
   "1a": {
    "tags": [
     "build",
     "study",
     "teach"
    ],
    "en": [
     "Your lamp flickers every time the heater starts. Your brother Jun thinks the base has a heartbeat.",
     "Make a separate switch",
     "Chart the flicker",
     "Show Jun the circuit"
    ],
    "ko": [
     "난방기가 켜질 때마다 등이 깜박입니다. 동생 준은 기지에도 심장이 있다고 믿습니다.",
     "별도 스위치를 만든다",
     "깜박임을 기록한다",
     "준에게 회로를 설명한다"
    ]
   },
   "1b": {
    "tags": [
     "help",
     "teach",
     "rest"
    ],
    "en": [
     "A pilot returning to Earth asks you to erase her name. Jun has never seen anyone leave.",
     "Paint her a farewell sign",
     "Record her story with Jun",
     "Watch the departure together"
    ],
    "ko": [
     "지구로 떠나는 조종사가 이름을 지워 달라고 합니다. 준은 이별이 처음입니다.",
     "작별 인사를 그린다",
     "준과 함께 이야기를 녹음한다",
     "같이 배웅한다"
    ]
   },
   "1c": {
    "tags": [
     "study",
     "risk",
     "help"
    ],
    "en": [
     "Jun spots a gap in your map. A cargo tunnel lies behind the old greenhouse.",
     "Look up its original plans",
     "Join an inspection",
     "Mark the entrance with Jun"
    ],
    "ko": [
     "준이 지도에서 빈 곳을 찾았습니다. 옛 온실 뒤에 화물 터널이 있습니다.",
     "설계도를 찾는다",
     "점검에 동행한다",
     "준과 입구를 표시한다"
    ]
   },
   "3a": {
    "tags": [
     "study",
     "build",
     "save"
    ],
    "en": [
     "The battery tests end at four hours. Your supervisor promised six. A funding review is tomorrow.",
     "Repeat the test overnight",
     "Build a load meter",
     "Keep two cells in reserve"
    ],
    "ko": [
     "전지 실험은 네 시간 만에 끝났습니다. 책임자가 약속한 건 여섯 시간입니다. 내일 예산 심사가 열립니다.",
     "밤새 재시험한다",
     "부하 측정기를 만든다",
     "전지 두 개를 비축한다"
    ]
   },
   "3b": {
    "tags": [
     "help",
     "teach",
     "build"
    ],
    "en": [
     "Your mock evacuation leaves six people standing. The blueprint counted children as half a seat.",
     "Petition for more beds",
     "Drill a second shift",
     "Convert the galley into bunks"
    ],
    "ko": [
     "모의 대피에서 여섯 명이 서 있습니다. 설계도에서 아이는 반 명으로 계산했습니다.",
     "침대 증설을 요구한다",
     "교대 훈련을 한다",
     "조리실을 침실로 바꾼다"
    ]
   },
   "3c": {
    "tags": [
     "work",
     "risk",
     "build"
    ],
    "en": [
     "Your rover takes twice as long on the ridge as the official schedule allows. Jun asks where he should land.",
     "Prepare a nearer cargo pad",
     "Scout the crater floor",
     "Install route markers"
    ],
    "ko": [
     "능선을 넘는 데 계획보다 두 배 걸립니다. 준이 어디에 착륙할지 묻습니다.",
     "가까운 화물장을 정비한다",
     "분화구 바닥을 조사한다",
     "경로 표지를 설치한다"
    ]
   },
   "6a": {
    "tags": [
     "help",
     "build",
     "risk"
    ],
    "en": [
     "15:00. The shelter is warm. In the dark tunnel the last family misses a turn. A child taps on a service hatch.",
     "Guide them by knocking back",
     "Run a string of marker lamps",
     "Go after them with Jun"
    ],
    "ko": [
     "15시. 대피소는 따뜻하지만 마지막 가족이 어두운 터널에서 길을 잃었습니다. 아이가 점검구를 두드립니다.",
     "두드리는 소리로 안내한다",
     "유도등을 연결한다",
     "준과 직접 찾으러 간다"
    ]
   },
   "6b": {
    "tags": [
     "share",
     "build",
     "work"
    ],
    "en": [
     "15:00. All 48 reach the shelter by your lights. Frost spreads across the bunks. The warmest room holds twelve.",
     "Give the room to young families",
     "Hang thermal partitions",
     "Move freight to free the heated bay"
    ],
    "ko": [
     "15시. 유도등 덕에 48명이 모두 도착했지만 침대에 서리가 낍니다. 따뜻한 방은 열두 명이 정원입니다.",
     "어린 자녀가 있는 가족에게 양보한다",
     "단열 칸막이를 단다",
     "난방 창고의 짐을 옮긴다"
    ]
   },
   "6c": {
    "tags": [
     "risk",
     "help",
     "build"
    ],
    "en": [
     "15:00. Your rover pulls the last passengers in. Jun stays behind with the cargo. His radio goes quiet halfway through a joke.",
     "Make a second run",
     "Ask the pilots to relay his voice",
     "Aim the base antenna at the pad"
    ],
    "ko": [
     "15시. 탐사차로 마지막 승객을 데려옵니다. 화물 곁에 남은 준이 농담을 하다가 무전이 끊깁니다.",
     "다시 출발한다",
     "조종사들에게 중계를 부탁한다",
     "기지 안테나를 착륙장으로 돌린다"
    ]
   },
   "9a": {
    "tags": [
     "work",
     "teach",
     "share"
    ],
    "en": [
     "Midnight. The lights hold. With the lander dismantled, Jun has lost his ride back to orbit. He asks what he is good for down here.",
     "Hire him to run freight",
     "Ask him to train local pilots",
     "Give him your room for the winter"
    ],
    "ko": [
     "자정. 불은 켜졌지만 착륙선을 해체해 준은 궤도로 돌아갈 수 없습니다. 이곳에서 뭘 하면 좋겠냐고 묻습니다.",
     "화물 운송을 맡긴다",
     "현지 조종사 교육을 부탁한다",
     "겨울 동안 방을 내준다"
    ]
   },
   "9b": {
    "tags": [
     "build",
     "save",
     "help"
    ],
    "en": [
     "Midnight. A break in the storm gives the clean panels a trickle of power. Two robots are buried. A mechanic wants them back tonight.",
     "Build a remote locator",
     "Wait for daylight",
     "Organize a recovery watch"
    ],
    "ko": [
     "자정. 폭풍이 잠시 잦아들어 닦은 패널에서 전기가 들어옵니다. 로봇 두 대가 묻혀 정비사가 애를 태웁니다.",
     "원격 탐지기를 만든다",
     "날이 밝기를 기다린다",
     "수색 당번을 짠다"
    ]
   },
   "9c": {
    "tags": [
     "help",
     "rest",
     "teach"
    ],
    "en": [
     "Midnight. Sharing one hall buys you the night. Nobody can sleep. A stranger starts reading the passenger list aloud.",
     "Find every person a neighbor",
     "Take turns resting with Jun",
     "Turn the roll call into a drill"
    ],
    "ko": [
     "자정. 강당에서 밤을 버틸 수 있지만 아무도 잠들지 못합니다. 누군가 명단을 읽기 시작합니다.",
     "모두에게 짝을 찾아 준다",
     "준과 번갈아 쉰다",
     "호명을 대피 훈련으로 바꾼다"
    ]
   }
  },
  "path": {"en":["The lander's power unit still lights the town. Jun never flew again.","The panels kept the town alive. The buried robots became landmarks.","The hall kept all 48 alive. Each year they gather there on the coldest night."],"ko":["착륙선 전원이 아직도 마을을 밝힙니다. 준은 다시 비행하지 않았습니다.","패널 덕에 마을은 살아남았습니다. 묻힌 로봇은 이정표가 됐습니다.","강당에서 48명 모두 살아남았습니다. 해마다 가장 추운 밤이면 그곳에 모입니다."]},
  "title": {
   "en": [
    "Six hours of light",
    "You grow up on a Mars survey base. The first permanent settlers are due just as a dust storm swallows the sun."
   ],
   "ko": [
    "여섯 시간의 빛",
    "화성 탐사 기지에서 자란 당신. 첫 정착민이 도착할 무렵 모래 폭풍이 태양을 삼킵니다."
   ]
  },
  "events": {
   "en": [
    "A clogged air filter steals a night's rest and a spare.",
    "The relief crew brings fresh batteries and soup."
   ],
   "ko": [
    "공기 필터가 막혀 밤잠과 예비품을 잃었습니다.",
    "교대조가 새 전지와 수프를 가져왔습니다."
   ]
  },
  "outcome": {
   "en": [
    "The next landing waits two winters. When the grid fails again, the nursery stays warm.",
    "A trainee delays the next landing by a day. The storm passes over an empty pad.",
    "Every newcomer finds a light in a window and someone waiting beneath it."
   ],
   "ko": [
    "다음 착륙은 두 겨울 늦어집니다. 다시 정전이 와도 아기방은 따뜻합니다.",
    "훈련생이 다음 착륙을 하루 미룹니다. 폭풍이 빈 착륙장을 지나갑니다.",
    "새로 온 사람마다 창가의 불빛과 그 아래 기다리는 사람을 만납니다."
   ]
  },
  "legacy": {
   "en": [
    "Apprentices still turn the door around to study your drawing.",
    "Jun's joke becomes the town's traditional radio check.",
    "The installers mount the door on hinges so both sides can be read."
   ],
   "ko": [
    "견습생들은 아직도 문을 돌려 그림을 공부합니다.",
    "준의 농담은 마을의 무전 점검 인사가 됩니다.",
    "기사들은 양쪽을 다 읽을 수 있게 문에 경첩을 답니다."
   ]
  },
  "ages": [
   8,
   12,
   16,
   21,
   24,
   25,
   25,
   25,
   25,
   25,
   46,
   70,
   82
  ]
 },
 {
  "rows": {
   "0": {
    "tags": [
     "study",
     "help",
     "build"
    ],
    "en": [
     "At the annual assembly your grandmother votes with a brass key. Your friend Ari asks when the two of you will get one. Nobody answers.",
     "Read the charter in the archive",
     "Ask the elders over dinner",
     "Make two keys out of clay"
    ],
    "ko": [
     "연례 총회에서 할머니는 황동 열쇠로 투표합니다. 친구 아리가 우리는 언제 받느냐고 묻지만 답이 없습니다.",
     "기록실에서 헌장을 읽는다",
     "저녁에 어른들에게 묻는다",
     "흙으로 열쇠 두 개를 만든다"
    ]
   },
   "2": {
    "tags": [
     "work",
     "study",
     "help"
    ],
    "en": [
     "Ari wants to leave school to care for a sick parent. Only registered voters can claim care hours. You have a year before your first job.",
     "Work evenings for the family",
     "Train as a charter clerk",
     "Organize a care exchange"
    ],
    "ko": [
     "아리가 아픈 부모를 돌보려고 학교를 그만두려 합니다. 유권자만 돌봄 시간을 신청할 수 있습니다. 취업까지 일 년 남았습니다.",
     "저녁에 일해 가족을 돕는다",
     "헌장 서기 훈련을 받는다",
     "돌봄 품앗이를 조직한다"
    ]
   },
   "4": {
    "tags": [
     "study",
     "teach",
     "help"
    ],
    "en": [
     "A reply arrives from Earth addressed to your grandmother as a girl. It grants permission to build a school. You finished school years ago.",
     "Archive the delay as evidence",
     "Read the letter on air",
     "Deliver it privately"
    ],
    "ko": [
     "지구에서 소녀 시절 할머니 앞으로 학교 건축 허가서가 도착합니다. 당신도 이미 졸업한 지 오래입니다.",
     "지연의 증거로 보관한다",
     "방송에서 낭독한다",
     "조용히 전달한다"
    ]
   },
   "5": {
    "tags": [
     "teach",
     "help",
     "risk"
    ],
    "en": [
     "The last voyage captain retires. For the first time the hall will hear a proposal from someone born here. Ari saves you a seat.",
     "Propose one vote per adult",
     "Propose rotating neighborhood councils",
     "Demand a citizens’ jury drawn by lot"
    ],
    "ko": [
     "마지막 항해 선장이 은퇴합니다. 처음으로 현지 출생자의 제안을 받습니다. 아리가 자리를 맡아 둡니다.",
     "성인 한 명당 한 표를 제안한다",
     "순환식 동네 평의회를 제안한다",
     "추첨 시민단을 요구한다"
    ]
   },
   "7": {
    "tags": [
     "help",
     "study",
     "save"
    ],
    "en": [
     "Ari, now a parent, wants an immediate vote on care hours. The elders offer a compromise that excludes the youngest workers.",
     "Stand with Ari",
     "Draft an age-neutral amendment",
     "Accept partial funding today"
    ],
    "ko": [
     "부모가 된 아리가 돌봄 시간 표결을 요구합니다. 원로들은 가장 어린 노동자를 제외한 타협안을 냅니다.",
     "아리와 함께한다",
     "나이 제한 없는 수정안을 쓴다",
     "오늘 일부 지원을 받는다"
    ]
   },
   "8": {
    "tags": [
     "help",
     "study",
     "build"
    ],
    "en": [
     "The vote to replace Earth's charter ends in a tie. Grandmother left you her key. Under the old rules it still works.",
     "Return the key and negotiate",
     "Challenge inherited votes in court",
     "Build a voluntary assembly outside the hall"
    ],
    "ko": [
     "지구 헌장 교체 표결이 동수입니다. 할머니가 남긴 열쇠는 옛 규칙에 따라 아직 유효합니다.",
     "열쇠를 돌려주고 협상한다",
     "세습 투표권에 소송을 낸다",
     "회관 밖에 자율 총회를 만든다"
    ]
   },
   "10": {
    "tags": [
     "teach",
     "help",
     "study"
    ],
    "en": [
     "The new charter finally recognizes local births. Ari's child asks who can change it when your generation grows old.",
     "Require a vote every decade",
     "Let any neighborhood call a review",
     "Give the next generation a drafting year"
    ],
    "ko": [
     "새 헌장이 드디어 현지 출생자를 인정합니다. 아리의 아이가 당신 세대가 늙으면 누가 헌장을 고칠 수 있느냐고 묻습니다.",
     "10년마다 표결한다",
     "어느 동네든 재검토를 요청하게 한다",
     "다음 세대에 일 년간 초안 작성을 맡긴다"
    ]
   },
   "11": {
    "tags": [
     "rest",
     "teach",
     "share"
    ],
    "en": [
     "Ari brings two cups to the empty hall. A child at the door wants to know where to sit. Every chair still bears a voyager's name.",
     "Sit on the floor together",
     "Tell the story of the first keys",
     "Give the child your chair"
    ],
    "ko": [
     "아리가 빈 회관에 컵 두 개를 들고 옵니다. 문 앞의 아이가 어디 앉느냐고 묻습니다. 모든 의자에는 아직 항해자 이름이 있습니다.",
     "함께 바닥에 앉는다",
     "첫 열쇠 이야기를 들려준다",
     "아이에게 의자를 내준다"
    ]
   },
   "1a": {
    "tags": [
     "study",
     "teach",
     "help"
    ],
    "en": [
     "In a margin someone wrote “until the first children come of age.” The line never made it into the printed book.",
     "Find the handwriting in old letters",
     "Read it to your class",
     "Ask Grandmother who crossed it out"
    ],
    "ko": [
     "여백에 ‘첫 아이들이 성인이 될 때까지’라고 적혀 있습니다. 인쇄본에는 빠진 문장입니다.",
     "옛 편지에서 필체를 찾는다",
     "반 친구들에게 읽어 준다",
     "할머니에게 누가 지웠는지 묻는다"
    ]
   },
   "1b": {
    "tags": [
     "help",
     "study",
     "teach"
    ],
    "en": [
     "An elder remembers a vote on the ship when everyone was afraid. He has never told his children how he voted.",
     "Listen without taking notes",
     "Ask to see the minutes",
     "Invite him to speak at school"
    ],
    "ko": [
     "한 어른이 우주선에서 모두가 겁에 질린 채 했던 투표를 기억합니다. 자녀에게도 자신의 표를 밝힌 적이 없습니다.",
     "기록하지 않고 듣는다",
     "회의록을 요청한다",
     "학교에 초대한다"
    ]
   },
   "1c": {
    "tags": [
     "build",
     "teach",
     "share"
    ],
    "en": [
     "Half the school now carries clay keys. A teacher confiscates Ari's and offers to return it if you explain the game.",
     "Make a ballot box",
     "Hold a classroom vote",
     "Give Ari your key"
    ],
    "ko": [
     "학교 절반이 흙 열쇠를 갖고 있습니다. 선생님은 아리의 열쇠를 압수하고 놀이를 설명하면 돌려주겠다고 합니다.",
     "투표함을 만든다",
     "학급 투표를 연다",
     "내 열쇠를 아리에게 준다"
    ]
   },
   "3a": {
    "tags": [
     "save",
     "share",
     "teach"
    ],
    "en": [
     "You have saved enough to buy one year of care. Another family knocks on your door carrying the same form.",
     "Keep the fund for Ari",
     "Split the money",
     "Teach both families to appeal"
    ],
    "ko": [
     "일 년치 돌봄 비용을 모았습니다. 다른 가족이 같은 서류를 들고 찾아옵니다.",
     "아리 몫으로 남긴다",
     "돈을 나눈다",
     "두 가족에게 이의 신청법을 가르친다"
    ]
   },
   "3b": {
    "tags": [
     "study",
     "help",
     "work"
    ],
    "en": [
     "As a clerk you find a blank line for local births. Your supervisor calls it a printing error.",
     "Research the first draft",
     "Enter Ari's petition there",
     "Apply for a permanent desk"
    ],
    "ko": [
     "서기로 일하다 현지 출생자를 위한 빈칸을 발견합니다. 상사는 인쇄 실수라고 합니다.",
     "초안을 조사한다",
     "아리의 청원을 적는다",
     "정규직에 지원한다"
    ]
   },
   "3c": {
    "tags": [
     "help",
     "build",
     "rest"
    ],
    "en": [
     "Your exchange now schedules more care than the council. Ari worries that you have forgotten your own family.",
     "Recruit elders",
     "Build a shift calendar",
     "Hand over your shifts for a month"
    ],
    "ko": [
     "품앗이의 돌봄 시간이 의회 지원을 넘어섰습니다. 아리는 당신이 가족을 소홀히 할까 걱정합니다.",
     "어른들을 모집한다",
     "교대 일정을 짠다",
     "한 달간 일을 넘긴다"
    ]
   },
   "6a": {
    "tags": [
     "study",
     "help",
     "build"
    ],
    "en": [
     "Your first voter roll omits night workers who sleep through registration. A close vote is tomorrow.",
     "Postpone for an audit",
     "Open the hall overnight",
     "Take a ballot box to the workshops"
    ],
    "ko": [
     "첫 명부에 등록 시간에 잠든 야간 노동자가 빠졌습니다. 접전이 예상되는 투표가 내일입니다.",
     "감사를 위해 미룬다",
     "밤새 회관을 연다",
     "작업장에 투표함을 가져간다"
    ]
   },
   "6b": {
    "tags": [
     "help",
     "teach",
     "work"
    ],
    "en": [
     "Two neighborhoods claim the same kitchen. Under your council plan its cooks must choose which neighbors they represent.",
     "Create a joint seat",
     "Train cooks as mediators",
     "Fund a second kitchen shift"
    ],
    "ko": [
     "두 동네가 같은 주방을 자기 구역이라고 합니다. 평의회 안에 따르면 요리사들은 대표할 동네를 골라야 합니다.",
     "공동 의석을 만든다",
     "요리사에게 중재법을 가르친다",
     "주방 교대조 운영비를 마련한다"
    ]
   },
   "6c": {
    "tags": [
     "study",
     "share",
     "teach"
    ],
    "en": [
     "The first name drawn is Grandmother's. She cannot hear well in the hall. Three others ask to be excused.",
     "Review the draw rules",
     "Pay for live captions",
     "Teach jurors to take written testimony"
    ],
    "ko": [
     "첫 추첨에 할머니가 뽑혔습니다. 회관에서는 말소리가 잘 안 들립니다. 다른 세 명도 면제를 요청합니다.",
     "추첨 규정을 검토한다",
     "실시간 자막 비용을 낸다",
     "서면 증언을 받는 법을 가르친다"
    ]
   },
   "9a": {
    "tags": [
     "help",
     "teach",
     "save"
    ],
    "en": [
     "Without your key the elders must bargain. They ask for a permanent veto over changes to the charter.",
     "Offer a temporary veto",
     "Require a public explanation",
     "Trade a veto for guaranteed care"
    ],
    "ko": [
     "열쇠를 반납하자 원로들이 협상에 나와 헌장 변경에 영구 거부권을 요구합니다.",
     "한시적 거부권을 제안한다",
     "공개 설명을 요구한다",
     "돌봄 보장과 거부권을 맞바꾼다"
    ]
   },
   "9b": {
    "tags": [
     "study",
     "share",
     "teach"
    ],
    "en": [
     "The court freezes every inherited key. Ari's family loses its care allowance while the case is heard.",
     "File an emergency appeal",
     "Cover their care hours",
     "Publish a guide for affected families"
    ],
    "ko": [
     "법원이 세습 열쇠를 모두 정지합니다. 심리 중 아리 가족의 돌봄 지원도 끊깁니다.",
     "긴급 이의를 신청한다",
     "돌봄을 대신한다",
     "피해 가족을 위한 안내서를 낸다"
    ]
   },
   "9c": {
    "tags": [
     "work",
     "help",
     "build"
    ],
    "en": [
     "Your assembly fills the market square. The hall still controls the food budget. Tomorrow both groups expect to pay the cooks.",
     "Raise an independent fund",
     "Invite the hall to share a meal",
     "Create one transparent ledger"
    ],
    "ko": [
     "광장은 총회 인파로 가득하지만 식비는 회관이 쥐고 있습니다. 내일 양쪽이 모두 요리사에게 임금을 주려 합니다.",
     "독립 기금을 마련한다",
     "회관 사람들을 식사에 초대한다",
     "공동 공개 장부를 만든다"
    ]
   }
  },
  "path": {"en":["The returned key hangs above the negotiating table.","The court's ruling ends the inheritance of votes.","The market assembly wins a seat beside the old council."],"ko":["반납한 열쇠가 협상 탁자 위에 걸립니다.","법원 판결로 투표권 세습이 끝납니다.","시장 총회는 옛 의회 곁에 자리를 얻습니다."]},
  "title": {
   "en": [
    "The unwritten charter",
    "You were born under a red sun. The charter from Earth gives a vote only to those who made the voyage."
   ],
   "ko": [
    "쓰이지 않은 헌장",
    "붉은 태양 아래 태어난 당신. 지구에서 가져온 헌장은 항해를 마친 사람에게만 투표권을 줍니다."
   ]
  },
  "events": {
   "en": [
    "A long ration queue costs you sleep and a shift.",
    "A neighbor covers your shift and shares supper."
   ],
   "ko": [
    "배급 줄에서 밤을 새워 일을 하루 놓쳤습니다.",
    "이웃이 근무를 대신하고 저녁을 나눕니다."
   ]
  },
  "outcome": {
   "en": [
    "The first review overturns one of your favorite rules. You cast your vote and accept the count.",
    "A tiny district wins the first hearing on night care.",
    "The youngest writers replace “permission” with “right” in the care clause."
   ],
   "ko": [
    "첫 재검토에서 당신이 아끼던 규칙이 폐지됩니다. 당신은 한 표를 던지고 결과를 받아들입니다.",
    "작은 구역이 첫 야간 돌봄 공청회를 열어 냅니다.",
    "가장 어린 집필자들이 돌봄 조항의 ‘허가’를 ‘권리’로 바꿉니다."
   ]
  },
  "legacy": {
   "en": [
    "The front row becomes a circle of cushions.",
    "Children make clay keys for the annual assembly.",
    "The next meeting begins by taking the names off the chairs."
   ],
   "ko": [
    "앞줄은 둥글게 놓인 방석으로 바뀝니다.",
    "아이들은 연례 총회 때마다 흙 열쇠를 만듭니다.",
    "다음 회의는 의자에서 이름표를 떼며 시작합니다."
   ]
  }
 }
]
if(typeof module!=='undefined')module.exports=storyData

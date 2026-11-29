/* 캐릭터 추가 방법: 아래 배열에 항목을 복사해 추가하세요.
   image에는 직접 사용할 수 있는 이미지 주소(https://...)를 넣으면 카드에 표시됩니다.
   wiki에는 해당 나무위키 문서의 정확한 주소를 넣는 것을 권장합니다. */
const CHARACTERS = [
  {
    "work": "원신",
    "name": "페이몬",
    "type": "게임",
    "wiki": "https://namu.wiki/w/페이몬",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZC44bpVompxuSKBFPyCHXduASCNZVQa8qxQeTng3l_1kUXLo2FRSUl7SfkeelhS8KGUzqD8uKQKg_orrFuBK7oHh5kNJMjcCelgk4nwRKGOhKJ4UW21kWBUeM8uKWGB2QlaorA1vpiCVy5oHAuF8oQ4.webp"
  },
  {
    "work": "원신",
    "name": "아나스타샤",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아나스타샤(원신)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZIZICC-9c7VaospL7HuopRZep1N95a4H4-EvYcp7VtlkKU2YibVCxH5BQh0y23IL4EyavT5B-RXMbOX75VcJvDit77xOBqFGkyJ_bybpDtN4HGTlXQsnTBTd3EOT6MKuugmuSswNk7cR2KV7cTIw3wY.webp"
  },
  {
    "work": "원신",
    "name": "스커크",
    "type": "게임",
    "wiki": "https://namu.wiki/w/스커크",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZMSorfUG3JzNNfImciVobqyGC9PfL2ICnj_V0PT2RZyW-X-F3dSxJA_sgJxPL-sPP7graPlwRSxLEkRtTHisNsKtQPihy411XYRiCrNLXrEi6bL7_3GmFVIIupuRjavI_FJNfuMBG2wI6uvFZD2Jdos.webp"
  },
  {
    "work": "원신",
    "name": "자백",
    "type": "게임",
    "wiki": "https://namu.wiki/w/자백(원신)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZOI1CJlMunhAqJUu9dGp9vMSO6VCDmAG5DhR6TX9tqXk3qs59JqXc1k8Ii59sDaK8SL7FFvH8VB_6tagGNNuAPHx5vb5a19YBQvjt5U7kFmMRFmLb4HsbPWE3ThjQoPIqUimnIR7taZRhannU-sfy2A.webp"
  },
  {
    "work": "원신",
    "name": "로엔",
    "type": "게임",
    "wiki": "https://namu.wiki/w/로엔(원신)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZLp635KbxadxZ6xc1JSseEBj-nGXbt_RBJy9X5BQl1EVPXnaQMOCZKqh2DbPsi9e7NpMqiAAELH9-9319OnO_fvB6R6xoeYk1xCGPFLYcLXsu0MAvQd7tfQHrRIPqywP0WfnZ-5LtkIFMiytcht1qHQ.webp"
  },
  {
    "work": "원신",
    "name": "산드로네",
    "type": "게임",
    "wiki": "https://namu.wiki/w/산드로",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZE2NKdN7HVlN6Vx2y62EEEv-abl1yFEiIqpnEVGrtMxytijCWe6p5I91Jr2Gh9G7xU59apiX0r7Rd7TaRoSU6aNtIYumNP3ji_J1xFsmYL9jkexXlsXMCVvHEAK4ojy7OT8RM5fk2uN6XrNl6PYY6ds.webp"
  },
  {
    "work": "원신",
    "name": "시틀라리",
    "type": "게임",
    "wiki": "https://namu.wiki/w/시틀라리",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZN06SLIByqgOij_W4lkJp-3t8J_IjJEvA6yyt0TAnIseLRJeblTmAoABieOmHvxFBdIHYjL2sFvre3XGowgvElJF9sQKLZu608szVhlNCwbiLyYV_lXqZXQSwi98HM5S9u52f1HQlYIiQ8vTeVzYCqI.webp"
  },
  {
    "work": "원신",
    "name": "콜롬비나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/콜롬비나",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZAOQoxfOumX0ptUhs0KxgxVVmSZYamo6IPgiPS7DxUfdDErXm0yVQXmtkRVSyr8L3mP58yvjvqzMj70MX-ahRew-naC4ITIFq_XWNFfAcCOoefoy2w7J8bNH5Lvsf9IdPiBSNPErgEY9oodOQ79CiOo.webp"
  },
  {
    "work": "원신",
    "name": "마비카",
    "type": "게임",
    "wiki": "https://namu.wiki/w/마비카",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZNd6kh_Gz31YIuOgPQWCE8u_ROLenzNk8uIqyLItbZBerRoYO3bXcWVJ54GR5qNtEAVhM40fi8Fs7GnPH_fJ2mM7DImkiTEROOZFf9KeN6Q6apa8rfT20YLUOg29ipIOFGveawjDDQeLF827r-CNRZw.webp"
  },
  {
    "work": "원신",
    "name": "네페르",
    "type": "게임",
    "wiki": "https://namu.wiki/w/네페르(원신)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZBPApWUPbZs-nHoMSHWukJnHG0jCTL5l-D7vXJNK5LQrbemHCkuNco6v_T-TXJLErvf3x_O3n7mUHEcTdn0wJ6SdPPkstzGIyB6y0X2DO6JgfSJrxFDASg6gf91Or5jTQN4OgsgJYriA4bzXyXwCwIM.webp"
  },
  {
    "work": "원신",
    "name": "호두",
    "type": "게임",
    "wiki": "https://namu.wiki/w/호두(원신)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZLv4wyNreO0F038SuRVKWMyW7pF5LBSZZy9gZAJRI1JgT46zxdlAAne9dY0F41ffHYkyqesZikwwy4qTG8hg1z1A1zJyreJqQGQCwel4GbwfqFfdGqzAg8m4f21y8C8EOCxcxLMe0zJOdQat3rKQ3hg.webp"
  },
  {
    "work": "원신",
    "name": "다이루크",
    "type": "게임",
    "wiki": "https://namu.wiki/w/다이루크",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZH0ktRPzgW1LqgF9M4kh5kKdAqBS5zx2otbFdsqlAv1elB5GmCMtv-vMaP1yUwIA_niITWtFNKX14MnL94nWCLJDjuly1Mc8WgZrnxKQfF6aOMyziTlfga6oB8DeRbYjyI7SwciMe44riHqKfJJYAq0.webp"
  },
  {
    "work": "원신",
    "name": "보댜니차",
    "type": "게임",
    "wiki": "https://namu.wiki/w/보댜니차",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZAhqQAL2VXjo12MFtGVqnBkkwk2-KNfbflYyVtP__q1uH7njVOpgv9_Uc_ixKQmbtDFRTk6UmzTq9x0TrJbPqQj-43GMss78ga9P6gmoaHacn44KvGljMjwh6B5ugXUtL1hTTwHbomEIoFdwigWmU4s.webp"
  },
  {
    "work": "원신",
    "name": "여행자",
    "type": "게임",
    "wiki": "https://namu.wiki/w/여행자(원신)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZAy5yDL1th0XS_Y27FNuwfLFRTGr2iRcoCtKu20iEuk95nqxUv-2Xwv_0TYeSD50la7YQ7PDSpbBH9Rry_ye0Qt7SDh55qBFciSqVmaO2hYEZUcxaoAsY1mC-qqvb24JRJ9UXA4z8QcDmXqxyQn9mh0.webp"
  },
  {
    "work": "원신",
    "name": "벤티",
    "type": "게임",
    "wiki": "https://namu.wiki/w/벤티(원신)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZD0MkrYSazfDYOhe2VJ5gQ85wVnqiBCkcidJS4i0Uk46-HkYLfHUnmIZNTSciarwgQdsq7GctEL8yFzaUmi2IC6XP-kiKo9j1c2NKNd7CCR-TvHs7u9Fw_nwNIS_lhZlYOsT57moeFewcVTiimZtPDw.webp"
  },
  {
    "work": "원신",
    "name": "종려",
    "type": "게임",
    "wiki": "https://namu.wiki/w/종려",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZCrBdFJYocTwHWhN1HdX3AVcWNsonSbcDfqPuwYJHyKUyuYrFqklEMymYBc2GKIGwEvtEorJaSx8BnKDk7L1zRKew-9InZ6QgfC7p4GOz5ROmeyWvFaKmPz6VfMKWAZwaiHAiw4ybebmp4hwNmVJEvI.webp"
  },
  {
    "work": "원신",
    "name": "라이덴 쇼군",
    "type": "게임",
    "wiki": "https://namu.wiki/w/라이덴 쇼군",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZNmHA2HSdb1Vd7KJGEKcipKcvqQoAtWnX-Jvebe8JoFKwLSj8WiNI-BEgB1snYA8y7XJ_sAJRW8KI0-kNZl6MzJ7ESTFf_jA5LCvgfIf45mAYJiDaVT_X6zNXFwo5ipwC_2Lr5Yj43aKs1KiVJwbivw.webp"
  },
  {
    "work": "원신",
    "name": "나히다",
    "type": "게임",
    "wiki": "https://namu.wiki/w/나히다",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZFsldE0kx9mvLMFBSA2CENbEA-ZdDNiZV7GeCTVy7EycvaD77m66HCHMtBBFit_Q-uZEfneYyyE8i-6aHh9elbQWkf70cr9E9xlLFlTwFlxhasQjuAf3X3Sr0bL_f3wQKxLpO2V-OiQv0H4bXyX5-YA.webp"
  },
  {
    "work": "원신",
    "name": "푸리나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/푸리나",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZOx4NyQCDDSnNpQ1mwSl-Q1wGuiQXhpU42aH8ViOKUf-7lhCwuWkvuE97yqKbQe0H5ZJc4j1PDDr4LZrCWxF3LAqF_OHXVkh7LG04lDE5sjGdgiWpI_MHV9dp7pfYO9xWv0y7AebIuh-Ham9PC5Vank.webp"
  },
  {
    "work": "원신",
    "name": "느비예트",
    "type": "게임",
    "wiki": "https://namu.wiki/w/느비예트",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZCiKyhxJTq57L9NzGiD3-EMvISCtaRFpUVKGx6KZfBcPi9AiVH6FTpZqGiidVZYJxdJ98DGUFb2ENJosRGcqJYfd2PMta7clwR4fqq9toAZ9mUnYdQfx6bYiG-9VrcPTylibag0oDRlYCDIO_7Cv-H4.webp"
  },
  {
    "work": "원신",
    "name": "아를레키노",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아를레키노(원신)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZP3-tgTQIQ3hvMjU99E9wPrzR2S0fB820beGJ-oxkBD9ZROIAUr2x-u-2x3KJjV2s1i_D8ZHlH2DUOENVI2P7jRpmSj_qK4Ula1i_w-qJ0FaSLC5u0ilEXoMfYqjzYiDb00yVQq5vlBKTOAfsfn6HyE.webp"
  },
  {
    "work": "원신",
    "name": "방랑자",
    "type": "게임",
    "wiki": "https://namu.wiki/w/방랑자(원신)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZNT6TlFYvD-pzu4AgnHC2dsZIzzJJPvnebDDeFfs6SQF5oej8DMWzyfFaTvwd6-FG4TlaEnuX2YCBac1vTE-qCP_HWKVt4OiKC1DlPCk5XGYlUXCQ-W-RkCTJlM3lHNpRZs-6_AKzDizZMcbKEHOLtk.webp"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "개척자",
    "type": "게임",
    "wiki": "https://namu.wiki/w/개척자(붕괴: 스타레일)/물리·파멸",
    "image": "https://search.pstatic.net/sunny/?src=https%3A%2F%2F3.gall-img.com%2Ftdgall%2Ffiles%2Fattach%2Fimages%2F83261723%2F932%2F706%2F393%2F10da7606eb5c91c284deee77fa07c59e.jpg&type=sc960_832"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "단항",
    "type": "게임",
    "wiki": "https://namu.wiki/w/단항",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZNCUtB_kiUs1RsTcFebPnswkGqS4DMYzlUeOWxBA9oojGa9eIx8lHn5RyelwFshZ7DQDKhCyFW-7Lylae3ve8_gr4mSK0hqYPgBTNPn7j80DVWo3cuZrpLzUkVxH3gq82z4p3xwOL8sXRG6RyvZGJ6g.webp"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "카프카",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카프카(붕괴: 스타레일)",
    "image": "https://act-upload.hoyoverse.com/event-ugc-hoyowiki/2024/02/14/23901508/cae009a58e86f4e730ae7efcccbedc21_5182610489232656162.png"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "경류",
    "type": "게임",
    "wiki": "https://namu.wiki/w/경류",
    "image": "https://i.namu.wiki/i/oK8a8GPwrhTtcSBOonlim0lLN_Ur_DZz1R9k71eYlUUjKmGsPgJgnaT2vX8Akh0CyentjfxIt9aar63dMPACkQ.webp"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "비소",
    "type": "게임",
    "wiki": "https://namu.wiki/w/비소(붕괴: 스타레일)",
    "image": "https://i.namu.wiki/i/hjB0iRim_ISErIQX9_r-NVTzunx1xisBpYdk5dDpcCDTrTC37dXOi2UEJhqUJB8karJ4fjsGL_adE8oxcFTqxQ.webp"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "경원",
    "type": "게임",
    "wiki": "https://namu.wiki/w/경원(붕괴: 스타레일)",
    "image": "https://upload-static.hoyoverse.com/hoyolab-wiki/2023/04/04/23901508/126d5bc9a14a2d89a8bc6d96411f1ef3_8888042058370647445.jpg?x-oss-process=image%2Fformat%2Cwebp"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "어공",
    "type": "게임",
    "wiki": "https://namu.wiki/w/어공",
    "image": "https://i.namu.wiki/i/jFEP3cXL49FGS0tRmBSRaZc4h-iq4plsVjT1rQAlGhC5LCXJsfagX0O5xTKob55nWT4wbHBykXaPfDa_cdGUVw.webp"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "아케론",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아케론(붕괴: 스타레일)",
    "image": "https://i.namu.wiki/i/Ta8wEZGwNMaJIPRa2y-gGeKao9Vwsdd2azCOdpnIdilPDiY1t2mv6px7FdNWAj-AEJmogio_nwog3hWASp1Zkg.webp"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "반디",
    "type": "게임",
    "wiki": "https://namu.wiki/w/반디(붕괴: 스타레일)",
    "image": "https://i.namu.wiki/i/eqbghKjqHnCnnOw7fiBbdyEhK_GNSifajC2KEN8-A_rhKosU_D1gQEt1TO-Eu16l7S4lHjzYKltuvC0zOAwRjQ.webp"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "제이드",
    "type": "게임",
    "wiki": "https://namu.wiki/w/제이드(붕괴: 스타레일)",
    "image": "https://cdn.gameple.co.kr/news/photo/202407/210038_226863_2252.jpg"
  },
  {
    "work": "붕괴: 스타레일",
    "name": "더 헤르타",
    "type": "게임",
    "wiki": "https://namu.wiki/w/더 헤르타",
    "image": "https://i.namu.wiki/i/1F9h6-LjhVidZAe5fjReVb1rBiTIfCIemaKu0GyXGtXo0WvW3b61M7ah-_3MGErD-6yYupQH_fJVEFPYy6RP6g.webp"
  },
  {
    "work": "붕괴3rd",
    "name": "키아나 카스라나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/키아나%20카스라나",
    "image": ""
  },
  {
    "work": "붕괴3rd",
    "name": "라이덴 메이",
    "type": "게임",
    "wiki": "https://namu.wiki/w/라이덴%20메이",
    "image": ""
  },
  {
    "work": "붕괴3rd",
    "name": "브로냐 자이칙",
    "type": "게임",
    "wiki": "https://namu.wiki/w/브로냐%20자이칙",
    "image": ""
  },
  {
    "work": "붕괴3rd",
    "name": "엘리시아",
    "type": "게임",
    "wiki": "https://namu.wiki/w/엘리시아",
    "image": ""
  },
  {
    "work": "젠레스 존 제로",
    "name": "미야비",
    "type": "게임",
    "wiki": "https://namu.wiki/w/미야비",
    "image": ""
  },
  {
    "work": "젠레스 존 제로",
    "name": "엘렌 조",
    "type": "게임",
    "wiki": "https://namu.wiki/w/엘렌%20조",
    "image": ""
  },
  {
    "work": "젠레스 존 제로",
    "name": "니콜 데마라",
    "type": "게임",
    "wiki": "https://namu.wiki/w/니콜%20데마라",
    "image": ""
  },
  {
    "work": "젠레스 존 제로",
    "name": "주연",
    "type": "게임",
    "wiki": "https://namu.wiki/w/주연",
    "image": ""
  },
  {
    "work": "승리의 여신: 니케",
    "name": "라피",
    "type": "게임",
    "wiki": "https://namu.wiki/w/라피",
    "image": ""
  },
  {
    "work": "승리의 여신: 니케",
    "name": "아니스",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아니스",
    "image": ""
  },
  {
    "work": "승리의 여신: 니케",
    "name": "모더니아",
    "type": "게임",
    "wiki": "https://namu.wiki/w/모더니아",
    "image": ""
  },
  {
    "work": "승리의 여신: 니케",
    "name": "홍련",
    "type": "게임",
    "wiki": "https://namu.wiki/w/홍련",
    "image": ""
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "방랑자",
    "type": "게임",
    "wiki": "https://namu.wiki/w/방랑자",
    "image": ""
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "금희",
    "type": "게임",
    "wiki": "https://namu.wiki/w/금희",
    "image": ""
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "음림",
    "type": "게임",
    "wiki": "https://namu.wiki/w/음림",
    "image": ""
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "카멜리아",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카멜리아",
    "image": ""
  },
   {
    "work": "앙상블 스타즈!!",
    "name": "아마기 린네",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아마기%20린네",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "사쿠마 레이",
    "type": "게임",
    "wiki": "https://namu.wiki/w/사쿠마%20레이",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "스오우 츠카사",
    "type": "게임",
    "wiki": "https://namu.wiki/w/스오우%20츠카사",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "모리사와 치아키",
    "type": "게임",
    "wiki": "https://namu.wiki/w/모리사와%20치아키",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "니토 나즈나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/니토%20나즈나",
    "image": ""
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "키류 쿠로",
    "type": "게임",
    "wiki": "https://namu.wiki/w/키류%20쿠로",
    "image": ""
  },
  {
    "work": "프로젝트 세카이",
    "name": "하츠네 미쿠",
    "type": "게임",
    "wiki": "https://namu.wiki/w/하츠네%20미쿠",
    "image": ""
  },
  {
    "work": "프로젝트 세카이",
    "name": "아즈사와 코하네",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아즈사와%20코하네",
    "image": ""
  },
  {
    "work": "프로젝트 세카이",
    "name": "시노노메 에나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/시노노메%20에나",
    "image": ""
  },
  {
    "work": "프로젝트 세카이",
    "name": "카미시로 루이",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카미시로%20루이",
    "image": ""
  },
  {
    "work": "뱅드림!",
    "name": "토야마 카스미",
    "type": "게임",
    "wiki": "https://namu.wiki/w/토야마%20카스미",
    "image": ""
  },
  {
    "work": "뱅드림!",
    "name": "미나토 유키나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/미나토%20유키나",
    "image": ""
  },
  {
    "work": "뱅드림!",
    "name": "와카미야 이브",
    "type": "게임",
    "wiki": "https://namu.wiki/w/와카미야%20이브",
    "image": ""
  },
  {
    "work": "뱅드림!",
    "name": "치하야 아논",
    "type": "게임",
    "wiki": "https://namu.wiki/w/치하야%20아논",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "키즈나 아이",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/키즈나%20아이",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "미라이 아카리",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/미라이%20아카리",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "시라카미 후부키",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/시라카미%20후부키",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "호쇼 마린",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/호쇼%20마린",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "우사다 페코라",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/우사다%20페코라",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "가우르 구라",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/가우르%20구라",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "모리 칼리오페",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/모리%20칼리오페",
    "image": ""
  },
  {
    "work": "버츄얼 유튜버",
    "name": "아마미야 코코로",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/아마미야%20코코로",
    "image": ""
  }
];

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
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZA9ddWdu5nOc8ANNGCDOomiSRXXPpiyzHRIee-re4oGSnmsGSzjKzOmXkLBV0y7DbQlQ9Q0-f-p8W2lqrjIk6o2gZ3XViXmlyKAgEUG8VAecOcByPwjSRyFqgrIO_60F368B2lUSelyYKFJYMAKrmrM.webp"
  },
  {
    "work": "붕괴3rd",
    "name": "라이덴 메이",
    "type": "게임",
    "wiki": "https://namu.wiki/w/라이덴%20메이",
    "image": "https://i.namu.wiki/i/CopupHNUB_Hd7sCQICBt6c0QcLGqwIqnaERhxekgoZgLi8zCmrffeM4NLSs2gJbJcN3O0FPKl9Fs9Xfvj5QckA.webp"
  },
  {
    "work": "붕괴3rd",
    "name": "브로냐 자이칙",
    "type": "게임",
    "wiki": "https://namu.wiki/w/브로냐%20자이칙",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZM2aC6XZRBphIx13W2yT_YZQYsH-RR--tYON6HaH5_tshtqnc6GdglzejNgJCykFT-a9oTUyujP1FCsncZvy4QRxUNcqB-pbFNVCEnpWre712r83o9k27iFiOeKNTkOsPFuE-uUeqKV8O1dzkiUKGgk.webp"
  },
  {
    "work": "붕괴3rd",
    "name": "엘리시아",
    "type": "게임",
    "wiki": "https://namu.wiki/w/엘리시아(붕괴3rd)",
    "image": "https://i.namu.wiki/i/jCjBv3L3ayWKtUsZ0bWC3Fq-RSg7nwYaWsLP4tXhyq4mDgDmv3geVrM-V1Km3BRBbCz9NtDYI0LJ5ZlNw1TfPA.webp"
  },
  {
    "work": "젠레스 존 제로",
    "name": "호시미 미야비",
    "type": "게임",
    "wiki": "https://namu.wiki/w/호시미 미야비",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZPfbUBdB7V5KY17HmgxzskWBa_QvGreK4aef0DpAUgUZlTyNe_j4HUF28TMyHllM2kRJ50IXWV93ahljV7ZUAx0H9Gl__HYZB45Y81IgQ8mvACL4wHuQyJNL-RS75F3EP9_LZeVJpLUHyX5HJqTh2N4.webp"
  },
  {
    "work": "젠레스 존 제로",
    "name": "엘렌 조",
    "type": "게임",
    "wiki": "https://namu.wiki/w/엘렌%20조",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZJ51zEBnYSBEQV9MAzUb3kxDtCFbX16Aa89LY_XGuyy1RM6Pya1OYAK4jloQCIVTCig_sG147b7EILwAfgybUhzxtTRuOvx1bOxfBFPvP2-GynQYmPQ0gkFr25FvvNr2YjtjmCkO9tBJehYTsTkVdFg.webp"
  },
  {
    "work": "젠레스 존 제로",
    "name": "니콜 데마라",
    "type": "게임",
    "wiki": "https://namu.wiki/w/니콜%20데마라",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZOJvzxIRtDIxtYm8Y4hvW3loFmmxu7ri3DqHCMWr5Y6zpGoSwzDkEHBPoItKcvwXt2XT2ZzNpgDsnP7adYnoZu-sAIKojr1cIt3cKdA82qrjI4sXaxEbxUvdffSmArNwW3Tb1Vyb6S5z2OoY9rK-Ono.webp"
  },
  {
    "work": "젠레스 존 제로",
    "name": "주연",
    "type": "게임",
    "wiki": "https://namu.wiki/w/주연(젠레스 존 제로)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZBethC2KEw5ILq4OrG1Y83yDS2IB_tQkq_mijn8EtzXc0-PFoK1_yXmZTMqztLNFKeTzNbNeyiizGR7b25m_3rLjEx0FAHtla7P3F6ZgUeIe_NU6ZRZxqDEXsRlNEG0oILGGOoFXl0AIFvfGI-PN4QU.webp"
  },
  {
    "work": "승리의 여신: 니케",
    "name": "라피",
    "type": "게임",
    "wiki": "https://namu.wiki/w/라피(승리의 여신: 니케)",
    "image": "https://i.namu.wiki/i/vv5Gmb6eNU03l9JMK7Qt8Zg2aSb4KdLO_p6M8CKnfyLSinFAMmOwrNVEXvrdKVs5PuqeAwABe4hsb8YKEsbZqg.webp"
  },
  {
    "work": "승리의 여신: 니케",
    "name": "아니스",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아니스(승리의 여신: 니케)",
    "image": "https://cdn.gamemeca.com/trees/0001/774/430/gm693531_260423_nikke.webp"
  },
  {
    "work": "승리의 여신: 니케",
    "name": "모더니아",
    "type": "게임",
    "wiki": "https://namu.wiki/w/모더니아",
    "image": "https://i.namu.wiki/i/PxeJYXiKnrXAhay920S1xfc0gTyy58QwgQbMdCUlWy4L3APuxSsf9UAgo-zz-9wB8WwUrSWsfPggYvZQdRzzHw.webp"
  },
  {
    "work": "승리의 여신: 니케",
    "name": "신데렐라",
    "type": "게임",
    "wiki": "https://namu.wiki/w/신데렐라(승리의 여신: 니케)",
    "image": "https://i.namu.wiki/i/Yq1KSvPXxJKwQkGSe7jRPiMPGGbRnoEeSGz-evUzUGoCuz6-o_srm1lhme1LIu3Fn3EEoYXBBEtTjWgLMTQC-g.webp"
  },
  {
    "work": "승리의 여신: 니케",
    "name": "홍련",
    "type": "게임",
    "wiki": "https://namu.wiki/w/홍련(승리의 여신: 니케)",
    "image": "https://i.namu.wiki/i/9rABsqvy1BWPQeEsPQsQui5I7UIE3C0rXzXZ_tQYxNUGUwxe2b5CCCG95jx4jWM69lZb57sMCnPG5Ye2r-CVjA.webp"
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "방랑자",
    "type": "게임",
    "wiki": "https://namu.wiki/w/방랑자(명조: 워더링 웨이브)",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3mubeO85qJkWXvpqxZNqbxBLSMv9Wy-xRAmR6oSOi2wBjco20K9Hyu5dS&s=10"
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "금희",
    "type": "게임",
    "wiki": "https://namu.wiki/w/금희",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZMFKTLIMx115fhAes7sRMpqhwZpwfAcsMAkcPxugzTzo8YMtUAL89FeFt7fzgZ9xzTiQz6xlhxa4SoRrhZgalAdC6cgDYppfL_Uj4Auqm1SIQRdn0yo2EPsLiU3CUH7gtsfJfCcl3yswoDKgEFXXmhk.webp"
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "음림",
    "type": "게임",
    "wiki": "https://namu.wiki/w/음림",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZA4OsJ9UUdqXQFq6WWpLpXdRYj0lj8czdsOZd81rbTQnpdKMUSXXE2w-USsm83CvZeKpSnHqgYJtOaEgQuPyQwvO9CPfdc6puKH_LwpNDUOUXtxOV4s-w0WrhtADEiMfaEMTDcxGsr51nzmFlnvusmc.webp"
  },
  {
    "work": "명조: 워더링 웨이브",
    "name": "카멜리아",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카멜리아(명조: 워더링 웨이브)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZOx5GatXHx5z8_D3qDMzsTnFxgijywbdBim50niHGN4NH0JUU2dQb1bz7-FRHK0rsdQMbmE78_3bSTgC4aVqyzNVzC6aDt2-IyAXVs2dAh-gZmL7mTM03Co7T_Zon38y2oPR-RVWcIwgv_UoWG9R6VY.webp"
  },
   {
    "work": "앙상블 스타즈!!",
    "name": "아마기 린네",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아마기%20린네",
    "image": "https://pbs.twimg.com/media/E1lBVKIVoAcXXls?format=webp&name=large"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "사쿠마 레이",
    "type": "게임",
    "wiki": "https://namu.wiki/w/사쿠마 레이(앙상블 스타즈!)",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPP8tpXpgn5MwCTCik6RxqBrjMr32wsSoe21KIDKhZm8VLJ93V7kGe0MYs&s=10"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "스오우 츠카사",
    "type": "게임",
    "wiki": "https://namu.wiki/w/스오우%20츠카사",
    "image": "https://image.zeta-ai.io/plot-cover-image/7ad9d0d1-eb68-4ef0-a517-4c76764def3c/b54d439e-cc5e-4ae9-92c7-fe315b8c5c91.png"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "모리사와 치아키",
    "type": "게임",
    "wiki": "https://namu.wiki/w/모리사와%20치아키",
    "image": "https://i.pinimg.com/474x/76/55/f9/7655f9593e0f078e9e3242bf832f371d.jpg"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "니토 나즈나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/니토%20나즈나",
    "image": "https://i.pinimg.com/1200x/c2/f0/c4/c2f0c4b1c6191de3c58396584af73c19.jpg"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "키류 쿠로",
    "type": "게임",
    "wiki": "https://namu.wiki/w/키류%20쿠로",
    "image": "https://pbs.twimg.com/media/FbJWxVmVsAIZ6PM?format=webp&name=large"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "칸자키 소마",
    "type": "게임",
    "wiki": "https://namu.wiki/w/칸자키 소마",
    "image": "https://i.pinimg.com/736x/20/fd/14/20fd1422c55c193be6e7def71e4af4c9.jpg"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "하카제 카오루",
    "type": "게임",
    "wiki": "https://namu.wiki/w/하카제 카오루",
    "image": "https://mblogthumb-phinf.pstatic.net/MjAxOTA1MDVfMjI5/MDAxNTU3MDQ3NTYyNDAw.sn3grKmeUxAiINIoU9vU9ilJS4gmkT6Ww1f1Ne72bscg.iXj1wm0auPmPm34EnuEqsn3qIBpUEL4YdlVkoEivDKIg.PNG.kje0606/%EC%B9%B4%EC%98%A4%EB%A3%A8_%EB%B8%8C%EB%9D%BC%EC%9D%B4%EB%8D%9C_%ED%9B%84.png?type=w800"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "오오가미 코가",
    "type": "게임",
    "wiki": "https://namu.wiki/w/오오가미 코가",
    "image": "https://pbs.twimg.com/media/EXorF5nVcAIxFf-?format=jpg&name=large"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "오토가리 아도니스",
    "type": "게임",
    "wiki": "https://namu.wiki/w/오토가리 아도니스",
    "image": "https://pbs.twimg.com/media/EghCDUHUMAIiyoj?format=webp&name=large"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "마시로 토모야",
    "type": "게임",
    "wiki": "https://namu.wiki/w/마시로 토모야",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4QmI7jHDk1Tf9VAnQ3ZjlPn3kaGSsetv1T91LaOooj7OgHmvuvZii5sA&s=10"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "텐마 미츠루",
    "type": "게임",
    "wiki": "https://namu.wiki/w/텐마 미츠루",
    "image": "https://attachments.timetreeapp.com/public_event/3c5d/2026-05-19/1005253000-1779203696002.jpg"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "시노 하지메",
    "type": "게임",
    "wiki": "https://namu.wiki/w/시노 하지메",
    "image": "https://i.pinimg.com/736x/f8/bd/ab/f8bdab8de3ddf5eee25cef70a2f81bfa.jpg"
  },
  {
    "work": "앙상블 스타즈!!",
    "name": "하스미 케이토",
    "type": "게임",
    "wiki": "https://namu.wiki/w/하스미 케이토",
    "image": "https://i.pinimg.com/236x/3c/2b/e5/3c2be5682a0978f6d11ec79684dd9785.jpg"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "타키 이부키",
    "type": "게임",
    "wiki": "https://namu.wiki/w/타키 이부키",
    "image": "https://pbs.twimg.com/media/GgXcFCdbMAADdCF?format=jpg&name=large"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "코지카 쥬이스",
    "type": "게임",
    "wiki": "https://namu.wiki/w/코지카 쥬이스",
    "image": "https://image.zeta-ai.io/profile-image/cfa7a2f8-f799-4fde-be47-5ed1526289c1/554a2b9f-9bfe-43fd-9f73-70b221bae72c/5ca5d747-a577-4f7d-bce1-6f27515ee2ac.jpeg?w=256&q=75&f=webp"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "마도카 노조미",
    "type": "게임",
    "wiki": "https://namu.wiki/w/마도카 노조미",
    "image": "https://pbs.twimg.com/media/HEQBu6XacAESTv3?format=jpg&name=large"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "쿠온 마슈",
    "type": "게임",
    "wiki": "https://namu.wiki/w/쿠온 마슈",
    "image": "https://mblogthumb-phinf.pstatic.net/MjAyNjA5MjVfNDkg/MDAxNzkwMzI3Njc2NzM2.M9iyiA0-LOTCkVwhmVmNmPVm1cXpDCaDW8kMW-VgU5Ig.owiLZKaEx4harenZ9BRXCmgHp-ah7WePGkkeUcT_8FIg.PNG/%EB%A7%88%EC%8A%88_%EC%B9%9C%EC%95%A0%EA%B8%B0%EA%B5%90_%ED%9B%84.png?type=w800"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "텐쇼인 에이치",
    "type": "게임",
    "wiki": "https://namu.wiki/w/텐쇼인 에이치",
    "image": "https://pbs.twimg.com/media/El0UFCJVgAYDgBv?format=webp&name=large"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "아케호시 스바루",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아케호시 스바루",
    "image": "https://i.pinimg.com/736x/61/4a/6b/614a6b8dca95e015fc03f2f63d1a2bba.jpg"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "아마기 히이로",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아마기 히이로",
    "image": "https://mblogthumb-phinf.pstatic.net/MjAyNjA0MjRfMTE2/MDAxNzc3MDA3MTE1NzQw.7GA6dDzkHfn8b0pZh5MeO_Rp2_Q-sBrzF4KIL9SK8YIg.W1ztDpGL6yFz5Z3vSWvnIKBlQk1fhxbTUJYRrvCRLlEg.JPEG/%EF%BC%8528ONLY_SHINE%EF%BC%8529_Hiiro_Amagi_CG2.jpg?type=w800"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "란 나기사",
    "type": "게임",
    "wiki": "https://namu.wiki/w/란 나기사",
    "image": "https://mblogthumb-phinf.pstatic.net/MjAxOTA1MDJfMjkx/MDAxNTU2Nzg5NzQ0ODQ3.VvaapzXU-Ao8ctqoNBTry8wI5eSPPNqmQFTDPpEsf-Eg.CiUrfxFfgSEuLLFKZp9JUOGOi8Ghcw3H-Zy8R6XHIp4g.PNG.kje0606/%EB%82%98%EA%B8%B0%EC%82%AC_%EC%96%B4%ED%85%80_%ED%9B%84.png?type=w800"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "이츠키 슈",
    "type": "게임",
    "wiki": "https://namu.wiki/w/이츠키 슈",
    "image": "https://mblogthumb-phinf.pstatic.net/MjAyNjA3MDRfMjQ5/MDAxNzgzMTMzNzk4MDU3.Zwkr5RW0BzsK1b6H1mhHBBavMp8z-O1Tv-opo2gn2Agg.SAVziyB4c06-13OvCPlp5sbaAC5ZipiC7W9_sy3fhAIg.JPEG/%EF%BC%8528Noir_Couture%EF%BC%8529_Shu_Itsuki_CG2.jpg?type=w800"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "카게히라 미카",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카게히라 미카",
    "image": "https://pbs.twimg.com/media/FkzbVG7acAENAgF?format=jpg&name=large"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "아오이 히나타",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아오이 히나타",
    "image": "https://pbs.twimg.com/media/HCiv4f3awAITw1n?format=webp&name=large"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "사카사키 나츠메",
    "type": "게임",
    "wiki": "https://namu.wiki/w/사카사키 나츠메",
    "image": "https://mblogthumb-phinf.pstatic.net/MjAyNjA2MjRfOTgg/MDAxNzgyMjY0NjA5NzA4.KoAkXnK4qow2ov6lHcCq27PVf9nps86gGezBqmi8e4cg.r_89tU0y-509Z1zXqUDoqLR_Ls1V2Unyzf4_2-RA7DQg.JPEG/%EF%BC%8528Summer_Spent_Together%EF%BC%8529_Natsume_Sakasaki_CG2.jpg?type=w800"
  },
 {
    "work": "앙상블 스타즈!!",
    "name": "츠즈라 치토세",
    "type": "게임",
    "wiki": "https://namu.wiki/w/츠즈라 치토세",
    "image": "https://pbs.twimg.com/media/HEQBvcUbkAAfd8V?format=jpg&name=large"
  },
  {
    "work": "프로젝트 세카이",
    "name": "하츠네 미쿠",
    "type": "게임",
    "wiki": "https://namu.wiki/w/하츠네 미쿠(프로젝트 세카이 컬러풀 스테이지! feat.하츠네 미쿠)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZPojkq8Ua2I6UFeoSJd0kawzaINOVakWGrnVAdaJalSXY9-Ml-QACU5tK_vfahay3ILVdomRq7CeY54bRMKR1qUcl5ukx1vCq5WNuYMhi9Gr4mOepex9-rXUdrFd8goeP_PgTjsKCHt9t8AEBqtcYLo.webp"
  },
  {
    "work": "프로젝트 세카이",
    "name": "아즈사와 코하네",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아즈사와%20코하네",
    "image": "https://image.zeta-ai.io/plot-cover-image/2e602921-449a-4743-a12d-545cdfac4344/70addd6b-3e80-4563-b3e3-32f6e9eab9f5.jpeg"
  },
  {
    "work": "프로젝트 세카이",
    "name": "시노노메 에나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/시노노메%20에나",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZF4ZjHR5Kx3MAjciLxewntsoaUsI9ntLpN_bCqoL8gEkekkc_agXXF8hAkIm3G41FrNjGDc45U3nTE0EBYsd_574ZvPBa_bGlq143CUK7aRKzhE7yssLntpZn9KUrtdeiCUWGH1NgKzcnU1DoEMqqfw.webp"
  },
 {
    "work": "프로젝트 세카이",
    "name": "아키야마 미즈키",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아키야마 미즈키",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZNnvOtMmL_0wTbY9XJw7owKWvLQ5cmrZKDLEYou-t9SruNUSbe39kYMkfodIP6mR-e5Du5PBDObIbnScs1m8rwMMh9247FYdHgNsZuimXhiEX5TW-7_cy95I9fwkfJ1lSs248fqVwBL8MFhYdOCFPN8.webp"
  },
 {
    "work": "프로젝트 세카이",
    "name": "호시노 이치카",
    "type": "게임",
    "wiki": "https://namu.wiki/w/호시노 이치카",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZEfKXe8J2F27soRswVg5YTLUa78j0zgJgOf6bgasiKQJiLzB3gQ5o0SeM_J9O64k8pPNHsY2NA1sieS9W8-PUpbc9V_eqODUpeU9BHo126iI08wgM_aFKPdgzeUjllL3XVj3IQNWc-1Z5i9riBceNgc.webp"
  },
 {
    "work": "프로젝트 세카이",
    "name": "히노모리 시즈쿠",
    "type": "게임",
    "wiki": "https://namu.wiki/w/히노모리 시즈쿠",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZMNNOdPlHMctvo9TXLxuPuuRobn_Wz4GuX4hXOjUtZQNbR2rYjIpsazTdzm_k9P3egYmNEvUVLdoM7EK_L4QIRqIB3MHkI67mCyxaxl-9EJxR-num_71yQmoaBjI3CtEjGP56mSaMGNzZxMthvl1G1s.webp"
  },
 {
    "work": "프로젝트 세카이",
    "name": "하나사토 미노리",
    "type": "게임",
    "wiki": "https://namu.wiki/w/하나사토 미노리",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDfLQQ2zm4gFuSOEj1F6b5UlMALuKPiYMUk7tx4HlnmTcEoUZe1P6DkY4NfWYYNL1o6-Fl_b3wJhclpLWRwJ1qlYghvpHR7prDlEAFVK74ClRpbFkuPKzBkc8VMHvtDk4J__ev697qBpSJQtZXWRGok.webp"
  },
  {
    "work": "프로젝트 세카이",
    "name": "아오야기 토우야",
    "type": "게임",
    "wiki": "https://namu.wiki/w/아오야기 토우야",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZKObeF2syESZweMSE3m9gz2H3ghB2X5bOfN0vNVD4n9TenYzqGKvcUms1bVqtdXVpb2-p2Bwdf2OomhHKoitb8P-AK-fSgXXYtLLSxKKxh-lpbpUkU0vqn5XjB4h03j6cl6qh_ndH5_bs5b1TqIcpqY.webp"
  },
  {
    "work": "프로젝트 세카이",
    "name": "카미시로 루이",
    "type": "게임",
    "wiki": "https://namu.wiki/w/카미시로%20루이",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZOKfIRMwBrlwSSF6lerJbEFL1pDf8-q-araNAJYxqkEwc9KT_fP_Hqi1AYxLzBS96Am_lNRZZcaiAsHvGlR83ZuRLty7onO7lJ8z5z6abT16Ahr6ROxyEqujMmsb70EuE-M4bEPNeqiZ-xV0a0sPF1U.webp"
  },
  {
    "work": "뱅드림!",
    "name": "토야마 카스미",
    "type": "게임",
    "wiki": "https://namu.wiki/w/토야마%20카스미",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZPSgOvL2mUQTLbuV6KWBG56beQdMVNhEBz8pmsK7NFErkEgVD2UQNP9cUEzWIyabO7rX4TomLLFMZ-ZkY_1JLfHk4WWRq7Znl9Zygqb5pn8FzdUvp3jpX39IUMQhwc6PJx46c47II2vifK_iyWsGRV4.webp"
  },
  {
    "work": "뱅드림!",
    "name": "미나토 유키나",
    "type": "게임",
    "wiki": "https://namu.wiki/w/미나토%20유키나",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZFtEgGE8rAPwq7FmoFw0EwcOeIh_pR2AYGPIw0-yprgFHpvqdBTzz_EUFpwQHJ7wnaNgQvIQvPh62t89qJDrmJyrk4mcDvw-jcrahwsEpdGu-fLMB0gsRJpOZQRGgF4YmZ2l5-pOMjlMtjm1Hm2ENew.webp"
  },
  {
    "work": "뱅드림!",
    "name": "와카미야 이브",
    "type": "게임",
    "wiki": "https://namu.wiki/w/와카미야%20이브",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZHqYafXETtYJc-0_Cb6TVZ1l1lbnDGuBpm4W50vGfVlh9S5qHYszD5nZPCprCq2ICpw3ctFuLQ4ADY4KrkaBhXC6OFQFHqnVCLql3gSvTLyC2plJ9NIb7WoR4YtlEv_a2S0NuRi90Y3rtRxaOOtZT1E.webp"
  },
  {
    "work": "뱅드림!",
    "name": "치하야 아논",
    "type": "게임",
    "wiki": "https://namu.wiki/w/치하야%20아논",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZK7tkBx6KfLbEw0jd9xc0bBkvYP8nmfYAjWMlmy_tTEb4X0HcXWT8G6EKEElEMX6x6tbfU1iqnkh1WxsW5NejqUF9i4B-vPdY71p1ZDzEkk-DA7gtfm2EVN_DhnvAsth15328l2Yy2iBZfV-qZSvAMM.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "허니츄러스",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/허니츄러스",
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbUcVUMsqxjSWTcxp3rdiVOYhhy88QuGgygKRr2e50U3zJrzSiIfQaE8g&s=10"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "아야 AyaUke",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/아야 AyaUke",
    "image": "https://i.ytimg.com/vi/xTSEETPDkw8/maxresdefault.jpg"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "담유이(2026년 12월 31일 활동 종료)",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/담유이",
    "image": "https://video-phinf.pstatic.net/20261122_148/1795342257836JrcQG_JPEG/UC8G0otdGy_02.jpg?type=o853x480_blur_j"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "디디디용",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/디디디용",
    "image": "https://i.ytimg.com/vi/paIBS4bJlgE/maxresdefault.jpg"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "오화요",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/오화요",
    "image": "https://video-phinf.pstatic.net/20261121_14/1795191382695HcLHR_JPEG/3fN6LKczUf_01.jpg?type=o853x480_blur_j"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "포포포포",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/포포포포",
    "image": "https://i.namu.wiki/i/4rW6y71XcLwCqZfgsykeF1e8BSl4BRtOT3k1rfJLUIAO5jb9qNY6049n2KMT-CGwbA-itgBpSW4MnKazdl9Ybw.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "비올레타 모네",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/비올레타 모네",
    "image": "https://i.namu.wiki/i/QuoN2EKmS8XHG4o8JEL4SgLtb1pUYzPv7fi3br_6sfC5jVcpGKUUvbGLpwgypN31Inof0XptJTLc3mLDHqqaEQ.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "하시요",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/하시요",
    "image": "https://i.namu.wiki/i/EIRxD_1v0LlxQjUP0t_qDdRDmrPdQUWgoojwbiWYOJ4vyRY2nlZehqOcqycRw6eFzvCgWND3iLE4Tbo5bfw3sw.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "남궁혁",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/남궁혁",
    "image": "https://yt3.googleusercontent.com/pH1xg0CTiaI2JvDL--6zl_5D6M-oZbhiPRp_DGQZWSqPOimg6yqHQeQcsJb5KQP0lz3ECqH6Ug=s900-c-k-c0x00ffffff-no-rj"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "류시호",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/류시호",
    "image": "https://i.namu.wiki/i/5uR6Eg3SjjbDdL1cplhiXbeshK0NQZbDEHHFs5zcMsD1C_fOfOewV_8Zrpm1CHhwZ3eyIAJUJk1Rb6gtyrK2uA.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "아이네",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/아이네",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZHG1MCsYs1LKYfVGitvQm6XAKlRzU3-vegCRdfT5r75QEHe824h_29SHAwvd2IxnsTUzyV8f5Q9z642soMNDcmsjm9wh3eCQvRsELt3EFgudNXdeI8XLl9ggbVdLg1fO09Z9V8yvAjDISnkyq2B-kFA.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "징버거",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/징버거",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZJowBs_osFm5_1OVY2v4YzU9VvHcio3xoF-0lIZtVNKj5RdVL_vSZntsjr0Cc-eRmpNWPMVIGTlZjMI_uP4z3SrwewlfuPjEBTpLqWWHONQbzLxVXUNvRohlPTWr9fl6OohWnlT_DstzBEePkPdrDn8.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "릴파",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/릴파",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZCoj1dAt8s_kq4hzAu73VKCa2SnQsIErsUo0QXNKnouRodiRc867p9QCBi_MZu7eJEVk14p2NuSkabKYHq7PYucbxiUjSXoPg0osE2Y6bQXhKsw6aoOGjI3cLf9rb6862eBu26O5H8OEGGCfgPCH6ag.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "주르르",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/주르르",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZLH7Np433ExJKKbaUFcTxHX50TFitRpqz_dkH4_f1RB_iWJE1npSHP4QVR63ATscZVWYbVpZgzkkKQ71GruH0DMYow1T6fUUr2ue4-jPSl4I7r5WYrRabyph-Gnb8M_HrtXUqQbOzv_kTOITSTB_W1Q.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "고세구",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/고세구",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZPgF5eZD001xckYaUI5jHxxeouhNbg9UfWl7bkgNB_lj_Mm-X4XCv2KkkQII8JfRtsymqS5yf_fAAF9RxJ5Nrlc1MFAZwX2FYIEKlXhiW3PQte3u0W1rijmCuo4oN8lTw9NXlSgyyuMhJhhdQ_PgCiw.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "비챤",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/비챤",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "늦잠",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/늦잠(인터넷 방송인)",
    "image": "https://i.namu.wiki/i/PGY_chPVo8MGs3JoN6MuGYVQKEubWdO4yrPcGsXKriqwJgE4SbXCaGIKZHnw73upArJTPYIm8MExuVv1S54-Ld9r4V1cbx-IE8pIG7U8cS5k0UPFHpDOwOitvNKVOIDXLP0hNW8oIelc3NUDxcCcXmagfxN9jmQn1XzDw6k0i3A.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "연이",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/연(인터넷 방송인)",
    "image": "https://i.namu.wiki/i/PGY_chPVo8MGs3JoN6MuGWPcW1kenE-wAh_Dmnw5rCj4SYEWvDXBPFWKKMwSuyi-Fvh3RpJQQOlVRXfnx6jg4lrxcro-J8XuIeglRy8xDZxbkqUHYx31T711y0I20iLn00jKcvCkncLo0B-sfxE8CeKzPjjiBxTDXIuNAeP_rfY.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "감제이",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/감제이",
    "image": "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNDAyMjNfMTE1%2FMDAxNzA4NjQ3ODM3NDk2.PZBG3ILCibwwoEARCe5FIvjqxlMu6A1QIQKZSiREGEYg.BpSDmn4UN-zqAOBELYhm9pSA78j1TBykz-am9xsoRK0g.PNG%2Fimage.png&type=sc960_832"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "루이쨘",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/루이쨘",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "하루토",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/하루토(인터넷 방송인)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "아리사",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/아리사(인터넷 방송인)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "카린",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/카린(인터넷 방송인)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "에리스",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/에리스(인터넷 방송인)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "엘리",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/엘리(인터넷 방송인)",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "비챤",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/비챤",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "비챤",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/비챤",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "비챤",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/비챤",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "비챤",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/비챤",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "비챤",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/비챤",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "비챤",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/비챤",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "비챤",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/비챤",
    "image": "https://i.namu.wiki/i/jgHfQJ5SXyA_bPqVnQVrZDQ7gwd37ACShEatrFxhrCDScsD5jZf4VtHk3fyn4SHn9v0UJEaOMC5trJ1bJrbgcbPKTFuFUjjBzsGiNfbFkq_sITrNm_FrS3ZjlaOyKxtUO_EYI_qR6_0-8G8Y3OG9ZYywWILgu45d4xLO-sQNhQs.webp"
  },
  {
    "work": "버츄얼 유튜버",
    "name": "블레어 로즈",
    "type": "버튜버",
    "wiki": "https://namu.wiki/w/블레어 로즈",
    "image": "https://i.ytimg.com/vi/7xpszxSHkFM/maxresdefault.jpg"
  }
   
    
];

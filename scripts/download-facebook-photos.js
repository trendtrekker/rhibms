const https = require('https');
const fs = require('fs');
const path = require('path');

const photos = [
  {
    id: 1,
    name: 'campus-building-blueglass-1.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/840642883_1726094699515984_3430190942065174837_n.jpg?stp=cp6_dst-jpegr_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=NQYdPwpPnqUQ7kNvwGLmB2B&_nc_oc=AdrYZ8y1lCV0tF1EWXYviK84ASmva1Uwke6cp-TPy497SzXRFm6ZdJw3mbTpA8Wk5ElgOfib6sQ9qNY9J0DsXOe-&_nc_zt=23&se=-1&_nc_ht=scontent-los4-1.xx&_nc_gid=HKjO3wwpxhDBHK3EH_Nz8w&_nc_ss=793a8&oh=00_AQUToucD6UCOD4PB1RFzhNHPpwQX6tO4WE5-GLJlWmdfXg&oe=6B1307DC',
    targets: ['assets/images/facilities/campus-grounds.jpg', 'assets/images/real_rhibms/campus-building-blueglass-1.jpg']
  },
  {
    id: 2,
    name: 'campus-building-blueglass-2.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/843324672_1726094836182637_4902533337463818897_n.jpg?stp=cp6_dst-jpegr_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=wYWVYEYUhAUQ7kNvwFb0gWF&_nc_oc=AdqqWIh6Eod72ZPhzdpNBunjJUidWpui3s-8Vr0jy7QyDr9vvJ62X4QIeqHvIEDMaLt8-pt8ZCGNEEfaCgyQ-v5T&_nc_zt=23&se=-1&_nc_ht=scontent-los4-1.xx&_nc_gid=NlWKelVhjBfrZQfMPXL7Rg&_nc_ss=793a8&oh=00_AQU4V9E9godQVp_bMgKZ8jzBrGaEtuqT5xjRzTklsHrfyA&oe=6B132AA5',
    targets: ['assets/images/programs/civil-engineering.jpg', 'assets/images/real_rhibms/campus-building-blueglass-2.jpg']
  },
  {
    id: 3,
    name: 'students-yellow-campus.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/671138363_1554143446711111_5670267791313145289_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=5u4rF7JDfV0Q7kNvwGQZCyV&_nc_oc=Adosa-tACF5wqMCMFkOaDwWSPBSc-CJRnvKqF8cOldGQXSrVtIuWw7nY7O-D5PRPdY8Y4SRHVrCl7MfJqU5s_xzu&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=-EnPLe_P_8S87b8VidSu5g&_nc_ss=793a8&oh=00_AQUpOkerC7owNGq2VOWsafKrxDmdgBYs5TRPrTAOxOE-ig&oe=6B131ADA',
    targets: ['assets/images/hero/hero-campus-editorial.jpg', 'assets/images/real_rhibms/students-yellow-campus.jpg']
  },
  {
    id: 4,
    name: 'students-mls-formation.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/671292713_1554143540044435_8349509715513509125_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=p92F_1p8AuwQ7kNvwENxOuJ&_nc_oc=Adq6Nwph7aGL6cVnd7lge-7hCx10o0b625n5GaefMJjmJHWzcCIzMkANh5lwBQKIQmSO_7rMyy6jerdFS3LDmSVG&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=FLQd48ViCq31fyOuUukDug&_nc_ss=793a8&oh=00_AQUDlF8S9lIHzlbD-F_qshuVpc9xIMlafmaLPBI6PUm9oQ&oe=6B133703',
    targets: ['assets/images/real_rhibms/students-mls-formation.jpg']
  },
  {
    id: 5,
    name: 'orientation-lecture-hall.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/915350752_2374907653363842_4848010412088929645_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=2GX-zzvvX-UQ7kNvwEw0Rlg&_nc_oc=AdqJV4AwEgifk6-llTY_FEXgtVthePthoJObClrG5zAyrNa6UiSxRSoLj-nhHwdQSv8cRUXNAWfMBvB9h4JQGdtY&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=hjk48c-ff-1L1GqpeShywg&_nc_ss=783a8&oh=00_AQUvppkfxmloNiGm8Q7UFa1QgLQH5evqUFxKIwg3-vZZVQ&oe=6B1337BF',
    targets: ['assets/images/facilities/library.jpg', 'assets/images/real_rhibms/orientation-lecture-hall.jpg']
  },
  {
    id: 6,
    name: 'classroom-lecture-projector.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/927440065_1013659491177685_5525487264577454918_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=JaijQ-no-5EQ7kNvwFQGefH&_nc_oc=AdqPy3HMJq5kyCdAe7B0S1KqC8oUQjPNQiNsE7iguYQo5a2gf5MCGkCZuIwBwEK1Bjg9O6bDzuVB4nNhKIkjxuWF&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=JqmFmpQvm-nQ6PLQ-0738w&_nc_ss=783a8&oh=00_AQV42fgLhSXmSFnoPtbyIqT4OBrLpY0e8LbHNHDj7Ft3XA&oe=6B13287E',
    targets: ['assets/images/facilities/computer-lab.jpg', 'assets/images/programs/computer-science.jpg', 'assets/images/real_rhibms/classroom-lecture-projector.jpg']
  },
  {
    id: 7,
    name: 'students-branded-shirts.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/894976958_1108174748487044_445639105762388730_n.png?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=xpRNJmS9HbEQ7kNvwFxNVzh&_nc_oc=AdpdQEh-VKiic5l7p_H8evQGhrsSIxxhDarIFqa621bO33Kev03nOrhCoM0cRtp0J1HyxX1BV7KQFxxuoA6LvIgh&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=CDX6ErLPLD-ZnZrdngDpMA&_nc_ss=783a8&oh=00_AQXU5Yc0ULcK1rYabnm1nfp_l3A6k9W8wqrxk_KDm0bdHg&oe=6B1332FD',
    targets: ['assets/images/hero/hero-students-collab.jpg', 'assets/images/real_rhibms/students-branded-shirts.jpg']
  },
  {
    id: 8,
    name: 'official-banner.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/911051933_1771509971641123_2535784265041248089_n.avif?stp=dst-jpg_tt6&cstp=mx1080x606&ctp=s1080x606&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=urkYtUlI0WEQ7kNvwENlLv4&_nc_oc=Adp5Anygo3D6SXcUzYdJ1EUm3NyKDT9Yd-bPeTREs54vDPk_7HqzpnvE3XMkEdyZklmX1wspLweZ-rdZfuBXNOBI&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=a2URJNTFKVlvDDBijbQg9Q&_nc_ss=793a8&oh=00_AQXiWOwGbwTiPQTm0tBI9z20d7S6sCraxcIsr80ZzE6-Xw&oe=6B1319F4',
    targets: ['assets/images/real_rhibms/official-banner.jpg']
  },
  {
    id: 9,
    name: 'simulation-ward.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/913553601_1698010461924372_4861935973559091681_n.png?stp=dst-jpg_tt6&cstp=mx1080x810&ctp=s1080x810&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=t_tA7P0g1P4Q7kNvwEO5tG9&_nc_oc=Ado2QCwbr11UyGeDi47h10tkfkAKl_8xLhexCa01IBlyjuGyRrAvgUgIIgIpnyhlXeEBVqzZ33-NtcMmcXdREIwO&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=vAb5wjuOl5iGAObMtOuEuQ&_nc_ss=793a8&oh=00_AQVuPJrIYaoM_1nI6e7AooeFjFY027UiCIL5xoA1XZyzjA&oe=6B131595',
    targets: ['assets/images/facilities/simulation-ward.jpg', 'assets/images/real_rhibms/simulation-ward.jpg']
  },
  {
    id: 10,
    name: 'simulation-lab-models.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/907405963_1155867063584522_7051627320273918575_n.png?stp=dst-jpg_tt6&cstp=mx1080x810&ctp=s1080x810&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=iSVhDfYbKVIQ7kNvwEZVOFt&_nc_oc=AdruHZhBfSJmZT_4uKDfLscB6dg-IjHlqQdr17hjacOT3eFGaYiEjtwByAxMuhQMNs0oM25EH27pIQlAIblLSZbf&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=vBn6FFhpiYbATNAMUnCKMA&_nc_ss=793a8&oh=00_AQUVNXlAghSs8Fv_-PPnAgU5PPSA9v-N3hiOnRwAnmn0YA&oe=6B1326A3',
    targets: ['assets/images/programs/health-management.jpg', 'assets/images/real_rhibms/simulation-lab-models.jpg']
  },
  {
    id: 11,
    name: 'med-lab-microscope-instructor.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/726839884_1366757428662908_1258291950051029136_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=UaAvrge64roQ7kNvwHSWaUU&_nc_oc=Adp5-J-nXRkdGmxlfnJV0Ff9QZ4u1XfzJ-9hlKfCe_hiNY4aAF2fdD9YcHM0X2bdkIG20f9Aqgzzw0kecYbQY3jn&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=tL3MMkelJkLcuj_fnfrttw&_nc_ss=793a8&oh=00_AQXQlHuaXKhIRnLYguEUiLv1Na8LYECdQHi1GDPveYhs8g&oe=6B133AF9',
    targets: ['assets/images/hero/hero-research-editorial.jpg', 'assets/images/programs/lab-science.jpg', 'assets/images/real_rhibms/med-lab-microscope-instructor.jpg']
  },
  {
    id: 12,
    name: 'med-lab-female-microscope.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/727467176_2312935656180049_4824637080092406871_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=dj-Z7POetF0Q7kNvwEWDYyI&_nc_oc=AdoWdaBndtlGPuHZjILWtgyPNICpBr6z203tItkgUbtvpzToL4qas1swY1SAwc_1V6vzsP79YVa2W4n5Htac84pX&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=BVEgyHa9WheRD7LVyFdCCw&_nc_ss=793a8&oh=00_AQXLy76vIDF2qFMI_BuPidLXTMUkLrjc6WCsGZ_KcJ_fSg&oe=6B1339FC',
    targets: ['assets/images/facilities/biomedical-lab.jpg', 'assets/images/hero/hero-lab-research.jpg', 'assets/images/real_rhibms/med-lab-female-microscope.jpg']
  },
  {
    id: 13,
    name: 'med-lab-specimen-tube.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/727928137_1007606365195600_4411223502515022840_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=J9PTHTCzFMEQ7kNvwFOR549&_nc_oc=AdoZj1cR2vkz6f11ZcKO_4tndfDg1WklHsTRFuvWcXobrI8yJu7yTdFB9m27A5-mii-Gj0C_WtJUx6tTWYTMeBIx&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=wJMdWisTmp9FfAeijoCf6w&_nc_ss=793a8&oh=00_AQWE_NApa-Ui7yBK---9X2YnjczrgppIcitUvmrdafrkSw&oe=6B1312E4',
    targets: ['assets/images/testimonials/student-lab.jpg', 'assets/images/real_rhibms/med-lab-specimen-tube.jpg']
  },
  {
    id: 14,
    name: 'blood-testing-practical.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/673367729_1554143633377759_1766428378190701215_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=s6wQjkyGSHEQ7kNvwEddkqk&_nc_oc=AdrsvL3n-46A1rRd5OTnU6lClwLHebM3RCR1_mwURXnA5lfnXJwBMrLxSIauHMMYLKi_FhcX8o4ONss7tw3vAig-&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=LgUZwWIAv0SWTHQkUEKO5w&_nc_ss=793a8&oh=00_AQXMPMU9dJnMeR2VbXWwqujeIvvAJ9tpMvsmZ7AlotcrwQ&oe=6B130985',
    targets: ['assets/images/real_rhibms/blood-testing-practical.jpg']
  },
  {
    id: 15,
    name: 'diagnostic-kit-prep.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/672676129_1554143690044420_2018192810953072769_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=VOmrmFoenSsQ7kNvwGgMbCe&_nc_oc=AdqiLGjRGzN2R4IkFOOwTxbmy1TvU-xWARqS9cz7nYuAM7RTXgmAZIZyzvMgrfJmpxuDn4Y4vGhepHPz1eqV2jkB&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=6WNsg1AdvGt4NIKxXSp9ww&_nc_ss=793a8&oh=00_AQVMQqCvayL40dtshqrjzyjknpnqTsCryQ-pJqf1oKHW_g&oe=6B131191',
    targets: ['assets/images/programs/pharmacy.jpg', 'assets/images/real_rhibms/diagnostic-kit-prep.jpg']
  },
  {
    id: 16,
    name: 'journalism-tv-studio.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/926324856_1689069809258668_7280764231808281338_n.png?stp=dst-jpg_tt6&cstp=mx1000x750&ctp=s1000x750&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=uW6PAJfrqC0Q7kNvwFQrxhp&_nc_oc=AdqW_5_8sHgxwp-5-5w085dUuw74rP_NHXq4vhBq2i2Q5FDgVC8-jfcIS9LLzTiHmReilAFa9btVQmxfvGrvyeWW&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=pC3MI1SeyCXCgRjm0W_D8w&_nc_ss=783a8&oh=00_AQWs-VJWNaO3x1HNtzIeTKeSH6fUnfQKUq-zIEEDzJaS-g&oe=6B130D98',
    targets: ['assets/images/testimonials/student-tech.jpg', 'assets/images/real_rhibms/journalism-tv-studio.jpg']
  },
  {
    id: 17,
    name: 'nursing-wound-suturing-caps.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/901907732_4727353394164189_8432687530965830307_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=dgjkKQtidroQ7kNvwE5VHBe&_nc_oc=AdogSHI7GjvO5-KrXarlkgWmzBhxOv6NNIIq3I-Ncx38n8jgZDqiVTZBpw4nVA96KzSPFjr-99-iFnAHpXWrbzwS&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=UIDVJMdmVyjv186kg4MyyA&_nc_ss=793a8&oh=00_AQXXrCv5NY1QI674oKJeJsqXwlgCSlYlC05SOviKugqohA&oe=6B131B7C',
    targets: ['assets/images/hero/hero-nursing-editorial.jpg', 'assets/images/real_rhibms/nursing-wound-suturing-caps.jpg']
  },
  {
    id: 18,
    name: 'nursing-suturing-closeup.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/902020071_1720478729755167_7799454999352414970_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=5vlve7XdLtIQ7kNvwG0Myme&_nc_oc=AdrM8dtwe9tMyGDuJ4m2o4d0v7SXkqoZ5H1TX4JUK5yka2CYni0qEENKhxzVazJYw6lJVF-uudixPsBNwF1lClGm&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=bBroy7pq8A3ex-0KpUhHiQ&_nc_ss=793a8&oh=00_AQVKHCXm0NNU6u3pIfAk8bDjlBDkpQd8_up7hcPdWUGFzA&oe=6B13266A',
    targets: ['assets/images/programs/nursing.jpg', 'assets/images/real_rhibms/nursing-suturing-closeup.jpg']
  },
  {
    id: 19,
    name: 'nursing-classroom-suturing.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/901840718_1655991222832072_4425318829032159200_n.png?stp=dst-jpg_tt6&cstp=mx1280x960&ctp=s1280x960&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=fHfTnx3_FyoQ7kNvwHyEB4P&_nc_oc=Adqgi_nO9VnD_SI1-coqzvi2ZaEKYxXkC8O5F9Rvp1HX9JX4SyNvcB4OV0xF5f6SYhc0Pr1KgjfEHAiC1Y5XvSU0&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=Wtik4cFlC7kE3C6TTQJbNQ&_nc_ss=793a8&oh=00_AQVdi1tBK8IJHqGdIPb2xbZUhrVnfCykCZQEHgvbZZJNmg&oe=6B1337DD',
    targets: ['assets/images/hero/hero-nursing-team.jpg', 'assets/images/real_rhibms/nursing-classroom-suturing.jpg']
  },
  {
    id: 20,
    name: 'surgical-gowning-practical.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/899861304_4412166638995410_5414131670462612666_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=4ycHDKcUZX4Q7kNvwG-joBn&_nc_oc=AdoWH2J0FneZKdUu01gDlj69IvTSpGlt45kIf4VkxtHqrhx3v_ZQAw2GnRu4cFC1kFw_qIgzWMgVylxZzHMtusfR&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=QgJCYMn-b6x_FjnMQGW0Fw&_nc_ss=783a8&oh=00_AQV9YgQ2eoB2qQKTXTlLU2kygrL5e9xHf9bu8FXetA0w5Q&oe=6B131D53',
    targets: ['assets/images/real_rhibms/surgical-gowning-practical.jpg']
  },
  {
    id: 21,
    name: 'nursing-blood-pressure-pink.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/928078339_1198496879274049_6700038517059835224_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=UHdhXGZSYYwQ7kNvwFay_k9&_nc_oc=AdrHao1AKVfcQjs59giINIZsqWQ2ydCxj8RccIpbDM3NpoysilHNnNMxWg5Yd3iaeQeoemeDTil825RCN9_TNLt6&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=PihjKG9I6AN9Uqco0pzJXg&_nc_ss=793a8&oh=00_AQWIdSICMSt30Gjmrhrr9W6sUCQJ6XNVOssFnkLhc_fWJQ&oe=6B131C8B',
    targets: ['assets/images/real_rhibms/nursing-blood-pressure-pink.jpg']
  },
  {
    id: 22,
    name: 'nursing-vital-signs-white.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/927257307_1871177107241402_6105252462187149114_n.png?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=OxeRabrfLbAQ7kNvwF5DQdw&_nc_oc=Adrf9c_L2i8SO9liOmURkhRzOfP_vlwfM1jGo_DPEbr-iDdjm-HCO0ppXFOQwcni-Z6vLboYMkUMQJv7hltcIuay&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=yPi5lKUSiie9ngWq-RJVtw&_nc_ss=793a8&oh=00_AQXBSAaXJBKIF_zryKSeLyeRrARd6zYwbPJWm_F1O2nDcQ&oe=6B132DF7',
    targets: ['assets/images/testimonials/student-nurse.jpg', 'assets/images/real_rhibms/nursing-vital-signs-white.jpg']
  },
  {
    id: 23,
    name: 'midwifery-bp-check.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/923183674_1870446610804278_3872042632108106787_n.png?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=W9F2y2VVHrwQ7kNvwGnv745&_nc_oc=AdrT2mD5RaHAypGuWUs2vHbS7KRYPEEY66GulZF7Y1lfbsxjhcYH8PKaVKC0nBQ6xN4gOIxtoHchnUPMf0ANnsut&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=OGc_pNEo-LwWv58NdxPNnQ&_nc_ss=793a8&oh=00_AQUth3SIO-QZ3bgcoNYZONzxn1Q3tvlXGij9U0hwOP1oPQ&oe=6B133F4C',
    targets: ['assets/images/programs/midwifery.jpg', 'assets/images/real_rhibms/midwifery-bp-check.jpg']
  },
  {
    id: 24,
    name: 'convocation-procession-gowns.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/594975869_1439859141472876_8048899998701739990_n.jpg?stp=dst-jpg_tt6&cstp=mx1280x960&ctp=s1280x960&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=DMgwG9FxwzEQ7kNvwEQUj-J&_nc_oc=Adq9s9ZOyF9Tla-gNJQlYpKwvmxOSTsmLzZWuFcmdftMl8s3mOb3cUHe2leR9Fge0LBg9e2C0A1it-etLF6qNNMB&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=9scWIBr3e5y_jj5hBGzJYg&_nc_ss=793a8&oh=00_AQXPniDagnpTC6_tHvxNHxu8yAGKilpIg_H--aWuEKzE1g&oe=6B130C42',
    targets: ['assets/images/news/graduation.jpg', 'assets/images/hero/hero-campus-graduates.jpg', 'assets/images/real_rhibms/convocation-procession-gowns.jpg']
  },
  {
    id: 25,
    name: 'convocation-podium-address.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/596061583_1439861564805967_4581218866832385383_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=c_pksJNS5tUQ7kNvwFnhh6p&_nc_oc=Ado6En3xV6-ddcWB2TksHsssIvYlifXKxpUg5cjAYo3KX0xIYj-SDxINJ7kN-PgkNS8TjVo8QNoCqkTOaTTmyBLR&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=SeIeQ13JtQ5vVVHm6JBtvA&_nc_ss=793a8&oh=00_AQX_PaVFxhEcdFNXvroQ78PubZ2TYJdNwC0mAf5jkxi5gw&oe=6B133754',
    targets: ['assets/images/news/startup-awards.jpg', 'assets/images/real_rhibms/convocation-podium-address.jpg']
  },
  {
    id: 26,
    name: 'convocation-podium-vertical.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/596262281_1439861304805993_4595515241846666259_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=A7X8g2i4V64Q7kNvwGktltx&_nc_oc=AdqC3d6tWxrTc50G-izLgtZ2MvScy1wmpzx5a8jB3-vE1KoI8XFLdqEizKuc7zobf0QKK0Bh3VOBf1q2rlPRzYJT&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=HpO7NB0DsLl87H3aw8zeXg&_nc_ss=793a8&oh=00_AQVIo2ZH0CMxmE7VlJr0UE1TDgTuJHgh4rh4lHr-eMVmGA&oe=6B130E50',
    targets: ['assets/images/real_rhibms/convocation-podium-vertical.jpg']
  },
  {
    id: 27,
    name: 'convocation-dignitary.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/596057982_1439861648139292_158011611909380559_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=2IHGzauRUJIQ7kNvwF3CT8f&_nc_oc=AdrM3Uertbn8rghFYBXc86GeaDMr5UccKsG_9FmNgHHD5Q5Jv7XxTPKbajzMU74NWnHqY9WmUuf0xvXO4ZWdGWkr&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=K5SrhxT7S9SijDSDl4JOyg&_nc_ss=793a8&oh=00_AQW6uqvkcY7HSl8UmEJecNXag67WKM0B1-6Ru_CjUug6Uw&oe=6B132A12',
    targets: ['assets/images/real_rhibms/convocation-dignitary.jpg']
  },
  {
    id: 28,
    name: 'convocation-vips-leadership.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/594289388_122116723251012996_6411398645135833208_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x810&ctp=s1080x810&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=aQlg-qY7u1kQ7kNvwFAdkFH&_nc_oc=AdqmtsI9z9Fl8mx2FDD0CFQqordWYTfqZzTOaIxR9YGiMwY6iS5eknXa8bSwfzZGEqUmSDX5CB471GFAZYPccozC&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=xfsMzoBUiCvwGGksPoOQUQ&_nc_ss=793a8&oh=00_AQVoDBTFI87S6MNk2kOd0JOECaYZd-IxNnJhEeYZl1h-ww&oe=6B132C5E',
    targets: ['assets/images/real_rhibms/convocation-vips-leadership.jpg']
  },
  {
    id: 29,
    name: 'project-defense-graduation.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/774475665_122121624159268798_1565885173744170395_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=0mx6rkAkV8IQ7kNvwGqtQEW&_nc_oc=Adp7hA0wnZMWO5BBVQASGbGDMS3V5Iy0MKo2t_O_DEiddN6Kb7zQ8FYQfq_cpFPMTiOJNnMyjrRrX_JfYbEhOmfs&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=wkk4CyBl05iLsIEIUkaxCg&_nc_ss=793a8&oh=00_AQVFWw56p55Gk2bb9whSRlAds6kBcJhH3VQcUyNuOSdgQw&oe=6B13291D',
    targets: ['assets/images/real_rhibms/project-defense-graduation.jpg']
  },
  {
    id: 30,
    name: 'matriculation-stadium.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.30808-6/472374914_1152266559817180_3707905338520678861_n.jpg?stp=dst-jpg_tt6&cstp=mx1008x567&ctp=s1008x567&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=wiVp8J28evAQ7kNvwEj4qDa&_nc_oc=Adrxus-uAU18IO0kLq2i_FdlQ0QrFOZ1c8WmDX_PGPe3rjgdaAjqzB1nalNmlyYVoPfwZJtRhYfY5S-eVtZbHPTc&_nc_zt=23&_nc_ht=scontent-los4-1.xx&_nc_gid=M_VwG9nmWR8wV8uzWhuFRA&_nc_ss=793a8&oh=00_AQWpRdfOTZxYekv7FFaZeoBkHS5fOXDBmVbifGFRq3Lc9Q&oe=6B1335D1',
    targets: ['assets/images/news/minister-visit.jpg', 'assets/images/real_rhibms/matriculation-stadium.jpg']
  },
  {
    id: 31,
    name: 'diplomatic-visit-nigeria.jpg',
    url: 'https://scontent-los4-1.xx.fbcdn.net/v/t39.99422-6/764863205_1060498459669902_4602825497545881999_n.png?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=5MjqkgyBHPoQ7kNvwHPP8Bt&_nc_oc=AdpIZHLMjoeaw1asqtlr1C5lWTLgwnG4IQRHKZY-PoYmC5eHhwrTeOmIny7We6w1wxVeoDYvgk8i43HeYJgIy1fD&_nc_zt=14&_nc_ht=scontent-los4-1.xx&_nc_gid=guNQRgjYUgM4da6E2QQa1g&_nc_ss=793a8&oh=00_AQWKW4Y1Yu2ZoPiIgg0uGVnEyx13bJ7BlpxP5ICTpyGmFw&oe=6B13345C',
    targets: ['assets/images/news/international-partnership.jpg', 'assets/images/real_rhibms/diplomatic-visit-nigeria.jpg']
  }
];

fs.mkdirSync('assets/images/real_rhibms', { recursive: true });

function downloadFile(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadFile(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed with status ${res.statusCode}`));
      }
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    }).on('error', reject);
  });
}

async function run() {
  console.log(`Starting download of ${photos.length} authentic RHIBMS photos...`);
  let successCount = 0;
  for (const item of photos) {
    try {
      console.log(`Downloading #${item.id}: ${item.name}...`);
      const buffer = await downloadFile(item.url);
      console.log(`  -> Downloaded ${buffer.length} bytes`);

      for (const target of item.targets) {
        const dir = path.dirname(target);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(target, buffer);
        console.log(`  -> Saved to ${target}`);
      }
      successCount++;
    } catch (err) {
      console.error(`  ERROR downloading #${item.id} (${item.name}):`, err.message);
    }
  }
  console.log(`Download finished! Successfully processed ${successCount}/${photos.length} photos.`);
}

run();

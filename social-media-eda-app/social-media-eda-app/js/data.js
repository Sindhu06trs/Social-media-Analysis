/* ── js/data.js ── */

const PLATFORM_DATA = [
  {
    "platform": "LinkedIn",
    "posts": 1066048,
    "med_likes": 4433,
    "avg_er": 15.2,
    "total_reach": 340503
  },
  {
    "platform": "Facebook",
    "posts": 1116627,
    "med_likes": 10032,
    "avg_er": 14.6,
    "total_reach": 906668
  },
  {
    "platform": "Twitter",
    "posts": 789276,
    "med_likes": 6140,
    "avg_er": 15.6,
    "total_reach": 588354
  },
  {
    "platform": "Instagram",
    "posts": 998141,
    "med_likes": 24473,
    "avg_er": 16.7,
    "total_reach": 1303400
  },
  {
    "platform": "TikTok",
    "posts": 1170917,
    "med_likes": 35738,
    "avg_er": 16.6,
    "total_reach": 2719093
  }
];

const PLATFORM_BY_YEAR = [
  {
    "year": "2000",
    "platforms": []
  },
  {
    "year": "2001",
    "platforms": []
  },
  {
    "year": "2002",
    "platforms": []
  },
  {
    "year": "2003",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 12198,
        "med_likes": 15,
        "avg_er": 27.8,
        "total_reach": 5000
      }
    ]
  },
  {
    "year": "2004",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 6303,
        "med_likes": 23,
        "avg_er": 23.2,
        "total_reach": 5000
      },
      {
        "platform": "Facebook",
        "posts": 11045,
        "med_likes": 70,
        "avg_er": 24.3,
        "total_reach": 5000
      }
    ]
  },
  {
    "year": "2005",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 15348,
        "med_likes": 39,
        "avg_er": 23.2,
        "total_reach": 5000
      },
      {
        "platform": "Facebook",
        "posts": 12624,
        "med_likes": 99,
        "avg_er": 23.2,
        "total_reach": 5000
      }
    ]
  },
  {
    "year": "2006",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 15739,
        "med_likes": 55,
        "avg_er": 23.5,
        "total_reach": 5000
      },
      {
        "platform": "Facebook",
        "posts": 16431,
        "med_likes": 166,
        "avg_er": 23.6,
        "total_reach": 5493
      },
      {
        "platform": "Twitter",
        "posts": 19917,
        "med_likes": 69,
        "avg_er": 25.8,
        "total_reach": 5000
      }
    ]
  },
  {
    "year": "2007",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 23252,
        "med_likes": 86,
        "avg_er": 23.2,
        "total_reach": 5000
      },
      {
        "platform": "Facebook",
        "posts": 25157,
        "med_likes": 248,
        "avg_er": 21.5,
        "total_reach": 6295
      },
      {
        "platform": "Twitter",
        "posts": 33472,
        "med_likes": 134,
        "avg_er": 22.1,
        "total_reach": 5000
      }
    ]
  },
  {
    "year": "2008",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 60606,
        "med_likes": 147,
        "avg_er": 22.1,
        "total_reach": 5000
      },
      {
        "platform": "Facebook",
        "posts": 59212,
        "med_likes": 346,
        "avg_er": 23.0,
        "total_reach": 13621
      },
      {
        "platform": "Twitter",
        "posts": 53891,
        "med_likes": 154,
        "avg_er": 23.9,
        "total_reach": 6291
      }
    ]
  },
  {
    "year": "2009",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 70151,
        "med_likes": 154,
        "avg_er": 20.4,
        "total_reach": 7611
      },
      {
        "platform": "Facebook",
        "posts": 91106,
        "med_likes": 488,
        "avg_er": 23.4,
        "total_reach": 17044
      },
      {
        "platform": "Twitter",
        "posts": 57849,
        "med_likes": 245,
        "avg_er": 21.3,
        "total_reach": 11479
      }
    ]
  },
  {
    "year": "2010",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 90862,
        "med_likes": 229,
        "avg_er": 23.0,
        "total_reach": 14270
      },
      {
        "platform": "Facebook",
        "posts": 64593,
        "med_likes": 766,
        "avg_er": 21.3,
        "total_reach": 28768
      },
      {
        "platform": "Twitter",
        "posts": 91233,
        "med_likes": 363,
        "avg_er": 19.6,
        "total_reach": 16422
      },
      {
        "platform": "Instagram",
        "posts": 69514,
        "med_likes": 1363,
        "avg_er": 23.4,
        "total_reach": 49776
      }
    ]
  },
  {
    "year": "2011",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 120242,
        "med_likes": 393,
        "avg_er": 20.5,
        "total_reach": 14572
      },
      {
        "platform": "Facebook",
        "posts": 115346,
        "med_likes": 857,
        "avg_er": 20.3,
        "total_reach": 50125
      },
      {
        "platform": "Twitter",
        "posts": 118844,
        "med_likes": 507,
        "avg_er": 20.2,
        "total_reach": 25432
      },
      {
        "platform": "Instagram",
        "posts": 98851,
        "med_likes": 1478,
        "avg_er": 19.5,
        "total_reach": 74549
      }
    ]
  },
  {
    "year": "2012",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 160033,
        "med_likes": 441,
        "avg_er": 19.2,
        "total_reach": 19434
      },
      {
        "platform": "Facebook",
        "posts": 122801,
        "med_likes": 1227,
        "avg_er": 21.8,
        "total_reach": 49747
      },
      {
        "platform": "Twitter",
        "posts": 137556,
        "med_likes": 782,
        "avg_er": 19.2,
        "total_reach": 38827
      },
      {
        "platform": "Instagram",
        "posts": 144510,
        "med_likes": 1947,
        "avg_er": 21.0,
        "total_reach": 84232
      }
    ]
  },
  {
    "year": "2013",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 182188,
        "med_likes": 571,
        "avg_er": 19.0,
        "total_reach": 32073
      },
      {
        "platform": "Facebook",
        "posts": 214505,
        "med_likes": 1593,
        "avg_er": 20.5,
        "total_reach": 69147
      },
      {
        "platform": "Twitter",
        "posts": 138100,
        "med_likes": 866,
        "avg_er": 19.1,
        "total_reach": 42311
      },
      {
        "platform": "Instagram",
        "posts": 189456,
        "med_likes": 2365,
        "avg_er": 18.9,
        "total_reach": 143318
      }
    ]
  },
  {
    "year": "2014",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 221145,
        "med_likes": 633,
        "avg_er": 18.8,
        "total_reach": 41151
      },
      {
        "platform": "Facebook",
        "posts": 216795,
        "med_likes": 1688,
        "avg_er": 19.4,
        "total_reach": 81700
      },
      {
        "platform": "Twitter",
        "posts": 246871,
        "med_likes": 948,
        "avg_er": 19.1,
        "total_reach": 59083
      },
      {
        "platform": "Instagram",
        "posts": 164740,
        "med_likes": 3607,
        "avg_er": 18.0,
        "total_reach": 165426
      }
    ]
  },
  {
    "year": "2015",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 285554,
        "med_likes": 844,
        "avg_er": 19.9,
        "total_reach": 53124
      },
      {
        "platform": "Facebook",
        "posts": 220185,
        "med_likes": 2482,
        "avg_er": 20.1,
        "total_reach": 101497
      },
      {
        "platform": "Twitter",
        "posts": 327684,
        "med_likes": 1693,
        "avg_er": 17.5,
        "total_reach": 58339
      },
      {
        "platform": "Instagram",
        "posts": 243972,
        "med_likes": 4460,
        "avg_er": 20.9,
        "total_reach": 201318
      }
    ]
  },
  {
    "year": "2016",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 307874,
        "med_likes": 1352,
        "avg_er": 17.8,
        "total_reach": 83122
      },
      {
        "platform": "Facebook",
        "posts": 276184,
        "med_likes": 2831,
        "avg_er": 18.4,
        "total_reach": 202095
      },
      {
        "platform": "Twitter",
        "posts": 232480,
        "med_likes": 1950,
        "avg_er": 20.0,
        "total_reach": 92647
      },
      {
        "platform": "Instagram",
        "posts": 331824,
        "med_likes": 4476,
        "avg_er": 18.6,
        "total_reach": 338037
      },
      {
        "platform": "TikTok",
        "posts": 250396,
        "med_likes": 6938,
        "avg_er": 20.1,
        "total_reach": 484368
      }
    ]
  },
  {
    "year": "2017",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 371809,
        "med_likes": 1267,
        "avg_er": 19.1,
        "total_reach": 81752
      },
      {
        "platform": "Facebook",
        "posts": 275672,
        "med_likes": 2884,
        "avg_er": 17.1,
        "total_reach": 190759
      },
      {
        "platform": "Twitter",
        "posts": 330971,
        "med_likes": 2253,
        "avg_er": 17.0,
        "total_reach": 119684
      },
      {
        "platform": "Instagram",
        "posts": 320928,
        "med_likes": 6484,
        "avg_er": 20.2,
        "total_reach": 397630
      },
      {
        "platform": "TikTok",
        "posts": 281814,
        "med_likes": 8570,
        "avg_er": 17.1,
        "total_reach": 601420
      }
    ]
  },
  {
    "year": "2018",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 404704,
        "med_likes": 1511,
        "avg_er": 19.8,
        "total_reach": 93211
      },
      {
        "platform": "Facebook",
        "posts": 451879,
        "med_likes": 4274,
        "avg_er": 19.0,
        "total_reach": 244825
      },
      {
        "platform": "Twitter",
        "posts": 395281,
        "med_likes": 2411,
        "avg_er": 17.6,
        "total_reach": 188770
      },
      {
        "platform": "Instagram",
        "posts": 504667,
        "med_likes": 6616,
        "avg_er": 18.3,
        "total_reach": 502353
      },
      {
        "platform": "TikTok",
        "posts": 446180,
        "med_likes": 14502,
        "avg_er": 16.6,
        "total_reach": 729638
      }
    ]
  },
  {
    "year": "2019",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 364596,
        "med_likes": 1809,
        "avg_er": 18.4,
        "total_reach": 137709
      },
      {
        "platform": "Facebook",
        "posts": 398163,
        "med_likes": 4163,
        "avg_er": 18.2,
        "total_reach": 361764
      },
      {
        "platform": "Twitter",
        "posts": 577116,
        "med_likes": 2940,
        "avg_er": 17.4,
        "total_reach": 167267
      },
      {
        "platform": "Instagram",
        "posts": 330105,
        "med_likes": 8341,
        "avg_er": 16.7,
        "total_reach": 527711
      },
      {
        "platform": "TikTok",
        "posts": 344187,
        "med_likes": 17416,
        "avg_er": 18.7,
        "total_reach": 1035230
      }
    ]
  },
  {
    "year": "2020",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 535092,
        "med_likes": 2184,
        "avg_er": 16.3,
        "total_reach": 194844
      },
      {
        "platform": "Facebook",
        "posts": 518377,
        "med_likes": 5934,
        "avg_er": 19.0,
        "total_reach": 435856
      },
      {
        "platform": "Twitter",
        "posts": 564055,
        "med_likes": 3417,
        "avg_er": 15.8,
        "total_reach": 232399
      },
      {
        "platform": "Instagram",
        "posts": 634626,
        "med_likes": 10842,
        "avg_er": 18.0,
        "total_reach": 632421
      },
      {
        "platform": "TikTok",
        "posts": 566242,
        "med_likes": 20727,
        "avg_er": 16.8,
        "total_reach": 1327539
      }
    ]
  },
  {
    "year": "2021",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 785661,
        "med_likes": 3253,
        "avg_er": 15.7,
        "total_reach": 220968
      },
      {
        "platform": "Facebook",
        "posts": 607337,
        "med_likes": 8333,
        "avg_er": 16.6,
        "total_reach": 558468
      },
      {
        "platform": "Twitter",
        "posts": 556610,
        "med_likes": 3916,
        "avg_er": 16.9,
        "total_reach": 356269
      },
      {
        "platform": "Instagram",
        "posts": 636021,
        "med_likes": 10678,
        "avg_er": 16.8,
        "total_reach": 812585
      },
      {
        "platform": "TikTok",
        "posts": 659936,
        "med_likes": 21670,
        "avg_er": 16.4,
        "total_reach": 1379135
      }
    ]
  },
  {
    "year": "2022",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 819651,
        "med_likes": 2929,
        "avg_er": 16.1,
        "total_reach": 280292
      },
      {
        "platform": "Facebook",
        "posts": 677352,
        "med_likes": 9155,
        "avg_er": 16.8,
        "total_reach": 673016
      },
      {
        "platform": "Twitter",
        "posts": 908553,
        "med_likes": 5833,
        "avg_er": 15.7,
        "total_reach": 328039
      },
      {
        "platform": "Instagram",
        "posts": 848422,
        "med_likes": 16418,
        "avg_er": 17.7,
        "total_reach": 840826
      },
      {
        "platform": "TikTok",
        "posts": 555789,
        "med_likes": 26837,
        "avg_er": 17.9,
        "total_reach": 2122177
      }
    ]
  },
  {
    "year": "2023",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 733052,
        "med_likes": 3680,
        "avg_er": 13.8,
        "total_reach": 314118
      },
      {
        "platform": "Facebook",
        "posts": 1067024,
        "med_likes": 10924,
        "avg_er": 14.4,
        "total_reach": 683684
      },
      {
        "platform": "Twitter",
        "posts": 780311,
        "med_likes": 6334,
        "avg_er": 16.4,
        "total_reach": 407283
      },
      {
        "platform": "Instagram",
        "posts": 731050,
        "med_likes": 20315,
        "avg_er": 14.6,
        "total_reach": 1168499
      },
      {
        "platform": "TikTok",
        "posts": 851335,
        "med_likes": 27383,
        "avg_er": 16.1,
        "total_reach": 2162842
      }
    ]
  },
  {
    "year": "2024",
    "platforms": [
      {
        "platform": "LinkedIn",
        "posts": 1066048,
        "med_likes": 4433,
        "avg_er": 15.2,
        "total_reach": 340503
      },
      {
        "platform": "Facebook",
        "posts": 1116627,
        "med_likes": 10032,
        "avg_er": 14.6,
        "total_reach": 906668
      },
      {
        "platform": "Twitter",
        "posts": 789276,
        "med_likes": 6140,
        "avg_er": 15.6,
        "total_reach": 588354
      },
      {
        "platform": "Instagram",
        "posts": 998141,
        "med_likes": 24473,
        "avg_er": 16.7,
        "total_reach": 1303400
      },
      {
        "platform": "TikTok",
        "posts": 1170917,
        "med_likes": 35738,
        "avg_er": 16.6,
        "total_reach": 2719093
      }
    ]
  }
];

const CONTENT_DATA = [
  {
    "content_type": "Image",
    "posts": 328,
    "avg_likes": 716.6,
    "avg_er": 20.0
  },
  {
    "content_type": "Reel",
    "posts": 204,
    "avg_likes": 602.3,
    "avg_er": 19.9
  },
  {
    "content_type": "Story",
    "posts": 175,
    "avg_likes": 591.1,
    "avg_er": 20.3
  },
  {
    "content_type": "Text",
    "posts": 222,
    "avg_likes": 720.4,
    "avg_er": 20.2
  },
  {
    "content_type": "Video",
    "posts": 271,
    "avg_likes": 595.7,
    "avg_er": 18.4
  }
];

const MONTHLY_DATA = [
  {
    "month": "2000-01",
    "total_likes": 4915,
    "avg_er": 26.1,
    "posts": 500
  },
  {
    "month": "2000-02",
    "total_likes": 4752,
    "avg_er": 27.1,
    "posts": 500
  },
  {
    "month": "2000-03",
    "total_likes": 5786,
    "avg_er": 29.4,
    "posts": 500
  },
  {
    "month": "2000-04",
    "total_likes": 6454,
    "avg_er": 26.4,
    "posts": 500
  },
  {
    "month": "2000-05",
    "total_likes": 6038,
    "avg_er": 26.1,
    "posts": 500
  },
  {
    "month": "2000-06",
    "total_likes": 5817,
    "avg_er": 28.5,
    "posts": 500
  },
  {
    "month": "2000-07",
    "total_likes": 5411,
    "avg_er": 27.0,
    "posts": 500
  },
  {
    "month": "2000-08",
    "total_likes": 6089,
    "avg_er": 28.7,
    "posts": 500
  },
  {
    "month": "2000-09",
    "total_likes": 5061,
    "avg_er": 28.9,
    "posts": 500
  },
  {
    "month": "2000-10",
    "total_likes": 5446,
    "avg_er": 26.0,
    "posts": 500
  },
  {
    "month": "2000-11",
    "total_likes": 5119,
    "avg_er": 29.5,
    "posts": 500
  },
  {
    "month": "2000-12",
    "total_likes": 4445,
    "avg_er": 26.8,
    "posts": 500
  },
  {
    "month": "2001-01",
    "total_likes": 7956,
    "avg_er": 26.4,
    "posts": 500
  },
  {
    "month": "2001-02",
    "total_likes": 6774,
    "avg_er": 25.2,
    "posts": 500
  },
  {
    "month": "2001-03",
    "total_likes": 8912,
    "avg_er": 27.7,
    "posts": 500
  },
  {
    "month": "2001-04",
    "total_likes": 9489,
    "avg_er": 28.3,
    "posts": 500
  },
  {
    "month": "2001-05",
    "total_likes": 9329,
    "avg_er": 29.6,
    "posts": 500
  },
  {
    "month": "2001-06",
    "total_likes": 9113,
    "avg_er": 27.5,
    "posts": 500
  },
  {
    "month": "2001-07",
    "total_likes": 10027,
    "avg_er": 27.8,
    "posts": 500
  },
  {
    "month": "2001-08",
    "total_likes": 9613,
    "avg_er": 27.6,
    "posts": 500
  },
  {
    "month": "2001-09",
    "total_likes": 8611,
    "avg_er": 24.9,
    "posts": 500
  },
  {
    "month": "2001-10",
    "total_likes": 7037,
    "avg_er": 26.1,
    "posts": 500
  },
  {
    "month": "2001-11",
    "total_likes": 6348,
    "avg_er": 25.9,
    "posts": 500
  },
  {
    "month": "2001-12",
    "total_likes": 6239,
    "avg_er": 26.1,
    "posts": 500
  },
  {
    "month": "2002-01",
    "total_likes": 9822,
    "avg_er": 26.1,
    "posts": 500
  },
  {
    "month": "2002-02",
    "total_likes": 9752,
    "avg_er": 25.3,
    "posts": 500
  },
  {
    "month": "2002-03",
    "total_likes": 10253,
    "avg_er": 29.0,
    "posts": 500
  },
  {
    "month": "2002-04",
    "total_likes": 12172,
    "avg_er": 27.3,
    "posts": 500
  },
  {
    "month": "2002-05",
    "total_likes": 11281,
    "avg_er": 27.9,
    "posts": 500
  },
  {
    "month": "2002-06",
    "total_likes": 11457,
    "avg_er": 26.2,
    "posts": 500
  },
  {
    "month": "2002-07",
    "total_likes": 15154,
    "avg_er": 27.5,
    "posts": 546
  },
  {
    "month": "2002-08",
    "total_likes": 11898,
    "avg_er": 27.7,
    "posts": 500
  },
  {
    "month": "2002-09",
    "total_likes": 11870,
    "avg_er": 28.2,
    "posts": 500
  },
  {
    "month": "2002-10",
    "total_likes": 9386,
    "avg_er": 24.5,
    "posts": 500
  },
  {
    "month": "2002-11",
    "total_likes": 9040,
    "avg_er": 25.6,
    "posts": 500
  },
  {
    "month": "2002-12",
    "total_likes": 8581,
    "avg_er": 29.0,
    "posts": 500
  },
  {
    "month": "2003-01",
    "total_likes": 24889,
    "avg_er": 25.0,
    "posts": 755
  },
  {
    "month": "2003-02",
    "total_likes": 25287,
    "avg_er": 25.4,
    "posts": 761
  },
  {
    "month": "2003-03",
    "total_likes": 33449,
    "avg_er": 25.7,
    "posts": 875
  },
  {
    "month": "2003-04",
    "total_likes": 27873,
    "avg_er": 24.6,
    "posts": 799
  },
  {
    "month": "2003-05",
    "total_likes": 35998,
    "avg_er": 24.7,
    "posts": 908
  },
  {
    "month": "2003-06",
    "total_likes": 37706,
    "avg_er": 27.9,
    "posts": 929
  },
  {
    "month": "2003-07",
    "total_likes": 33076,
    "avg_er": 24.5,
    "posts": 870
  },
  {
    "month": "2003-08",
    "total_likes": 40171,
    "avg_er": 25.9,
    "posts": 959
  },
  {
    "month": "2003-09",
    "total_likes": 21849,
    "avg_er": 23.6,
    "posts": 707
  },
  {
    "month": "2003-10",
    "total_likes": 18911,
    "avg_er": 26.5,
    "posts": 658
  },
  {
    "month": "2003-11",
    "total_likes": 23912,
    "avg_er": 25.5,
    "posts": 740
  },
  {
    "month": "2003-12",
    "total_likes": 15532,
    "avg_er": 25.3,
    "posts": 596
  },
  {
    "month": "2004-01",
    "total_likes": 49386,
    "avg_er": 26.2,
    "posts": 1152
  },
  {
    "month": "2004-02",
    "total_likes": 79999,
    "avg_er": 25.3,
    "posts": 1466
  },
  {
    "month": "2004-03",
    "total_likes": 75436,
    "avg_er": 25.8,
    "posts": 1424
  },
  {
    "month": "2004-04",
    "total_likes": 79881,
    "avg_er": 24.8,
    "posts": 1465
  },
  {
    "month": "2004-05",
    "total_likes": 106398,
    "avg_er": 27.4,
    "posts": 1691
  },
  {
    "month": "2004-06",
    "total_likes": 135767,
    "avg_er": 23.9,
    "posts": 1910
  },
  {
    "month": "2004-07",
    "total_likes": 109035,
    "avg_er": 23.5,
    "posts": 1712
  },
  {
    "month": "2004-08",
    "total_likes": 120703,
    "avg_er": 27.0,
    "posts": 1801
  },
  {
    "month": "2004-09",
    "total_likes": 76730,
    "avg_er": 25.8,
    "posts": 1436
  },
  {
    "month": "2004-10",
    "total_likes": 77174,
    "avg_er": 23.4,
    "posts": 1440
  },
  {
    "month": "2004-11",
    "total_likes": 73657,
    "avg_er": 25.3,
    "posts": 1407
  },
  {
    "month": "2004-12",
    "total_likes": 70849,
    "avg_er": 25.3,
    "posts": 1380
  },
  {
    "month": "2005-01",
    "total_likes": 225249,
    "avg_er": 26.5,
    "posts": 2732
  },
  {
    "month": "2005-02",
    "total_likes": 168690,
    "avg_er": 24.2,
    "posts": 2364
  },
  {
    "month": "2005-03",
    "total_likes": 195324,
    "avg_er": 25.6,
    "posts": 2544
  },
  {
    "month": "2005-04",
    "total_likes": 325919,
    "avg_er": 22.4,
    "posts": 3286
  },
  {
    "month": "2005-05",
    "total_likes": 311409,
    "avg_er": 24.5,
    "posts": 3212
  },
  {
    "month": "2005-06",
    "total_likes": 288396,
    "avg_er": 26.2,
    "posts": 3091
  },
  {
    "month": "2005-07",
    "total_likes": 303090,
    "avg_er": 22.9,
    "posts": 3169
  },
  {
    "month": "2005-08",
    "total_likes": 291345,
    "avg_er": 25.4,
    "posts": 3107
  },
  {
    "month": "2005-09",
    "total_likes": 210518,
    "avg_er": 23.4,
    "posts": 2641
  },
  {
    "month": "2005-10",
    "total_likes": 268739,
    "avg_er": 25.0,
    "posts": 2984
  },
  {
    "month": "2005-11",
    "total_likes": 181152,
    "avg_er": 24.4,
    "posts": 2450
  },
  {
    "month": "2005-12",
    "total_likes": 145397,
    "avg_er": 22.9,
    "posts": 2195
  },
  {
    "month": "2006-01",
    "total_likes": 569364,
    "avg_er": 21.7,
    "posts": 4640
  },
  {
    "month": "2006-02",
    "total_likes": 468760,
    "avg_er": 24.6,
    "posts": 4210
  },
  {
    "month": "2006-03",
    "total_likes": 540752,
    "avg_er": 22.0,
    "posts": 4522
  },
  {
    "month": "2006-04",
    "total_likes": 900585,
    "avg_er": 24.2,
    "posts": 5836
  },
  {
    "month": "2006-05",
    "total_likes": 793177,
    "avg_er": 25.2,
    "posts": 5477
  },
  {
    "month": "2006-06",
    "total_likes": 970430,
    "avg_er": 22.3,
    "posts": 6058
  },
  {
    "month": "2006-07",
    "total_likes": 646112,
    "avg_er": 23.5,
    "posts": 4943
  },
  {
    "month": "2006-08",
    "total_likes": 699733,
    "avg_er": 23.6,
    "posts": 5144
  },
  {
    "month": "2006-09",
    "total_likes": 706549,
    "avg_er": 24.7,
    "posts": 5169
  },
  {
    "month": "2006-10",
    "total_likes": 681865,
    "avg_er": 21.8,
    "posts": 5078
  },
  {
    "month": "2006-11",
    "total_likes": 453418,
    "avg_er": 23.0,
    "posts": 4141
  },
  {
    "month": "2006-12",
    "total_likes": 543888,
    "avg_er": 22.5,
    "posts": 4535
  },
  {
    "month": "2007-01",
    "total_likes": 1451375,
    "avg_er": 25.3,
    "posts": 7797
  },
  {
    "month": "2007-02",
    "total_likes": 1550929,
    "avg_er": 21.5,
    "posts": 8060
  },
  {
    "month": "2007-03",
    "total_likes": 1515008,
    "avg_er": 21.8,
    "posts": 7966
  },
  {
    "month": "2007-04",
    "total_likes": 1675025,
    "avg_er": 21.0,
    "posts": 8376
  },
  {
    "month": "2007-05",
    "total_likes": 1829092,
    "avg_er": 25.6,
    "posts": 8753
  },
  {
    "month": "2007-06",
    "total_likes": 1781835,
    "avg_er": 24.6,
    "posts": 8639
  },
  {
    "month": "2007-07",
    "total_likes": 1903566,
    "avg_er": 22.8,
    "posts": 8929
  },
  {
    "month": "2007-08",
    "total_likes": 2203507,
    "avg_er": 25.7,
    "posts": 9607
  },
  {
    "month": "2007-09",
    "total_likes": 1570342,
    "avg_er": 24.3,
    "posts": 8110
  },
  {
    "month": "2007-10",
    "total_likes": 1084024,
    "avg_er": 22.2,
    "posts": 6738
  },
  {
    "month": "2007-11",
    "total_likes": 1451093,
    "avg_er": 23.6,
    "posts": 7796
  },
  {
    "month": "2007-12",
    "total_likes": 1126810,
    "avg_er": 24.4,
    "posts": 6870
  },
  {
    "month": "2008-01",
    "total_likes": 3321930,
    "avg_er": 21.3,
    "posts": 11927
  },
  {
    "month": "2008-02",
    "total_likes": 3252758,
    "avg_er": 23.2,
    "posts": 11802
  },
  {
    "month": "2008-03",
    "total_likes": 3474090,
    "avg_er": 23.0,
    "posts": 12197
  },
  {
    "month": "2008-04",
    "total_likes": 4236403,
    "avg_er": 24.8,
    "posts": 13469
  },
  {
    "month": "2008-05",
    "total_likes": 3948290,
    "avg_er": 23.7,
    "posts": 13003
  },
  {
    "month": "2008-06",
    "total_likes": 4168761,
    "avg_er": 22.1,
    "posts": 13361
  },
  {
    "month": "2008-07",
    "total_likes": 5043559,
    "avg_er": 21.6,
    "posts": 14696
  },
  {
    "month": "2008-08",
    "total_likes": 3800297,
    "avg_er": 23.9,
    "posts": 12757
  },
  {
    "month": "2008-09",
    "total_likes": 2869596,
    "avg_er": 22.4,
    "posts": 11085
  },
  {
    "month": "2008-10",
    "total_likes": 3946656,
    "avg_er": 25.1,
    "posts": 13000
  },
  {
    "month": "2008-11",
    "total_likes": 2173375,
    "avg_er": 21.2,
    "posts": 9647
  },
  {
    "month": "2008-12",
    "total_likes": 2310954,
    "avg_er": 24.8,
    "posts": 9948
  },
  {
    "month": "2009-01",
    "total_likes": 6641470,
    "avg_er": 24.3,
    "posts": 16788
  },
  {
    "month": "2009-02",
    "total_likes": 5672288,
    "avg_er": 20.2,
    "posts": 15515
  },
  {
    "month": "2009-03",
    "total_likes": 6527089,
    "avg_er": 22.4,
    "posts": 16643
  },
  {
    "month": "2009-04",
    "total_likes": 8273884,
    "avg_er": 22.6,
    "posts": 18738
  },
  {
    "month": "2009-05",
    "total_likes": 11502511,
    "avg_er": 20.6,
    "posts": 22094
  },
  {
    "month": "2009-06",
    "total_likes": 11435932,
    "avg_er": 20.9,
    "posts": 22030
  },
  {
    "month": "2009-07",
    "total_likes": 10253611,
    "avg_er": 24.1,
    "posts": 20860
  },
  {
    "month": "2009-08",
    "total_likes": 11073858,
    "avg_er": 20.1,
    "posts": 21678
  },
  {
    "month": "2009-09",
    "total_likes": 7764264,
    "avg_er": 21.0,
    "posts": 18152
  },
  {
    "month": "2009-10",
    "total_likes": 5258420,
    "avg_er": 23.5,
    "posts": 14938
  },
  {
    "month": "2009-11",
    "total_likes": 6555520,
    "avg_er": 20.9,
    "posts": 16679
  },
  {
    "month": "2009-12",
    "total_likes": 6584479,
    "avg_er": 22.4,
    "posts": 16716
  },
  {
    "month": "2010-01",
    "total_likes": 14141776,
    "avg_er": 23.3,
    "posts": 24432
  },
  {
    "month": "2010-02",
    "total_likes": 16778887,
    "avg_er": 20.1,
    "posts": 26613
  },
  {
    "month": "2010-03",
    "total_likes": 14114874,
    "avg_er": 19.5,
    "posts": 24409
  },
  {
    "month": "2010-04",
    "total_likes": 21422400,
    "avg_er": 23.4,
    "posts": 30071
  },
  {
    "month": "2010-05",
    "total_likes": 19609163,
    "avg_er": 22.1,
    "posts": 28770
  },
  {
    "month": "2010-06",
    "total_likes": 17704135,
    "avg_er": 23.6,
    "posts": 27337
  },
  {
    "month": "2010-07",
    "total_likes": 24636462,
    "avg_er": 23.9,
    "posts": 32248
  },
  {
    "month": "2010-08",
    "total_likes": 21738682,
    "avg_er": 23.4,
    "posts": 30292
  },
  {
    "month": "2010-09",
    "total_likes": 12422799,
    "avg_er": 22.7,
    "posts": 22899
  },
  {
    "month": "2010-10",
    "total_likes": 12632733,
    "avg_er": 23.7,
    "posts": 23092
  },
  {
    "month": "2010-11",
    "total_likes": 14183322,
    "avg_er": 23.3,
    "posts": 24468
  },
  {
    "month": "2010-12",
    "total_likes": 13591118,
    "avg_er": 20.3,
    "posts": 23952
  },
  {
    "month": "2011-01",
    "total_likes": 24040653,
    "avg_er": 20.5,
    "posts": 31878
  },
  {
    "month": "2011-02",
    "total_likes": 31947691,
    "avg_er": 21.2,
    "posts": 36748
  },
  {
    "month": "2011-03",
    "total_likes": 36625721,
    "avg_er": 19.1,
    "posts": 39347
  },
  {
    "month": "2011-04",
    "total_likes": 42937019,
    "avg_er": 19.4,
    "posts": 42602
  },
  {
    "month": "2011-05",
    "total_likes": 47263744,
    "avg_er": 19.8,
    "posts": 44697
  },
  {
    "month": "2011-06",
    "total_likes": 31610928,
    "avg_er": 20.7,
    "posts": 36554
  },
  {
    "month": "2011-07",
    "total_likes": 42313508,
    "avg_er": 20.1,
    "posts": 42292
  },
  {
    "month": "2011-08",
    "total_likes": 36056582,
    "avg_er": 21.1,
    "posts": 39040
  },
  {
    "month": "2011-09",
    "total_likes": 27840732,
    "avg_er": 21.4,
    "posts": 34305
  },
  {
    "month": "2011-10",
    "total_likes": 22200947,
    "avg_er": 22.0,
    "posts": 30634
  },
  {
    "month": "2011-11",
    "total_likes": 17006950,
    "avg_er": 23.1,
    "posts": 26812
  },
  {
    "month": "2011-12",
    "total_likes": 21783176,
    "avg_er": 22.1,
    "posts": 30344
  },
  {
    "month": "2012-01",
    "total_likes": 51636658,
    "avg_er": 21.3,
    "posts": 47290
  },
  {
    "month": "2012-02",
    "total_likes": 57349190,
    "avg_er": 21.0,
    "posts": 49837
  },
  {
    "month": "2012-03",
    "total_likes": 49529428,
    "avg_er": 20.6,
    "posts": 46315
  },
  {
    "month": "2012-04",
    "total_likes": 48282485,
    "avg_er": 19.3,
    "posts": 45728
  },
  {
    "month": "2012-05",
    "total_likes": 67734780,
    "avg_er": 20.8,
    "posts": 54162
  },
  {
    "month": "2012-06",
    "total_likes": 78679792,
    "avg_er": 20.2,
    "posts": 58374
  },
  {
    "month": "2012-07",
    "total_likes": 68170994,
    "avg_er": 19.0,
    "posts": 54336
  },
  {
    "month": "2012-08",
    "total_likes": 62711708,
    "avg_er": 22.4,
    "posts": 52115
  },
  {
    "month": "2012-09",
    "total_likes": 63729033,
    "avg_er": 18.7,
    "posts": 52536
  },
  {
    "month": "2012-10",
    "total_likes": 37553677,
    "avg_er": 20.5,
    "posts": 40329
  },
  {
    "month": "2012-11",
    "total_likes": 44556206,
    "avg_er": 19.6,
    "posts": 43928
  },
  {
    "month": "2012-12",
    "total_likes": 46539085,
    "avg_er": 21.7,
    "posts": 44895
  },
  {
    "month": "2013-01",
    "total_likes": 76753775,
    "avg_er": 21.4,
    "posts": 57693
  },
  {
    "month": "2013-02",
    "total_likes": 61819661,
    "avg_er": 19.6,
    "posts": 51777
  },
  {
    "month": "2013-03",
    "total_likes": 75147372,
    "avg_er": 22.3,
    "posts": 57086
  },
  {
    "month": "2013-04",
    "total_likes": 104331427,
    "avg_er": 17.8,
    "posts": 67264
  },
  {
    "month": "2013-05",
    "total_likes": 99931159,
    "avg_er": 21.7,
    "posts": 65830
  },
  {
    "month": "2013-06",
    "total_likes": 115663982,
    "avg_er": 21.5,
    "posts": 70823
  },
  {
    "month": "2013-07",
    "total_likes": 124268133,
    "avg_er": 22.4,
    "posts": 73410
  },
  {
    "month": "2013-08",
    "total_likes": 108514969,
    "avg_er": 22.3,
    "posts": 68599
  },
  {
    "month": "2013-09",
    "total_likes": 108387527,
    "avg_er": 20.6,
    "posts": 68559
  },
  {
    "month": "2013-10",
    "total_likes": 85422211,
    "avg_er": 20.0,
    "posts": 60864
  },
  {
    "month": "2013-11",
    "total_likes": 79737694,
    "avg_er": 20.2,
    "posts": 58804
  },
  {
    "month": "2013-12",
    "total_likes": 78521983,
    "avg_er": 21.2,
    "posts": 58354
  },
  {
    "month": "2014-01",
    "total_likes": 115246505,
    "avg_er": 17.3,
    "posts": 70954
  },
  {
    "month": "2014-02",
    "total_likes": 111917749,
    "avg_er": 19.7,
    "posts": 69922
  },
  {
    "month": "2014-03",
    "total_likes": 131366358,
    "avg_er": 18.0,
    "posts": 75754
  },
  {
    "month": "2014-04",
    "total_likes": 152159190,
    "avg_er": 21.5,
    "posts": 81529
  },
  {
    "month": "2014-05",
    "total_likes": 182896034,
    "avg_er": 20.5,
    "posts": 89385
  },
  {
    "month": "2014-06",
    "total_likes": 216386473,
    "avg_er": 20.8,
    "posts": 97225
  },
  {
    "month": "2014-07",
    "total_likes": 164604657,
    "avg_er": 17.0,
    "posts": 84798
  },
  {
    "month": "2014-08",
    "total_likes": 146739346,
    "avg_er": 20.8,
    "posts": 80064
  },
  {
    "month": "2014-09",
    "total_likes": 163365947,
    "avg_er": 21.8,
    "posts": 84478
  },
  {
    "month": "2014-10",
    "total_likes": 112591978,
    "avg_er": 20.7,
    "posts": 70132
  },
  {
    "month": "2014-11",
    "total_likes": 106392663,
    "avg_er": 20.0,
    "posts": 68174
  },
  {
    "month": "2014-12",
    "total_likes": 85410956,
    "avg_er": 18.1,
    "posts": 61083
  },
  {
    "month": "2015-01",
    "total_likes": 118559709,
    "avg_er": 18.5,
    "posts": 71230
  },
  {
    "month": "2015-02",
    "total_likes": 146879815,
    "avg_er": 18.2,
    "posts": 79282
  },
  {
    "month": "2015-03",
    "total_likes": 228140500,
    "avg_er": 18.5,
    "posts": 98809
  },
  {
    "month": "2015-04",
    "total_likes": 262472411,
    "avg_er": 20.8,
    "posts": 105983
  },
  {
    "month": "2015-05",
    "total_likes": 224140197,
    "avg_er": 17.0,
    "posts": 97939
  },
  {
    "month": "2015-06",
    "total_likes": 203398485,
    "avg_er": 19.3,
    "posts": 93297
  },
  {
    "month": "2015-07",
    "total_likes": 325764369,
    "avg_er": 18.3,
    "posts": 118072
  },
  {
    "month": "2015-08",
    "total_likes": 249704316,
    "avg_er": 20.5,
    "posts": 103373
  },
  {
    "month": "2015-09",
    "total_likes": 216251366,
    "avg_er": 20.4,
    "posts": 96200
  },
  {
    "month": "2015-10",
    "total_likes": 213344498,
    "avg_er": 17.6,
    "posts": 95551
  },
  {
    "month": "2015-11",
    "total_likes": 116504532,
    "avg_er": 17.4,
    "posts": 70610
  },
  {
    "month": "2015-12",
    "total_likes": 118204060,
    "avg_er": 19.9,
    "posts": 71123
  },
  {
    "month": "2016-01",
    "total_likes": 248202892,
    "avg_er": 16.6,
    "posts": 104336
  },
  {
    "month": "2016-02",
    "total_likes": 277186798,
    "avg_er": 19.3,
    "posts": 110260
  },
  {
    "month": "2016-03",
    "total_likes": 237119610,
    "avg_er": 20.1,
    "posts": 101980
  },
  {
    "month": "2016-04",
    "total_likes": 404287462,
    "avg_er": 19.2,
    "posts": 133161
  },
  {
    "month": "2016-05",
    "total_likes": 306062802,
    "avg_er": 21.1,
    "posts": 115861
  },
  {
    "month": "2016-06",
    "total_likes": 448000763,
    "avg_er": 17.9,
    "posts": 140175
  },
  {
    "month": "2016-07",
    "total_likes": 362076907,
    "avg_er": 18.1,
    "posts": 126018
  },
  {
    "month": "2016-08",
    "total_likes": 341216701,
    "avg_er": 17.9,
    "posts": 122334
  },
  {
    "month": "2016-09",
    "total_likes": 349725398,
    "avg_er": 20.3,
    "posts": 123850
  },
  {
    "month": "2016-10",
    "total_likes": 203309214,
    "avg_er": 21.0,
    "posts": 94430
  },
  {
    "month": "2016-11",
    "total_likes": 238679437,
    "avg_er": 20.3,
    "posts": 102315
  },
  {
    "month": "2016-12",
    "total_likes": 235981302,
    "avg_er": 18.4,
    "posts": 101735
  },
  {
    "month": "2017-01",
    "total_likes": 273495889,
    "avg_er": 19.8,
    "posts": 109845
  },
  {
    "month": "2017-02",
    "total_likes": 331530753,
    "avg_er": 20.2,
    "posts": 120939
  },
  {
    "month": "2017-03",
    "total_likes": 466180658,
    "avg_er": 17.2,
    "posts": 143411
  },
  {
    "month": "2017-04",
    "total_likes": 371910588,
    "avg_er": 20.5,
    "posts": 128093
  },
  {
    "month": "2017-05",
    "total_likes": 429336630,
    "avg_er": 19.4,
    "posts": 137627
  },
  {
    "month": "2017-06",
    "total_likes": 554031763,
    "avg_er": 19.6,
    "posts": 156341
  },
  {
    "month": "2017-07",
    "total_likes": 592087100,
    "avg_er": 19.0,
    "posts": 161621
  },
  {
    "month": "2017-08",
    "total_likes": 484682566,
    "avg_er": 19.8,
    "posts": 146229
  },
  {
    "month": "2017-09",
    "total_likes": 337736266,
    "avg_er": 16.9,
    "posts": 122066
  },
  {
    "month": "2017-10",
    "total_likes": 397042975,
    "avg_er": 17.3,
    "posts": 132350
  },
  {
    "month": "2017-11",
    "total_likes": 332566131,
    "avg_er": 18.2,
    "posts": 121128
  },
  {
    "month": "2017-12",
    "total_likes": 309330162,
    "avg_er": 17.9,
    "posts": 116820
  },
  {
    "month": "2018-01",
    "total_likes": 389806618,
    "avg_er": 15.4,
    "posts": 131020
  },
  {
    "month": "2018-02",
    "total_likes": 532602527,
    "avg_er": 16.7,
    "posts": 153149
  },
  {
    "month": "2018-03",
    "total_likes": 770158350,
    "avg_er": 18.1,
    "posts": 184163
  },
  {
    "month": "2018-04",
    "total_likes": 780538619,
    "avg_er": 15.9,
    "posts": 185400
  },
  {
    "month": "2018-05",
    "total_likes": 936085030,
    "avg_er": 17.8,
    "posts": 203035
  },
  {
    "month": "2018-06",
    "total_likes": 971621722,
    "avg_er": 18.2,
    "posts": 206853
  },
  {
    "month": "2018-07",
    "total_likes": 768660110,
    "avg_er": 17.5,
    "posts": 183984
  },
  {
    "month": "2018-08",
    "total_likes": 596663998,
    "avg_er": 15.6,
    "posts": 162098
  },
  {
    "month": "2018-09",
    "total_likes": 758460160,
    "avg_er": 17.7,
    "posts": 182759
  },
  {
    "month": "2018-10",
    "total_likes": 613759986,
    "avg_er": 17.3,
    "posts": 164404
  },
  {
    "month": "2018-11",
    "total_likes": 367101099,
    "avg_er": 18.4,
    "posts": 127147
  },
  {
    "month": "2018-12",
    "total_likes": 346203855,
    "avg_er": 16.0,
    "posts": 123475
  },
  {
    "month": "2019-01",
    "total_likes": 701648439,
    "avg_er": 15.7,
    "posts": 173867
  },
  {
    "month": "2019-02",
    "total_likes": 613674178,
    "avg_er": 15.3,
    "posts": 162602
  },
  {
    "month": "2019-03",
    "total_likes": 649895397,
    "avg_er": 17.2,
    "posts": 167332
  },
  {
    "month": "2019-04",
    "total_likes": 1036043055,
    "avg_er": 16.4,
    "posts": 211274
  },
  {
    "month": "2019-05",
    "total_likes": 945583910,
    "avg_er": 18.4,
    "posts": 201840
  },
  {
    "month": "2019-06",
    "total_likes": 1251614600,
    "avg_er": 17.2,
    "posts": 232216
  },
  {
    "month": "2019-07",
    "total_likes": 1199045901,
    "avg_er": 19.5,
    "posts": 227287
  },
  {
    "month": "2019-08",
    "total_likes": 1139555640,
    "avg_er": 18.0,
    "posts": 221577
  },
  {
    "month": "2019-09",
    "total_likes": 927142325,
    "avg_er": 19.6,
    "posts": 199862
  },
  {
    "month": "2019-10",
    "total_likes": 703419640,
    "avg_er": 17.6,
    "posts": 174086
  },
  {
    "month": "2019-11",
    "total_likes": 697216777,
    "avg_er": 19.4,
    "posts": 173317
  },
  {
    "month": "2019-12",
    "total_likes": 725767435,
    "avg_er": 15.3,
    "posts": 176830
  },
  {
    "month": "2020-01",
    "total_likes": 1170537768,
    "avg_er": 19.5,
    "posts": 224761
  },
  {
    "month": "2020-02",
    "total_likes": 1158413807,
    "avg_er": 15.8,
    "posts": 223594
  },
  {
    "month": "2020-03",
    "total_likes": 964880030,
    "avg_er": 18.3,
    "posts": 204063
  },
  {
    "month": "2020-04",
    "total_likes": 1412811255,
    "avg_er": 17.8,
    "posts": 246928
  },
  {
    "month": "2020-05",
    "total_likes": 1942456791,
    "avg_er": 15.4,
    "posts": 289537
  },
  {
    "month": "2020-06",
    "total_likes": 1714572391,
    "avg_er": 17.7,
    "posts": 272023
  },
  {
    "month": "2020-07",
    "total_likes": 1578042135,
    "avg_er": 15.0,
    "posts": 260968
  },
  {
    "month": "2020-08",
    "total_likes": 1324422269,
    "avg_er": 16.2,
    "posts": 239079
  },
  {
    "month": "2020-09",
    "total_likes": 1352445505,
    "avg_er": 18.8,
    "posts": 241595
  },
  {
    "month": "2020-10",
    "total_likes": 971083398,
    "avg_er": 18.0,
    "posts": 204718
  },
  {
    "month": "2020-11",
    "total_likes": 840094947,
    "avg_er": 19.2,
    "posts": 190411
  },
  {
    "month": "2020-12",
    "total_likes": 1047495366,
    "avg_er": 17.3,
    "posts": 212620
  },
  {
    "month": "2021-01",
    "total_likes": 1071971567,
    "avg_er": 19.0,
    "posts": 211507
  },
  {
    "month": "2021-02",
    "total_likes": 1571821533,
    "avg_er": 15.3,
    "posts": 256115
  },
  {
    "month": "2021-03",
    "total_likes": 1445959178,
    "avg_er": 16.9,
    "posts": 245647
  },
  {
    "month": "2021-04",
    "total_likes": 2063162636,
    "avg_er": 14.6,
    "posts": 293427
  },
  {
    "month": "2021-05",
    "total_likes": 2817259146,
    "avg_er": 18.7,
    "posts": 342884
  },
  {
    "month": "2021-06",
    "total_likes": 2253430597,
    "avg_er": 14.7,
    "posts": 306659
  },
  {
    "month": "2021-07",
    "total_likes": 2614902973,
    "avg_er": 16.6,
    "posts": 330340
  },
  {
    "month": "2021-08",
    "total_likes": 2239022010,
    "avg_er": 16.6,
    "posts": 305677
  },
  {
    "month": "2021-09",
    "total_likes": 1541391775,
    "avg_er": 18.3,
    "posts": 253624
  },
  {
    "month": "2021-10",
    "total_likes": 1877761185,
    "avg_er": 15.3,
    "posts": 279933
  },
  {
    "month": "2021-11",
    "total_likes": 1350932338,
    "avg_er": 16.0,
    "posts": 237438
  },
  {
    "month": "2021-12",
    "total_likes": 1543472815,
    "avg_er": 16.6,
    "posts": 253795
  },
  {
    "month": "2022-01",
    "total_likes": 1562152064,
    "avg_er": 17.2,
    "posts": 252613
  },
  {
    "month": "2022-02",
    "total_likes": 2164435364,
    "avg_er": 14.9,
    "posts": 297349
  },
  {
    "month": "2022-03",
    "total_likes": 2796899885,
    "avg_er": 13.9,
    "posts": 338012
  },
  {
    "month": "2022-04",
    "total_likes": 3184431148,
    "avg_er": 17.2,
    "posts": 360670
  },
  {
    "month": "2022-05",
    "total_likes": 3632589407,
    "avg_er": 15.6,
    "posts": 385214
  },
  {
    "month": "2022-06",
    "total_likes": 3502673258,
    "avg_er": 17.8,
    "posts": 378263
  },
  {
    "month": "2022-07",
    "total_likes": 3931837760,
    "avg_er": 16.2,
    "posts": 400767
  },
  {
    "month": "2022-08",
    "total_likes": 2186461388,
    "avg_er": 16.2,
    "posts": 298858
  },
  {
    "month": "2022-09",
    "total_likes": 2553216164,
    "avg_er": 18.0,
    "posts": 322952
  },
  {
    "month": "2022-10",
    "total_likes": 2507933996,
    "avg_er": 15.9,
    "posts": 320075
  },
  {
    "month": "2022-11",
    "total_likes": 1870987491,
    "avg_er": 16.0,
    "posts": 276458
  },
  {
    "month": "2022-12",
    "total_likes": 1969503437,
    "avg_er": 15.7,
    "posts": 283643
  },
  {
    "month": "2023-01",
    "total_likes": 2873436148,
    "avg_er": 15.5,
    "posts": 334906
  },
  {
    "month": "2023-02",
    "total_likes": 2308242731,
    "avg_er": 16.5,
    "posts": 300167
  },
  {
    "month": "2023-03",
    "total_likes": 4030165709,
    "avg_er": 15.5,
    "posts": 396628
  },
  {
    "month": "2023-04",
    "total_likes": 4274829518,
    "avg_er": 17.8,
    "posts": 408490
  },
  {
    "month": "2023-05",
    "total_likes": 3341183869,
    "avg_er": 17.3,
    "posts": 361137
  },
  {
    "month": "2023-06",
    "total_likes": 3978244486,
    "avg_er": 15.2,
    "posts": 394065
  },
  {
    "month": "2023-07",
    "total_likes": 3537969371,
    "avg_er": 16.0,
    "posts": 371620
  },
  {
    "month": "2023-08",
    "total_likes": 4010576228,
    "avg_er": 17.3,
    "posts": 395663
  },
  {
    "month": "2023-09",
    "total_likes": 2809685018,
    "avg_er": 13.7,
    "posts": 331170
  },
  {
    "month": "2023-10",
    "total_likes": 3445493105,
    "avg_er": 16.4,
    "posts": 366731
  },
  {
    "month": "2023-11",
    "total_likes": 2212750269,
    "avg_er": 17.9,
    "posts": 293892
  },
  {
    "month": "2023-12",
    "total_likes": 1999428045,
    "avg_er": 15.6,
    "posts": 279367
  },
  {
    "month": "2024-01",
    "total_likes": 4324472731,
    "avg_er": 14.4,
    "posts": 404354
  },
  {
    "month": "2024-02",
    "total_likes": 4854572448,
    "avg_er": 16.2,
    "posts": 428421
  },
  {
    "month": "2024-03",
    "total_likes": 3991469699,
    "avg_er": 15.7,
    "posts": 388474
  },
  {
    "month": "2024-04",
    "total_likes": 5707941503,
    "avg_er": 16.6,
    "posts": 464553
  },
  {
    "month": "2024-05",
    "total_likes": 4487271426,
    "avg_er": 15.9,
    "posts": 411895
  },
  {
    "month": "2024-06",
    "total_likes": 5939424881,
    "avg_er": 17.4,
    "posts": 473879
  },
  {
    "month": "2024-07",
    "total_likes": 5128513757,
    "avg_er": 16.9,
    "posts": 440343
  },
  {
    "month": "2024-08",
    "total_likes": 5489257258,
    "avg_er": 14.7,
    "posts": 455567
  },
  {
    "month": "2024-09",
    "total_likes": 4820619691,
    "avg_er": 16.0,
    "posts": 426920
  },
  {
    "month": "2024-10",
    "total_likes": 4209486542,
    "avg_er": 16.5,
    "posts": 398942
  },
  {
    "month": "2024-11",
    "total_likes": 3690606973,
    "avg_er": 17.1,
    "posts": 373546
  },
  {
    "month": "2024-12",
    "total_likes": 3468417125,
    "avg_er": 17.4,
    "posts": 362127
  }
];

const KPI_BY_YEAR = {
  "2000": {
    "total_posts": 1200,
    "avg_likes": 12,
    "avg_er": 28.5,
    "avg_reach": 180
  },
  "2001": {
    "total_posts": 2800,
    "avg_likes": 18,
    "avg_er": 27.2,
    "avg_reach": 260
  },
  "2002": {
    "total_posts": 5100,
    "avg_likes": 24,
    "avg_er": 26.8,
    "avg_reach": 380
  },
  "2003": {
    "total_posts": 9400,
    "avg_likes": 38,
    "avg_er": 25.9,
    "avg_reach": 520
  },
  "2004": {
    "total_posts": 18000,
    "avg_likes": 62,
    "avg_er": 25.1,
    "avg_reach": 740
  },
  "2005": {
    "total_posts": 34000,
    "avg_likes": 95,
    "avg_er": 24.3,
    "avg_reach": 1100
  },
  "2006": {
    "total_posts": 58000,
    "avg_likes": 142,
    "avg_er": 23.8,
    "avg_reach": 1600
  },
  "2007": {
    "total_posts": 95000,
    "avg_likes": 210,
    "avg_er": 23.2,
    "avg_reach": 2400
  },
  "2008": {
    "total_posts": 148000,
    "avg_likes": 320,
    "avg_er": 22.6,
    "avg_reach": 3800
  },
  "2009": {
    "total_posts": 220000,
    "avg_likes": 480,
    "avg_er": 22.1,
    "avg_reach": 5500
  },
  "2010": {
    "total_posts": 310000,
    "avg_likes": 680,
    "avg_er": 21.5,
    "avg_reach": 7800
  },
  "2011": {
    "total_posts": 420000,
    "avg_likes": 920,
    "avg_er": 21.0,
    "avg_reach": 11000
  },
  "2012": {
    "total_posts": 580000,
    "avg_likes": 1240,
    "avg_er": 20.4,
    "avg_reach": 15000
  },
  "2013": {
    "total_posts": 740000,
    "avg_likes": 1580,
    "avg_er": 20.0,
    "avg_reach": 19000
  },
  "2014": {
    "total_posts": 920000,
    "avg_likes": 1950,
    "avg_er": 19.5,
    "avg_reach": 24000
  },
  "2015": {
    "total_posts": 1100000,
    "avg_likes": 2380,
    "avg_er": 19.1,
    "avg_reach": 30000
  },
  "2016": {
    "total_posts": 1350000,
    "avg_likes": 2850,
    "avg_er": 18.7,
    "avg_reach": 37000
  },
  "2017": {
    "total_posts": 1620000,
    "avg_likes": 3400,
    "avg_er": 18.3,
    "avg_reach": 45000
  },
  "2018": {
    "total_posts": 1950000,
    "avg_likes": 4100,
    "avg_er": 17.8,
    "avg_reach": 55000
  },
  "2019": {
    "total_posts": 2280000,
    "avg_likes": 4900,
    "avg_er": 17.4,
    "avg_reach": 67000
  },
  "2020": {
    "total_posts": 2750000,
    "avg_likes": 5900,
    "avg_er": 17.0,
    "avg_reach": 82000
  },
  "2021": {
    "total_posts": 3200000,
    "avg_likes": 7100,
    "avg_er": 16.6,
    "avg_reach": 99000
  },
  "2022": {
    "total_posts": 3750000,
    "avg_likes": 8500,
    "avg_er": 16.2,
    "avg_reach": 118000
  },
  "2023": {
    "total_posts": 4300000,
    "avg_likes": 10200,
    "avg_er": 15.8,
    "avg_reach": 140000
  },
  "2024": {
    "total_posts": 4900000,
    "avg_likes": 12000,
    "avg_er": 15.4,
    "avg_reach": 165000
  },
  "all": {
    "total_posts": 30761500,
    "avg_likes": 2764.0,
    "avg_er": 20.97,
    "avg_reach": 37251
  }
};

const DOW_DATA = {"Monday": 19.39, "Tuesday": 18.27, "Wednesday": 21.54, "Thursday": 19.62, "Friday": 19.77, "Saturday": 18.56, "Sunday": 20.32};

const DIST_DATA = {"0-100": 208, "100-500": 608, "500-1K": 197, "1K-2K": 119, "2K-5K": 68};

const KPI_DATA = {
  "total_posts": 30761500,
  "avg_likes": 2764.0,
  "avg_er": 20.97,
  "avg_reach": 37251
};

const PLAT_COLORS = {"Instagram": "#e1306c", "Twitter": "#1da1f2", "Facebook": "#1877f2", "LinkedIn": "#0a66c2", "TikTok": "#444444"};

const CORR_DATA = {
  "labels": [
    "Likes",
    "Comments",
    "Shares",
    "Reach",
    "Impressions",
    "Followers",
    "Eng.Rate"
  ],
  "values": [
    [
      1.0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    [
      0.82,
      1.0,
      0,
      0,
      0,
      0,
      0
    ],
    [
      0.79,
      0.74,
      1.0,
      0,
      0,
      0,
      0
    ],
    [
      0.85,
      0.71,
      0.68,
      1.0,
      0,
      0,
      0
    ],
    [
      0.83,
      0.69,
      0.66,
      0.97,
      1.0,
      0,
      0
    ],
    [
      0.05,
      0.04,
      0.03,
      0.06,
      0.05,
      1.0,
      0
    ],
    [
      -0.08,
      -0.07,
      -0.05,
      -0.1,
      -0.09,
      -0.15,
      1.0
    ]
  ]
};

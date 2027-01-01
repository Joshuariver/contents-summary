const BOARDS = [{"id": "UCrXsxGNxToYFOgmTeq6RfsQ", "name": "돈의 거울", "count": 1, "color": 0, "group": "channel"}, {"id": "UCrDwWp7EBBv4NwvScIpBDOA", "name": "Anthropic", "count": 2, "color": 1, "group": "channel"}, {"id": "UCdKG2JnvPu6mY1NDXYFfN0g", "name": "Stanford University School of Engineering", "count": 2, "color": 2, "group": "channel"}, {"id": "UC28Bfe6k3gK6kSK045261dQ", "name": "휴플로우스튜디오 Hueflow Studio", "count": 1, "color": 3, "group": "channel"}, {"id": "UC0WxGJnTB_04ViIrxPvFRmg", "name": "메이커 에반 | Maker Evan", "count": 1, "color": 4, "group": "channel"}, {"id": "UCYhXmcP7xSyGd5RFe15YJOg", "name": "パソコン博士TAIKI", "count": 1, "color": 5, "group": "channel"}, {"id": "UCiq1FIgtEK7LRAOB1JXTPig", "name": "Silicon Valley Girl", "count": 1, "color": 6, "group": "channel"}, {"id": "UCfFEE8vgtFJITrQuLQFgucA", "name": "Zachary Huang", "count": 4, "color": 7, "group": "channel"}, {"id": "UCwwEoblY3HEXs8bs3hoOn0A", "name": "희야기 | HeeChan", "count": 3, "color": 0, "group": "channel"}, {"id": "UCzLEg_ekrLbKa-HZS85qy_A", "name": "Forest of Wisdom", "count": 1, "color": 1, "group": "channel"}, {"id": "UChlgI3UHCOnwUGzWzbJ3H5w", "name": "YTN", "count": 18, "color": 2, "group": "channel"}, {"id": "UCQMqUlg362Hhar_iCZ9tcjQ", "name": "McKinsey & Company", "count": 2, "color": 3, "group": "channel"}, {"id": "UCoQBJMzcwmXrRSHBFAlTsIw", "name": "FNNプライムオンライン", "count": 1, "color": 4, "group": "channel"}, {"id": "UC895rbZX2iXLTDfji7W4PfA", "name": "Tech Bridge", "count": 14, "color": 5, "group": "channel"}, {"id": "UC3pfEoxaRDT6hvZZjpHu7Tg", "name": "EconomyReader", "count": 1, "color": 6, "group": "channel"}, {"id": "UCqUD-xsJEB8N8HbsFsiHrkg", "name": "논준모연구소", "count": 2, "color": 7, "group": "channel"}, {"id": "UCv2LZPw6RLarePE9oGLsAoA", "name": "엥지유니버스 | 로봇 엔지니어", "count": 1, "color": 0, "group": "channel"}, {"id": "UCsJ6RuBiTVWRX156FVbeaGg", "name": "슈카월드", "count": 20, "color": 1, "group": "channel"}, {"id": "UCHS8lbtdABec2KxMYlx9a8A", "name": "디렉터스AI", "count": 3, "color": 2, "group": "channel"}, {"id": "UCwI-JbGNsojunnHbFAc0M4Q", "name": "ARTE", "count": 2, "color": 3, "group": "channel"}, {"id": "UCcQTRi69dsVYHN3exePtZ1A", "name": "KBS News", "count": 4, "color": 4, "group": "channel"}, {"id": "github", "name": "GitHub", "count": 1, "color": 5, "group": "web"}, {"id": "UCF4Wxdo3inmxP-Y59wXDsFw", "name": "MBCNEWS", "count": 14, "color": 6, "group": "channel"}, {"id": "UCLBLoecRuMN9vgLwWLUjLSg", "name": "아는개발자", "count": 1, "color": 7, "group": "channel"}, {"id": "UC3xfbCMLCw1Hh4dWop3XtHg", "name": "Posit PBC", "count": 1, "color": 0, "group": "channel"}, {"id": "UCkinYTS9IHqOEwR1Sze2JTw", "name": "SBS 뉴스", "count": 13, "color": 1, "group": "channel"}, {"id": "UCgheNMc3gGHLsT-RISdCzDQ", "name": "세바시 강연 Sebasi Talk", "count": 1, "color": 2, "group": "channel"}, {"id": "UCA_hgsFzmynpv1zkvA5A7jA", "name": "지식인사이드", "count": 1, "color": 3, "group": "channel"}, {"id": "UC79Gv3mYp6zKiSwYemEik9A", "name": "DataCamp", "count": 1, "color": 4, "group": "channel"}, {"id": "web", "name": "웹 아티클", "count": 1, "color": 5, "group": "web"}, {"id": "UCRA5hbjN2NDxzNxXZkOAmKg", "name": "전주MBC News", "count": 1, "color": 6, "group": "channel"}, {"id": "UCKF4pOJnNoH9RIpzKC-6XyQ", "name": "The Old Seller", "count": 1, "color": 7, "group": "channel"}, {"id": "UCsU-I-vHLiaMfV_ceaYz5rQ", "name": "JTBC News", "count": 10, "color": 0, "group": "channel"}, {"id": "UCH29moTCRS9wYjH9V1j_NFA", "name": "GTM Studio by SBI", "count": 7, "color": 1, "group": "channel"}, {"id": "UCU9Z1eLsDa_meEfsmx-Ys0w", "name": "Wharton School", "count": 1, "color": 2, "group": "channel"}, {"id": "UCfq4V1DAuaojnr2ryvWNysw", "name": "Channel A News (Korea)", "count": 1, "color": 3, "group": "channel"}, {"id": "UCGfK2k6fq4S9agJ82GG86cg", "name": "Normaltic Place", "count": 1, "color": 4, "group": "channel"}, {"id": "UCXZCJLdBC09xxGZ6gcdrc6A", "name": "OpenAI", "count": 3, "color": 5, "group": "channel"}, {"id": "UCAuUUnT6oDeKwE6v1NGQxug", "name": "TED", "count": 4, "color": 6, "group": "channel"}, {"id": "UCo3hYKWIB0PqezNK0w2rJzQ", "name": "김진의 투자캠프", "count": 5, "color": 7, "group": "channel"}, {"id": "UCoCvTlU0KpNYwnMIgs7MPrA", "name": "보다 BODA", "count": 1, "color": 0, "group": "channel"}, {"id": "UCBa5G_ESCn8Yd4vw5U-gIcg", "name": "Stanford Online", "count": 29, "color": 1, "group": "channel"}, {"id": "UC6VbqOLKkdDhdtnhuTYPKxA", "name": "실밸개발자", "count": 1, "color": 2, "group": "channel"}, {"id": "UCcIXc5mJsHVYTZR1maL5l9w", "name": "DeepLearningAI", "count": 1, "color": 3, "group": "channel"}, {"id": "UCswG6FSbgZjbWtdf_hMLaow", "name": "Matt Pocock", "count": 23, "color": 4, "group": "channel"}, {"id": "UCNImWEYAgu5Grt-akdtBQeA", "name": "Aleks Gornik", "count": 1, "color": 5, "group": "channel"}, {"id": "UCRRT4H6ldN75kNWreYYcg1w", "name": "망고이슈", "count": 1, "color": 6, "group": "channel"}, {"id": "UC__zoQSleSVci-tlhkCYaEg", "name": "Hayk Simonyan", "count": 1, "color": 7, "group": "channel"}, {"id": "UCGp4UBwpTNegd_4nCpuBcow", "name": "JetBrains", "count": 2, "color": 0, "group": "channel"}, {"id": "UCFCtZJTuJhE18k8IXwmXTYQ", "name": "EBS Documentary", "count": 5, "color": 1, "group": "channel"}, {"id": "UC0EweXMQqvbiTPYLXY0WFzA", "name": "만나 미디어교회", "count": 1, "color": 2, "group": "channel"}, {"id": "UCowbfOj8HKvTeL6KGIt2waw", "name": "페이퍼로지", "count": 2, "color": 3, "group": "channel"}, {"id": "UCi1hLu811KJHTiKWZmSQx8g", "name": "책한민국", "count": 12, "color": 4, "group": "channel"}, {"id": "UCnYulHjGEBA6Y0iTEh7Ss0w", "name": "민구책방", "count": 1, "color": 5, "group": "channel"}, {"id": "UCSHZKyawb77ixDdsGog4iWA", "name": "Lex Fridman", "count": 1, "color": 6, "group": "channel"}, {"id": "r-bloggers", "name": "R-bloggers", "count": 5, "color": 7, "group": "web"}, {"id": "UCcyY51NBozNbM2zA9cJT8qg", "name": "청년내일", "count": 2, "color": 0, "group": "channel"}, {"id": "UCCFb-FT1CfBTQriXCiZMbPQ", "name": "한국경제신문", "count": 1, "color": 1, "group": "channel"}, {"id": "UCq7af5lj-gUy1qeN9DlNI9g", "name": "뉴스핌TV", "count": 1, "color": 2, "group": "channel"}, {"id": "UC9HNi_aAXBgpI2zhibOAfAA", "name": "어썸코리아 Awesome Korea", "count": 1, "color": 3, "group": "channel"}, {"id": "UC-swf20n5xdKW0waeLpXPFQ", "name": "EBS", "count": 1, "color": 4, "group": "channel"}, {"id": "UCJo6G1u0e_-wS-JQn3T-zEw", "name": "Money Comics", "count": 1, "color": 5, "group": "channel"}, {"id": "UCl3oKCHFlZCu3dWjaiyj3yw", "name": "Annie Wang", "count": 1, "color": 6, "group": "channel"}, {"id": "UC1ifSsWUG241rRfK0ezYCgA", "name": "KNN NEWS", "count": 1, "color": 7, "group": "channel"}, {"id": "UCorzN0Qz2vNAUaePWv-fOSQ", "name": "철수씨", "count": 1, "color": 0, "group": "channel"}, {"id": "UCopzXUS1wFc3YndE-KhsWvw", "name": "Neeraj Kaushik", "count": 1, "color": 1, "group": "channel"}, {"id": "UCQfwfsi5VrQ8yKZ-UWmAEFg", "name": "FRANCE 24 English", "count": 1, "color": 2, "group": "channel"}, {"id": "UC16niRr50-MSBwiO3YDb3RA", "name": "BBC News", "count": 1, "color": 3, "group": "channel"}, {"id": "UCvW8norVMTLt7QN-s2pS4Bw", "name": "조승연의 탐구생활", "count": 2, "color": 4, "group": "channel"}, {"id": "UCIUni4ScRp4mqPXsxy62L5w", "name": "Understanding : All the Knowledge in the World", "count": 1, "color": 5, "group": "channel"}, {"id": "UCUpJs89fSBXNolQGOYKn0YQ", "name": "노마드 코더 Nomad Coders", "count": 1, "color": 6, "group": "channel"}, {"id": "UC8Oz1K4pdHJAQlxk2LGq9Sg", "name": "h4ck0rman", "count": 1, "color": 7, "group": "channel"}, {"id": "UCWlV3Lz_55UaX4JsMj-z__Q", "name": "뉴스TVCHOSUN", "count": 2, "color": 0, "group": "channel"}, {"id": "UCDvfG06qCydBXxEwpr1fVsA", "name": "Kind of Burgundy", "count": 1, "color": 1, "group": "channel"}, {"id": "UCGCZAYq5Xxojl_tSXcVJhiQ", "name": "ANNnewsCH", "count": 1, "color": 2, "group": "channel"}, {"id": "UCfBvs0ZJdTA43NQrnI9imGA", "name": "코딩알려주는누나", "count": 1, "color": 3, "group": "channel"}, {"id": "UCa9hTbqbrUymKQ30ftKnnyw", "name": "오늘의 AI", "count": 1, "color": 4, "group": "channel"}, {"id": "UComhAmtkBwTPF_PvwN8Gc6w", "name": "OBS뉴스", "count": 1, "color": 5, "group": "channel"}, {"id": "UCWGk_-J9WJxgFBAgJXi4ilA", "name": "JTV뉴스", "count": 1, "color": 6, "group": "channel"}, {"id": "UCw-kH-Od73XDAt7qtH9uBYA", "name": "World Economic Forum", "count": 1, "color": 7, "group": "channel"}, {"id": "UC_dn2WIhJ9aqJKKH5RiadWg", "name": "엠마쌤", "count": 1, "color": 0, "group": "channel"}];
const POST_IDS = ["MhQEYUG5UGU", "RgXOg5SzkWM", "j0E0jI8LqIc", "eog15BLdmh4", "H9ISpH4wdl8", "FLED_fwGe6E", "ItYh94vpQBE", "sHHYVvG_C4Q", "AhPWujejHCs", "w1Vcw6hBSNw", "1KIOloR4o9E", "59nqpZkiefc", "TRO753BQPgo", "tg3UzOOTXio", "usiDjv4P_yw", "C7WaGLll-OI", "1H1t-Hbfnrk", "2dWctufelWM", "NNiHJKUKZ5Y", "yRVsr974Q0o", "-2CmSWwXTGY", "r6orGD-ptOA", "cp7_u68GYLA", "glG__Zh1woE", "Q1WH_V74n24", "IcQKrSWu9Ok", "fhyuX5mBa44", "gh-hkuds-cli-anything", "6ZUyG1bBdp0", "9WekS_hATGY", "rf4jGjNm0H8", "g0c1YEPpTmM", "nsPehIvQykc", "WIj6dYGH2tc", "ySw7u7Zn_P4", "UOFjViPJKXI", "IyIlw1_dIg8", "E6egvMddaoA", "iP_RNpnzU4I", "bbAdQqoKlQM", "49EEzGYmMXI", "YA9hj4VxQaM", "cGT1YhZLzyw", "4QaqjebNFQk", "web-5efae629e9d", "RATtHuCAHaQ", "NhCGzI_Eoh8", "0V39Bfpol_c", "Cx28vKUquQA", "MA2uPCKBjgc", "2Dzk3f0DP7I", "dix2vv_pZ-c", "eWecZQo_Hsw", "dikQo827l2o", "uoeE6v-pt8A", "oZGxXGXKESU", "VCgadBOJbJY", "MKHwcl-HnMk", "bSO09Vhbvyo", "PjlvrmBbssI", "h4mqGQfein8", "qP4qddEBSBg", "orzfno7-BBo", "ja_pp-cmmPA", "B2SIsncgFi0", "L8HdlknRkA4", "on1L_jblaw8", "wsstlwuE5XY", "Llf8uW-hg7I", "qqzNkgJpDu0", "gFhNw5pwHUc", "FT_YUx7eu_k", "6qYj8jF_Qsg", "suIHOhNhgao", "lrEL8y8oy7c", "QCv-HMzsJ9U", "RMt6D0oxBDg", "l07K2cdLofM", "0Uk4uLjuEeY", "ho00IesajkY", "PeRJkvzIEts", "8Ok6ZYILp2Q", "Qhf1mp74tbk", "I7zvCSGMkoc", "web-a772aadb112", "web-cf7f6b38cec", "qGPH0rxoBwE", "kx6314HoVPI", "svGRZtwuUs4", "J61-q-mk9y0", "aDHf1r6ZZRA", "_iVIugwpiUI", "y2cwbmOy12U", "HbgZFwWj4vY", "7GW-9ug2nvw", "e_m99aR7_3Q", "TlX_ft_PQIM", "qh5tP6PBZ6U", "JC_pLC5EX_w", "q0Q-Hy8TTps", "s0S38lz6O7M", "psLc-46GqY0", "Vr1NzH8bT44", "DGI4vucR71w", "90PfcB5nyhc", "_s3kwiPwmz0", "AyKq4zFfrlc", "hy8UstR2NEg", "OA4coY6IbQ4", "fnlMUjbwlBc", "Ah9p7v7nJWg", "EJyuu6zlQCg", "hX7yG1KVYhI", "llwTBpPqo9A", "9VNG0h4pLh0", "3MP8D-mdheA", "E5-QK3CDVQM", "MzWIIlx0Gpc", "DNqsMXH6Eog", "lNOQaakmyDU", "6BB6exR8Zd8", "dtAJ2dOd3ko", "UzMNBN6xLLA", "mh5XZ-L5SFQ", "s5T5oQJcJ6U", "A8mokin_YOs", "M6mYodf0dJM", "n0VhIVtviC0", "F3lL98Pj90o", "gaDdrDdczO4", "BsJGo1wFTvQ", "hWe-j78vNpc", "jVBlkOF8sHk", "-SkxngPBAWc", "tvpK5kRGMak", "oYxTTirKY8M", "umgZ4z-F9Mo", "qu6gFXV_jzg", "GsZya7pPs68", "rXTGjsi2nko", "Ri_mB7lDElE", "Rp1eZ9mZeNY", "Kg6LzLBY-PQ", "XEzrf8bmqcQ", "1utKJadpESs", "ROd-eiaNp1Y", "KKCncbDN9_o", "gAbe5940NBU", "3v7WJQtqO0g", "4nNY6gtobAc", "rwGTkw-1Yhc", "lEti7d49QRM", "N8NPBbI2VjU", "W3aB4AukoaA", "2ffhsmAHguU", "DTGwaV7P_o0", "d2vDqM6Ev9g", "k7fnanUwZfw", "Ghu6Od2nCuA", "web-7a54ac40b70", "web-fe2d7fe84d7", "web-5d028bcb65a", "web-cdea9089358", "web-4d3b8041b74", "gaFQ7_pxGS0", "krmqCsNOQ10", "FfNQRIjkXI8", "cAHDEB4en1k", "9hCmrxB_ax4", "etwQm8fjhio", "pPSTKuD5Jvs", "qZfLwredaM8", "QOcQGEqBB0E", "w6sPGAHxDFk", "Nv8zhD4GBck", "zsep5KZGzM0", "WLwaBQmWTgI", "k2h-JQkMhjQ", "WEfJhskBwx0", "o_G3QC34UQw", "Ijjj6KPtX8o", "nb6ZPXSXMA4", "yNIRDUjuTAA", "Z63qy1UZuJQ", "YBh2FWcu2Lk", "QIqO9gdOr-s", "-TYwgxGc8vI", "GrRnql5_qrU", "KwYjRgBYsok", "NTIkfN7UErM", "89kS_KIToiM", "HS52DHeRFGU", "qN6pIIeYxWk", "vUscreil-Ug", "AbbihHhgzDo", "DJ_xjVMqWKQ", "iCSG7jMit88", "Fhi5Ij1EiuE", "yxE-zGGq7cs", "lUCygHAfmT8", "aTnbT-lPD0o", "AGutzuM62vU", "oKGEq7zAYVo", "Mc0msVPavVA", "nFnPueRMzRQ", "KGK13XI4F9g", "z-ajL204QY8", "4RY29ef9bwM", "HiD5X_BkZH8", "KWX0G8HI3_k", "O76_2cg_-4c", "2_YLhdVhb3Y", "do8vmv8LBnc", "aKrowqixwRI", "NlVrPR8pdYw", "rpBxGynN9ns", "pgy3ovc-AvE", "zkECq8Cnlwo", "CFSrB7T9x38", "a2yueEeZ3Uw", "EyHu5Utau3w", "w_PL-EA0qnw", "F_NGKRpFujo", "TE0oLTa2C_M", "7Qw152Hd0kk", "pLSNnTJhqys", "UyT1EFnAcoI", "-uItlMvxkI4", "o8eyiNl2YBw", "3RZCOG25NLg", "vgozDn5JQVc", "TmUTQaJQp4I", "-HbtfAKqyRg", "UhYL7SNDkxU", "RCg9-Fux5vM", "x2qtGTSn_wk", "voqHsOP4m54", "zsuGJDe4qgg", "o81Aw9TDKcs", "cqFrcfpY8bU", "6Qm7nYroCVo", "2SeJc5XSb48", "eFhdYb9YpM4", "Mac2qvs525c", "7X8zMQUexsg", "UWppOqU0HrE", "AekGeDRhjRM", "Vc8fTUSA3Bo", "25ZEo54JbG4", "SS1-WwSupHk", "Df_HntFdWT0", "lbj0Y5znNtE", "yZIFbWYZwpM", "aGDArwGk-Ww", "K3Yh7JoXPxM", "ySdKwUKL0I8", "2UsK2UdzsmI", "M6FyIH3zaY4", "BsbT4Eu0DEM", "RhwdUoAQMzU", "9lgf8xTP6nY", "P1YIDLeYY9M", "7zzrRlh5r8c", "j4qtTE7Dxt8", "FOV_b7qRvoM", "3OKvsUgTQtU", "IGm_PVGpneA", "80gEvrt7Obw"];
const WEB_IDS = ["gh-hkuds-cli-anything", "web-5efae629e9d", "web-7a54ac40b70", "web-fe2d7fe84d7", "web-5d028bcb65a", "web-cdea9089358", "web-4d3b8041b74"];
const SAVED_ORDER = ["80gEvrt7Obw", "IGm_PVGpneA", "3OKvsUgTQtU", "FOV_b7qRvoM", "j4qtTE7Dxt8", "7zzrRlh5r8c", "P1YIDLeYY9M", "9lgf8xTP6nY", "RhwdUoAQMzU", "BsbT4Eu0DEM", "M6FyIH3zaY4", "2UsK2UdzsmI", "ySdKwUKL0I8", "K3Yh7JoXPxM", "aGDArwGk-Ww", "yZIFbWYZwpM", "lbj0Y5znNtE", "Df_HntFdWT0", "SS1-WwSupHk", "25ZEo54JbG4", "Vc8fTUSA3Bo", "AekGeDRhjRM", "UWppOqU0HrE", "7X8zMQUexsg", "Mac2qvs525c", "eFhdYb9YpM4", "2SeJc5XSb48", "6Qm7nYroCVo", "cqFrcfpY8bU", "o81Aw9TDKcs", "zsuGJDe4qgg", "voqHsOP4m54", "x2qtGTSn_wk", "RCg9-Fux5vM", "UhYL7SNDkxU", "-HbtfAKqyRg", "TmUTQaJQp4I", "vgozDn5JQVc", "3RZCOG25NLg", "o8eyiNl2YBw", "-uItlMvxkI4", "UyT1EFnAcoI", "pLSNnTJhqys", "7Qw152Hd0kk", "TE0oLTa2C_M", "F_NGKRpFujo", "w_PL-EA0qnw", "EyHu5Utau3w", "a2yueEeZ3Uw", "CFSrB7T9x38", "zkECq8Cnlwo", "pgy3ovc-AvE", "rpBxGynN9ns", "NlVrPR8pdYw", "aKrowqixwRI", "do8vmv8LBnc", "2_YLhdVhb3Y", "O76_2cg_-4c", "KWX0G8HI3_k", "HiD5X_BkZH8", "4RY29ef9bwM", "z-ajL204QY8", "KGK13XI4F9g", "nFnPueRMzRQ", "Mc0msVPavVA", "oKGEq7zAYVo", "AGutzuM62vU", "aTnbT-lPD0o", "lUCygHAfmT8", "yxE-zGGq7cs", "Fhi5Ij1EiuE", "iCSG7jMit88", "DJ_xjVMqWKQ", "AbbihHhgzDo", "vUscreil-Ug", "qN6pIIeYxWk", "HS52DHeRFGU", "89kS_KIToiM", "NTIkfN7UErM", "KwYjRgBYsok", "GrRnql5_qrU", "-TYwgxGc8vI", "QIqO9gdOr-s", "YBh2FWcu2Lk", "Z63qy1UZuJQ", "yNIRDUjuTAA", "nb6ZPXSXMA4", "Ijjj6KPtX8o", "o_G3QC34UQw", "WEfJhskBwx0", "k2h-JQkMhjQ", "WLwaBQmWTgI", "zsep5KZGzM0", "Nv8zhD4GBck", "w6sPGAHxDFk", "QOcQGEqBB0E", "qZfLwredaM8", "pPSTKuD5Jvs", "etwQm8fjhio", "9hCmrxB_ax4", "cAHDEB4en1k", "FfNQRIjkXI8", "krmqCsNOQ10", "gaFQ7_pxGS0", "web-4d3b8041b74", "web-cdea9089358", "web-5d028bcb65a", "web-fe2d7fe84d7", "web-7a54ac40b70", "Ghu6Od2nCuA", "k7fnanUwZfw", "d2vDqM6Ev9g", "DTGwaV7P_o0", "2ffhsmAHguU", "W3aB4AukoaA", "N8NPBbI2VjU", "lEti7d49QRM", "rwGTkw-1Yhc", "4nNY6gtobAc", "3v7WJQtqO0g", "gAbe5940NBU", "KKCncbDN9_o", "ROd-eiaNp1Y", "1utKJadpESs", "XEzrf8bmqcQ", "Kg6LzLBY-PQ", "Rp1eZ9mZeNY", "Ri_mB7lDElE", "rXTGjsi2nko", "GsZya7pPs68", "qu6gFXV_jzg", "umgZ4z-F9Mo", "oYxTTirKY8M", "tvpK5kRGMak", "-SkxngPBAWc", "jVBlkOF8sHk", "hWe-j78vNpc", "BsJGo1wFTvQ", "gaDdrDdczO4", "F3lL98Pj90o", "n0VhIVtviC0", "M6mYodf0dJM", "A8mokin_YOs", "s5T5oQJcJ6U", "mh5XZ-L5SFQ", "UzMNBN6xLLA", "dtAJ2dOd3ko", "6BB6exR8Zd8", "lNOQaakmyDU", "DNqsMXH6Eog", "MzWIIlx0Gpc", "E5-QK3CDVQM", "3MP8D-mdheA", "9VNG0h4pLh0", "llwTBpPqo9A", "hX7yG1KVYhI", "EJyuu6zlQCg", "Ah9p7v7nJWg", "fnlMUjbwlBc", "OA4coY6IbQ4", "hy8UstR2NEg", "AyKq4zFfrlc", "_s3kwiPwmz0", "90PfcB5nyhc", "DGI4vucR71w", "Vr1NzH8bT44", "psLc-46GqY0", "s0S38lz6O7M", "q0Q-Hy8TTps", "JC_pLC5EX_w", "qh5tP6PBZ6U", "TlX_ft_PQIM", "e_m99aR7_3Q", "7GW-9ug2nvw", "HbgZFwWj4vY", "y2cwbmOy12U", "_iVIugwpiUI", "aDHf1r6ZZRA", "J61-q-mk9y0", "svGRZtwuUs4", "kx6314HoVPI", "qGPH0rxoBwE", "web-cf7f6b38cec", "web-a772aadb112", "I7zvCSGMkoc", "Qhf1mp74tbk", "8Ok6ZYILp2Q", "PeRJkvzIEts", "ho00IesajkY", "0Uk4uLjuEeY", "l07K2cdLofM", "RMt6D0oxBDg", "QCv-HMzsJ9U", "lrEL8y8oy7c", "suIHOhNhgao", "6qYj8jF_Qsg", "FT_YUx7eu_k", "gFhNw5pwHUc", "qqzNkgJpDu0", "Llf8uW-hg7I", "wsstlwuE5XY", "on1L_jblaw8", "L8HdlknRkA4", "B2SIsncgFi0", "ja_pp-cmmPA", "orzfno7-BBo", "qP4qddEBSBg", "h4mqGQfein8", "PjlvrmBbssI", "bSO09Vhbvyo", "MKHwcl-HnMk", "VCgadBOJbJY", "oZGxXGXKESU", "uoeE6v-pt8A", "dikQo827l2o", "eWecZQo_Hsw", "dix2vv_pZ-c", "2Dzk3f0DP7I", "MA2uPCKBjgc", "Cx28vKUquQA", "0V39Bfpol_c", "NhCGzI_Eoh8", "RATtHuCAHaQ", "web-5efae629e9d", "4QaqjebNFQk", "cGT1YhZLzyw", "YA9hj4VxQaM", "49EEzGYmMXI", "bbAdQqoKlQM", "iP_RNpnzU4I", "E6egvMddaoA", "IyIlw1_dIg8", "UOFjViPJKXI", "ySw7u7Zn_P4", "WIj6dYGH2tc", "nsPehIvQykc", "g0c1YEPpTmM", "rf4jGjNm0H8", "9WekS_hATGY", "6ZUyG1bBdp0", "gh-hkuds-cli-anything", "fhyuX5mBa44", "IcQKrSWu9Ok", "Q1WH_V74n24", "glG__Zh1woE", "cp7_u68GYLA", "r6orGD-ptOA", "-2CmSWwXTGY", "yRVsr974Q0o", "NNiHJKUKZ5Y", "2dWctufelWM", "1H1t-Hbfnrk", "C7WaGLll-OI", "usiDjv4P_yw", "tg3UzOOTXio", "TRO753BQPgo", "59nqpZkiefc", "1KIOloR4o9E", "w1Vcw6hBSNw", "AhPWujejHCs", "sHHYVvG_C4Q", "ItYh94vpQBE", "FLED_fwGe6E", "H9ISpH4wdl8", "eog15BLdmh4", "j0E0jI8LqIc", "RgXOg5SzkWM", "MhQEYUG5UGU"];
const VERSION = {"posts": 268, "hash": "3a708f352914fdfedb311e518b34d4d44467236d"};
const MERMAID_SRC = 'mermaid.min.js';

const nav = document.querySelector('nav');
function addBoard(href, name, count, id, colorClass) {
  const a = nav.appendChild(document.createElement('a'));
  a.href = href;
  if (colorClass) a.className = colorClass;
  if (nav.dataset.current === id) a.setAttribute('aria-current', 'page');
  for (const text of [name, count]) a.appendChild(document.createElement('span')).textContent = text;
  return a;
}
// The menu shows one group at a time: the YouTube channels, or everything else.
const webIds = new Set(WEB_IDS);
const groupOf = id => webIds.has(id) ? 'web' : 'channel';
const own = BOARDS.find(b => b.id === nav.dataset.current);
let group = own ? own.group : stored('board-group') === 'web' ? 'web' : 'channel';
if (own) remember('board-group', group);
const switcher = nav.appendChild(document.createElement('div'));
switcher.className = 'toggle';
const groupButtons = [['channel', '채널'], ['web', '웹컨텐츠']].map(([id, name]) => {
  const button = switcher.appendChild(document.createElement('button'));
  button.type = 'button';
  button.dataset.setGroup = id;
  button.textContent = name;
  button.onclick = () => {
    remember('board-group', id);
    // A board of the other group cannot stay open next to this menu.
    if (own && own.group !== id) location.href = 'index.html'; else setGroup(id);
  };
  return button;
});
const allLink = addBoard('index.html', '전체', 0, '');
const starredLink = addBoard('starred.html', '★ 별표', 0, 'starred');
if (BOARDS.length) nav.appendChild(document.createElement('hr'));
for (const b of BOARDS) addBoard(b.id + '.html', b.name, b.count, b.id, 'c' + b.color).dataset.group = b.group;
// Set here and not written into channel pages: save leaves the other ones as they are.
if (own) document.querySelector('main').classList.add('c' + own.color);
function setGroup(next) {
  group = next;
  for (const b of groupButtons) b.setAttribute('aria-pressed', String(b.dataset.setGroup === group));
  for (const a of nav.querySelectorAll('a[data-group]')) a.hidden = a.dataset.group !== group;
  allLink.lastChild.textContent = BOARDS.reduce((sum, b) => sum + (b.group === group ? b.count : 0), 0);
  for (const item of document.querySelectorAll('.item')) item.hidden = groupOf(item.dataset.id) !== group;
  syncStars();
}
function openPost() {
  const post = location.hash && document.getElementById(location.hash.slice(1));
  if (!post) return;
  post.open = true;
  post.scrollIntoView();
}
addEventListener('hashchange', openPost);

function remember(key, value) { try { localStorage.setItem(key, value); } catch {} }
const validIds = new Set(POST_IDS);
function loadStars() {
  try {
    const parsed = JSON.parse(localStorage.getItem('board-stars') || '[]');
    return new Set(Array.isArray(parsed) ? parsed.filter(id => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}
function saveStars(stars) { remember('board-stars', JSON.stringify([...stars])); }
function syncStars(stars = loadStars()) {
  let visible = 0;
  for (const button of document.querySelectorAll('[data-star]')) {
    const on = stars.has(button.dataset.star);
    const label = on ? '별표 해제' : '별표 표시';
    button.setAttribute('aria-pressed', String(on));
    button.textContent = on ? '★' : '☆';
    button.title = label;
    button.setAttribute('aria-label', label);
    const item = button.closest('.item');
    if (item) {
      if (on) { item.dataset.starred = ''; if (!item.hidden) visible++; }
      else delete item.dataset.starred;
    }
  }
  starredLink.lastChild.textContent = [...stars].filter(id => validIds.has(id) && groupOf(id) === group).length;
  const empty = document.querySelector('.empty');
  if (empty) empty.hidden = visible > 0;
}
function toggleStar(id) {
  const stars = loadStars();
  if (stars.has(id)) stars.delete(id); else stars.add(id);
  saveStars(stars);
  syncStars(stars);
}
const viewButtons = document.querySelectorAll('[data-set-view]');
function setView(view) {
  root.dataset.view = view;
  for (const b of viewButtons) b.setAttribute('aria-pressed', b.dataset.setView === view);
}
for (const b of viewButtons) b.onclick = () => {
  const view = b.dataset.setView;
  setView(view);
  remember('board-view', view);
  // A post named in the URL would fill the screen instead of the cards.
  if (view === 'card' && location.hash) location.replace('#'); else openPost();
};
const themeButton = document.getElementById('theme');
function setTheme(theme) {
  root.dataset.theme = theme;
  const label = theme === 'dark' ? '밝은 화면으로 전환' : '어두운 화면으로 전환';
  themeButton.textContent = theme === 'dark' ? '☀' : '☾';
  themeButton.title = label;
  themeButton.setAttribute('aria-label', label);
}
themeButton.onclick = () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  remember('board-theme', theme);
};
// Only the page that `python board.py serve` shows can delete: a double-clicked one cannot touch files.
if (location.protocol === 'http:') {
  for (const star of document.querySelectorAll('[data-star]')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'delete';
    button.dataset.delete = star.dataset.star;
    button.textContent = '✕';
    button.title = '삭제';
    button.setAttribute('aria-label', '삭제');
    star.after(button);
  }
}
async function deletePost(button) {
  const id = button.dataset.delete;
  const title = button.closest('.item, summary').querySelector('.title').textContent;
  if (!confirm(`이 글을 삭제할까요?\n\n${title}\n\n파일은 trash 폴더로 옮겨집니다.`)) return;
  const reply = await fetch('delete?id=' + id, {method: 'POST', headers: {'X-Board': 'delete'}}).catch(() => null);
  if (!reply || !reply.ok) return alert('삭제하지 못했습니다. serve가 켜져 있는지 확인하고 새로고침해 주세요.');
  if (location.hash === '#' + id) history.replaceState(null, '', location.pathname);
  // The page of a channel goes away with its last post.
  if (own && own.count === 1) location.href = 'index.html'; else location.reload();
}
const postsContainer = document.querySelector('.posts');
const publishedOrder = [...postsContainer.children];
const savedRank = new Map(SAVED_ORDER.map((id, index) => [id, index]));
const sortButtons = document.querySelectorAll('[data-set-sort]');
function setSort(sort) {
  const mode = sort === 'saved' ? 'saved' : 'published';
  root.dataset.sort = mode;
  for (const b of sortButtons) b.setAttribute('aria-pressed', String(b.dataset.setSort === mode));
  const ordered = mode === 'saved'
    ? [...publishedOrder].sort((a, b) => (savedRank.get(a.dataset.id || a.id) ?? Infinity) - (savedRank.get(b.dataset.id || b.id) ?? Infinity))
    : publishedOrder;
  postsContainer.append(...ordered);
}
for (const b of sortButtons) b.onclick = () => {
  const sort = b.dataset.setSort;
  setSort(sort);
  remember('board-sort', sort);
};
// In the card view a click on a card goes to the post instead of unfolding it.
let openedHere = false;
postsContainer.addEventListener('click', event => {
  const star = event.target.closest('[data-star]');
  if (star) {
    event.preventDefault();
    toggleStar(star.dataset.star);
    return;
  }
  const remove = event.target.closest('[data-delete]');
  if (remove) {
    event.preventDefault();
    deletePost(remove);
    return;
  }
  const summary = event.target.closest('summary');
  if (summary && root.dataset.view === 'card') {
    event.preventDefault();
    openedHere = true;
    location.hash = summary.parentElement.id;
  }
});
// Going back through history keeps the place in the list.
document.querySelector('.back').addEventListener('click', event => {
  if (openedHere) { event.preventDefault(); history.back(); }
});
setView(root.dataset.view);
setSort(root.dataset.sort);
setTheme(root.dataset.theme);
setGroup(group);
addEventListener('storage', event => {
  if (event.key === 'board-stars') syncStars();
  if (event.key === 'board-sort') setSort(stored('board-sort'));
});
openPost();

// While a post is open the header names it: its title large, its channel small below. Otherwise it shows the app name.
const headerTitle = document.querySelector('header h1');
const headerSub = document.querySelector('header div > p');
const defaultHeader = [headerTitle.textContent, headerSub.textContent];
let lastOpened = null;
function updateHeader() {
  let post;
  if (root.dataset.view === 'card') post = document.querySelector('details:target');
  else post = lastOpened && lastOpened.open ? lastOpened : document.querySelector('details[open]');
  const channel = own ? own.name : '';
  const reading = Boolean(post && channel);
  headerTitle.textContent = reading ? post.querySelector('summary .title').textContent : defaultHeader[0];
  // The channel's name links to the channel's own page, which closes the post.
  headerSub.textContent = reading ? '' : defaultHeader[1];
  if (reading) {
    const link = headerSub.appendChild(document.createElement('a'));
    link.href = own.id + '.html';
    link.textContent = channel;
  }
  headerTitle.parentElement.parentElement.classList.toggle('reading', reading);
}
postsContainer.addEventListener('toggle', event => {
  if (event.target.open) lastOpened = event.target;
  updateHeader();
}, true);
addEventListener('hashchange', updateHeader);
addEventListener('load', updateHeader);  // :target is only settled once the page has loaded
for (const b of viewButtons) b.addEventListener('click', updateHeader);
updateHeader();

const news = document.getElementById('news');
for (const id of ['reload', 'news']) document.getElementById(id).onclick = () => location.reload();
// A double-clicked page may not fetch files, but it may load scripts: version.js calls this.
function checkVersion(latest) {
  if (latest.hash === VERSION.hash) return;
  news.textContent = (latest.posts > VERSION.posts ? '새 글이 있습니다' : '보드가 바뀌었습니다') + ' · 새로고침';
  news.hidden = false;
}
function lookForNews() {
  if (document.hidden) return;
  const script = document.head.appendChild(document.createElement('script'));
  script.src = 'version.js?' + Date.now();
  script.onload = script.onerror = () => script.remove();
}
setInterval(lookForNews, 5000);
document.addEventListener('visibilitychange', lookForNews);

let mermaidLibrary, diagramCount = 0, diagramQueue = Promise.resolve();
function loadMermaid() {
  return mermaidLibrary ||= new Promise((resolve, reject) => {
    const script = document.head.appendChild(document.createElement('script'));
    script.src = MERMAID_SRC;
    script.onload = () => resolve(window.mermaid);
    script.onerror = () => reject(new Error('mermaid.min.js를 읽지 못했습니다'));
  });
}
async function drawDiagram(code) {
  const source = code.parentElement, theme = document.documentElement.dataset.theme;
  if (source.closest('details:not([open])') || code.dataset.drawn === theme) return;
  code.dataset.drawn = theme;
  let box = source.nextElementSibling;
  if (!box || !box.matches('.diagram')) {
    box = document.createElement('div');
    source.after(box);
  }
  try {
    const mermaid = await loadMermaid();
    mermaid.initialize({startOnLoad: false, securityLevel: 'strict', suppressErrorRendering: true, theme: theme === 'dark' ? 'dark' : 'default'});
    const {svg} = await mermaid.render('diagram-' + ++diagramCount, code.textContent);
    box.className = 'diagram';
    box.innerHTML = svg;
    source.hidden = true;
  } catch (error) {
    box.className = 'diagram diagram-error';
    box.textContent = '도표를 그리지 못했습니다. 원래 코드를 위에 보여 줍니다. ' + error.message;
    source.hidden = false;
  }
}
// One at a time: mermaid keeps its settings in one place.
function drawDiagrams() {
  diagramQueue = diagramQueue.then(async () => {
    for (const code of document.querySelectorAll('code.language-mermaid')) await drawDiagram(code);
  });
}
document.addEventListener('toggle', drawDiagrams, true);
new MutationObserver(drawDiagrams).observe(document.documentElement, {attributeFilter: ['data-theme']});
drawDiagrams();
